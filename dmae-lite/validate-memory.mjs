#!/usr/bin/env node
/**
 * validate-memory — Zero-dependency validator for dmae-memory's full MEMORY.md format.
 * Checks required sections, table headers/columns, status enums, and unique IDs.
 *
 * Usage:
 *   node dmae-lite/validate-memory.mjs <path/to/MEMORY.md>
 *   node dmae-lite/validate-memory.mjs --self-test
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const REQUIRED_SECTIONS = [
  { key: "L0", pattern: /^##\s+L0\b/m },
  { key: "L1", pattern: /^##\s+L1\b/m },
  { key: "L2", pattern: /^##\s+L2\b/m },
  { key: "Open Loops", pattern: /^##\s+Open Loops\b/m },
  { key: "Wiki Claims", pattern: /^##\s+Wiki Claims\b/m },
];

const L2_STATUSES = new Set(["active", "dormant", "archived", "superseded"]);
const LOOP_STATUSES = new Set(["active", "superseded", "resolved"]);
const CLAIM_STATUSES = new Set(["current", "historical", "uncertain", "revoked"]);

const EXPECTED_L2_COLS = ["ID", "Status", "Summary", "Evidence Quote", "Channel", "Intrinsic (1-36)", "Last Mentioned"];
const EXPECTED_LOOP_COLS = ["ID", "Type", "Status", "Thread", "Evidence Quote", "Expires"];

function parseCells(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
}

function unquoteTick(value) {
  return value.replace(/^`|`$/g, "").trim();
}

function isSeparatorRow(line) {
  const cells = parseCells(line);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function sliceSection(markdown, headingRegex) {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((l) => headingRegex.test(l));
  if (start === -1) return null;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (/^##\s+/.test(lines[i])) {
      end = i;
      break;
    }
  }
  return { startLine: start + 1, lines: lines.slice(start + 1, end) };
}

export function validateMemoryMarkdown(markdown) {
  const errors = [];
  const warnings = [];
  const seenIds = new Map();

  for (const sec of REQUIRED_SECTIONS) {
    if (!sec.pattern.test(markdown)) {
      errors.push(`Missing required section: ## ${sec.key}`);
    }
  }

  // Validate a markdown table inside a section
  const validateTable = (secKey, regex, expectedCols, statusColIdx, allowedStatuses, idColIdx) => {
    const section = sliceSection(markdown, regex);
    if (!section) return;
    const tableLines = [];
    section.lines.forEach((line, idx) => {
      if (line.trim().startsWith("|")) {
        tableLines.push({ lineNo: section.startLine + idx + 1, text: line });
      }
    });
    if (tableLines.length < 2) {
      errors.push(`Section "${secKey}" is missing a valid Markdown table.`);
      return;
    }
    const headerCells = parseCells(tableLines[0].text);
    if (headerCells.length !== expectedCols.length || expectedCols.some((col, i) => headerCells[i] !== col)) {
      errors.push(
        `Line ${tableLines[0].lineNo} (${secKey}): expected columns [${expectedCols.join(" | ")}], got [${headerCells.join(" | ")}]`
      );
      return;
    }
    if (!isSeparatorRow(tableLines[1].text)) {
      errors.push(`Line ${tableLines[1].lineNo} (${secKey}): missing table separator row (| --- | ...).`);
      return;
    }

    for (let i = 2; i < tableLines.length; i++) {
      const { lineNo, text } = tableLines[i];
      const cells = parseCells(text);
      if (cells.length !== expectedCols.length) {
        errors.push(`Line ${lineNo} (${secKey}): expected ${expectedCols.length} columns, got ${cells.length}.`);
        continue;
      }
      const id = unquoteTick(cells[idColIdx]);
      if (!id) {
        errors.push(`Line ${lineNo} (${secKey}): empty ID.`);
      } else if (seenIds.has(id)) {
        errors.push(`Line ${lineNo} (${secKey}): duplicate ID "${id}" (first seen on line ${seenIds.get(id)}).`);
      } else {
        seenIds.set(id, lineNo);
      }

      const status = unquoteTick(cells[statusColIdx]).toLowerCase();
      if (!allowedStatuses.has(status)) {
        errors.push(
          `Line ${lineNo} (${secKey}): invalid status "${status}". Allowed: ${[...allowedStatuses].join(", ")}.`
        );
      }

      if (secKey === "L2") {
        const intrinsic = Number(unquoteTick(cells[5]));
        if (!Number.isFinite(intrinsic) || intrinsic < 1 || intrinsic > 36) {
          warnings.push(`Line ${lineNo} (L2): Intrinsic "${cells[5]}" is outside recommended 1-36 range.`);
        }
      }
    }
  };

  validateTable("L2", /^##\s+L2\b/, EXPECTED_L2_COLS, 1, L2_STATUSES, 0);
  validateTable("Open Loops", /^##\s+Open Loops\b/, EXPECTED_LOOP_COLS, 2, LOOP_STATUSES, 0);

  // Validate Wiki Claims bullets
  const wiki = sliceSection(markdown, /^##\s+Wiki Claims\b/);
  if (wiki) {
    let claimCount = 0;
    wiki.lines.forEach((line, idx) => {
      const lineNo = wiki.startLine + idx + 1;
      const trimmed = line.trim();
      if (!trimmed.startsWith("- ")) return;
      claimCount++;
      const m = trimmed.match(/^-\s+\*\*\[([^\]]+)\]\*\*/);
      if (!m) {
        errors.push(`Line ${lineNo} (Wiki Claims): expected format "- **[status]** \`key\` = \`value\`".`);
        return;
      }
      const status = m[1].trim().toLowerCase();
      if (!CLAIM_STATUSES.has(status)) {
        errors.push(
          `Line ${lineNo} (Wiki Claims): invalid status "${status}". Allowed: ${[...CLAIM_STATUSES].join(", ")}.`
        );
      }
    });
    if (claimCount === 0) {
      warnings.push("Section \"Wiki Claims\" has no claim entries yet.");
    }
  }

  return { ok: errors.length === 0, errors, warnings };
}

function runSelfTest() {
  const examplePath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../examples/MEMORY.example.md");
  const validMd = fs.readFileSync(examplePath, "utf8");
  const validRes = validateMemoryMarkdown(validMd);
  assert.equal(validRes.ok, true, `Expected example to pass, got: ${validRes.errors.join("; ")}`);

  // Missing section
  const missingSec = validMd.replace(/^##\s+L1.*$/m, "## SomethingElse");
  assert.equal(validateMemoryMarkdown(missingSec).ok, false);
  assert.ok(validateMemoryMarkdown(missingSec).errors.some((e) => e.includes("L1")));

  // Duplicate ID
  const dupId = validMd.replace("`m_002`", "`m_001`");
  assert.ok(validateMemoryMarkdown(dupId).errors.some((e) => e.includes("duplicate ID")));

  // Invalid status in L2
  const badStatus = validMd.replace("`dormant`", "`expired`");
  assert.ok(validateMemoryMarkdown(badStatus).errors.some((e) => e.includes("invalid status")));

  // Invalid status in Wiki Claims
  const badClaim = validMd.replace("**[revoked]**", "**[deleted]**");
  assert.ok(validateMemoryMarkdown(badClaim).errors.some((e) => e.includes("Wiki Claims")));

  // Bad column count in Open Loops header
  const badCol = validMd.replace("| Expires |", "| Extra | Expires |");
  assert.ok(validateMemoryMarkdown(badCol).errors.some((e) => e.includes("expected columns")));

  console.log("PASS: validate-memory.mjs self-test (valid example + 5 error cases).");
}

if (process.argv.includes("--self-test")) {
  runSelfTest();
} else if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const target = process.argv[2];
  if (!target) {
    console.error("Usage: node dmae-lite/validate-memory.mjs <MEMORY.md>  |  --self-test");
    process.exit(1);
  }
  const md = fs.readFileSync(target, "utf8");
  const res = validateMemoryMarkdown(md);
  for (const w of res.warnings) console.warn(`WARN: ${w}`);
  for (const e of res.errors) console.error(`ERROR: ${e}`);
  if (!res.ok) {
    console.error(`\nFAILED: ${res.errors.length} error(s), ${res.warnings.length} warning(s).`);
    process.exit(1);
  }
  console.log(`PASS: ${target} is valid (${res.warnings.length} warning(s)).`);
}
