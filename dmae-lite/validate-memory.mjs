#!/usr/bin/env node
/**
 * validate-memory — Zero-dependency validator for dmae-memory's full and lite MEMORY.md formats.
 * Supports Observations table & bi-temporal dates (Valid At / Recorded At).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const REQUIRED_FULL_SECTIONS = [
  { key: "L0", pattern: /^##\s+L0\b/m },
  { key: "L1", pattern: /^##\s+L1\b/m },
  { key: "L2", pattern: /^##\s+L2\b/m },
  { key: "Open Loops", pattern: /^##\s+Open Loops\b/m },
  { key: "Wiki Claims", pattern: /^##\s+Wiki Claims\b/m },
];

const L2_STATUSES = new Set(["active", "dormant", "archived", "superseded"]);
const LOOP_STATUSES = new Set(["active", "superseded", "resolved"]);
const CLAIM_STATUSES = new Set(["current", "historical", "uncertain", "revoked"]);
const OBS_STATUSES = new Set(["active", "historical", "revoked"]);
const OBS_CONFIDENCE = new Set(["confirmed", "tentative"]);
const LITE_THREAD_STATUSES = new Set(["active", "resolved"]);

const EXPECTED_L2_COLS = ["ID", "Status", "Summary", "Evidence Quote", "Channel", "Intrinsic (1-36)", "Last Mentioned"];
const EXPECTED_LOOP_COLS = ["ID", "Type", "Status", "Thread", "Evidence Quote", "Expires"];
const EXPECTED_OBS_COLS = ["ID", "Status", "Observation", "Evidence", "Confidence", "Valid At", "Recorded At"];

function parseCells(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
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
    if (/^##\s+/.test(lines[i])) { end = i; break; }
  }
  return { startLine: start + 1, lines: lines.slice(start + 1, end) };
}
function parseIsoDate(raw) {
  const m = String(raw || "").match(/(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const d = new Date(`${m[1]}-${m[2]}-${m[3]}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}
function isValidDateOrPlaceholder(raw) {
  const cleaned = unquoteTick(raw);
  if (!cleaned || /^\[?YYYY-MM-DD\]?$/i.test(cleaned)) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(cleaned)) return false;
  return parseIsoDate(cleaned) !== null;
}

export function isLiteFormat(markdown) {
  const hasFull = /^##\s+L0\b/m.test(markdown) && /^##\s+L2\b/m.test(markdown);
  const hasLite = /^##\s+Key Facts\b/m.test(markdown) || /^#\s+MEMORY\.md\s*\(Lite\)/im.test(markdown);
  return !hasFull && hasLite;
}

function validateLiteMemory(markdown, nowMs) {
  const errors = [];
  const warnings = [];
  const factsSec = sliceSection(markdown, /^##\s+Key Facts\b/i);
  const threadsSec = sliceSection(markdown, /^##\s+Open Threads\b/i);

  if (!factsSec && !threadsSec) {
    errors.push("Lite format missing both '## Key Facts' and '## Open Threads' sections.");
    return { mode: "lite", ok: false, errors, warnings };
  }

  const revokedTerms = [];
  if (factsSec) {
    factsSec.lines.forEach((line, idx) => {
      const lineNo = factsSec.startLine + idx + 1;
      const trimmed = line.trim();
      if (!trimmed.startsWith("- ")) return;
      const m = trimmed.match(/^-\s+\*\*\[([^\]]+)\]\*\*\s*(.*)$/);
      if (!m) { errors.push(`Line ${lineNo} (Key Facts): expected "- **[status]** text".`); return; }
      const status = m[1].trim().toLowerCase();
      const rest = m[2].trim();
      if (!CLAIM_STATUSES.has(status)) {
        errors.push(`Line ${lineNo} (Key Facts): invalid status "${status}". Allowed: ${[...CLAIM_STATUSES].join(", ")}.`);
      }
      if (status !== "revoked" && !/["“”'][^"“”']+["“”']/.test(rest)) {
        errors.push(`Line ${lineNo} (Key Facts): missing verbatim evidence quote (e.g. — "user quote").`);
      }
      if (status === "revoked") {
        const cleaned = rest.replace(/\*.*?\*/g, "").trim();
        if (cleaned) revokedTerms.push(cleaned);
      }
    });
  }
  if (threadsSec) {
    threadsSec.lines.forEach((line, idx) => {
      const lineNo = threadsSec.startLine + idx + 1;
      const trimmed = line.trim();
      if (!trimmed.startsWith("- ")) return;
      const m = trimmed.match(/^-\s+\*\*\[([^\]]+)\]\*\*\s*(.*)$/);
      if (!m) { errors.push(`Line ${lineNo} (Open Threads): expected "- **[active|resolved]** text".`); return; }
      const status = m[1].trim().toLowerCase();
      const rest = m[2].trim();
      if (!LITE_THREAD_STATUSES.has(status)) {
        errors.push(`Line ${lineNo} (Open Threads): invalid status "${status}". Allowed: ${[...LITE_THREAD_STATUSES].join(", ")}.`);
      }
      if (!/["“”'][^"“”']+["“”']/.test(rest)) {
        errors.push(`Line ${lineNo} (Open Threads): missing verbatim evidence quote.`);
      }
    });
  }
  for (const term of revokedTerms) {
    const key = term.split(/\s+/)[0];
    if (key.length >= 4 && markdown.toLowerCase().split(key.toLowerCase()).length - 1 > 1) {
      warnings.push(`Revoked term "${key}" may still be referenced elsewhere in the file.`);
    }
  }
  const upd = markdown.match(/\*\*Updated\*\*:\s*([^\n]+)/i);
  if (upd) {
    const d = parseIsoDate(upd[1]);
    if (d && (nowMs - d.getTime()) / (1000 * 60 * 60 * 24) > 30) {
      warnings.push(`Current Focus "Updated" (${upd[1].trim()}) is more than 30 days old.`);
    }
  }
  return { mode: "lite", ok: errors.length === 0, errors, warnings };
}

export function validateMemoryMarkdown(markdown, options = {}) {
  const nowMs = options.nowMs ?? Date.now();
  if (options.lite || isLiteFormat(markdown)) {
    return validateLiteMemory(markdown, nowMs);
  }

  const errors = [];
  const warnings = [];
  const seenIds = new Map();
  const revokedKeys = [];

  for (const sec of REQUIRED_FULL_SECTIONS) {
    if (!sec.pattern.test(markdown)) errors.push(`Missing required section: ## ${sec.key}`);
  }

  const l1 = sliceSection(markdown, /^##\s+L1\b/);
  if (l1) {
    const updLine = l1.lines.find((l) => /\*\*Last Updated\*\*/i.test(l));
    if (updLine) {
      const d = parseIsoDate(updLine);
      if (d && (nowMs - d.getTime()) / (1000 * 60 * 60 * 24) > 30) {
        warnings.push(`L1 "Last Updated" (${d.toISOString().slice(0, 10)}) is older than 30 days.`);
      }
    }
  }

  const validateTable = (secKey, regex, expectedCols, statusColIdx, allowedStatuses, idColIdx, extraRowFn) => {
    const section = sliceSection(markdown, regex);
    if (!section) return;
    const tableLines = [];
    section.lines.forEach((line, idx) => {
      if (line.trim().startsWith("|")) tableLines.push({ lineNo: section.startLine + idx + 1, text: line });
    });
    if (tableLines.length < 2) { errors.push(`Section "${secKey}" is missing a valid Markdown table.`); return; }
    const headerCells = parseCells(tableLines[0].text);
    if (headerCells.length !== expectedCols.length || expectedCols.some((col, i) => headerCells[i] !== col)) {
      errors.push(`Line ${tableLines[0].lineNo} (${secKey}): expected columns [${expectedCols.join(" | ")}], got [${headerCells.join(" | ")}]`);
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
      if (!id) errors.push(`Line ${lineNo} (${secKey}): empty ID.`);
      else if (seenIds.has(id)) errors.push(`Line ${lineNo} (${secKey}): duplicate ID "${id}" (first seen on line ${seenIds.get(id)}).`);
      else seenIds.set(id, lineNo);

      const status = unquoteTick(cells[statusColIdx]).toLowerCase();
      if (!allowedStatuses.has(status)) {
        errors.push(`Line ${lineNo} (${secKey}): invalid status "${status}". Allowed: ${[...allowedStatuses].join(", ")}.`);
      }
      if (extraRowFn) extraRowFn(lineNo, cells, id, status);
    }
  };

  validateTable("L2", /^##\s+L2\b/, EXPECTED_L2_COLS, 1, L2_STATUSES, 0, (lineNo, cells) => {
    const intrinsic = Number(unquoteTick(cells[5]));
    if (!Number.isFinite(intrinsic) || intrinsic < 1 || intrinsic > 36) {
      warnings.push(`Line ${lineNo} (L2): Intrinsic "${cells[5]}" is outside recommended 1-36 range.`);
    }
  });

  validateTable("Open Loops", /^##\s+Open Loops\b/, EXPECTED_LOOP_COLS, 2, LOOP_STATUSES, 0, (lineNo, cells, id, status) => {
    if (status !== "resolved") {
      const expDate = parseIsoDate(cells[5]);
      if (expDate && expDate.getTime() < nowMs - 24 * 60 * 60 * 1000) {
        warnings.push(`Line ${lineNo} (Open Loops): "${id}" expired on ${expDate.toISOString().slice(0, 10)} and is still "${status}".`);
      }
    }
  });

  // Optional Observations table (from memory-reflect) with bi-temporal validation
  if (/^##\s+Observations\b/m.test(markdown)) {
    validateTable("Observations", /^##\s+Observations\b/, EXPECTED_OBS_COLS, 1, OBS_STATUSES, 0, (lineNo, cells) => {
      const conf = unquoteTick(cells[4]).toLowerCase();
      if (!OBS_CONFIDENCE.has(conf)) {
        errors.push(`Line ${lineNo} (Observations): invalid Confidence "${conf}". Allowed: confirmed, tentative.`);
      }
      if (!isValidDateOrPlaceholder(cells[5])) {
        errors.push(`Line ${lineNo} (Observations): invalid Valid At date "${cells[5]}" (expected YYYY-MM-DD).`);
      }
      if (!isValidDateOrPlaceholder(cells[6])) {
        errors.push(`Line ${lineNo} (Observations): invalid Recorded At date "${cells[6]}" (expected YYYY-MM-DD).`);
      }
    });
  }

  const wiki = sliceSection(markdown, /^##\s+Wiki Claims\b/);
  if (wiki) {
    let claimCount = 0;
    wiki.lines.forEach((line, idx) => {
      const lineNo = wiki.startLine + idx + 1;
      const trimmed = line.trim();
      if (!trimmed.startsWith("- ")) return;
      claimCount++;
      const m = trimmed.match(/^-\s+\*\*\[([^\]]+)\]\*\*\s*(.*)$/);
      if (!m) { errors.push(`Line ${lineNo} (Wiki Claims): expected format "- **[status]** \`key\` = \`value\`".`); return; }
      const status = m[1].trim().toLowerCase();
      if (!CLAIM_STATUSES.has(status)) {
        errors.push(`Line ${lineNo} (Wiki Claims): invalid status "${status}". Allowed: ${[...CLAIM_STATUSES].join(", ")}.`);
      } else if (status === "revoked") {
        const keyMatch = m[2].match(/`([^`]+)`/);
        if (keyMatch) {
          const fullKey = keyMatch[1].trim();
          revokedKeys.push({ fullKey, leaf: fullKey.split(".").pop() });
        }
      }
    });
    if (claimCount === 0) warnings.push("Section \"Wiki Claims\" has no claim entries yet.");
  }

  if (revokedKeys.length > 0) {
    const otherText = [
      sliceSection(markdown, /^##\s+L0\b/)?.lines.join("\n") || "",
      sliceSection(markdown, /^##\s+L1\b/)?.lines.join("\n") || "",
      sliceSection(markdown, /^##\s+L2\b/)?.lines.join("\n") || "",
      sliceSection(markdown, /^##\s+Open Loops\b/)?.lines.join("\n") || "",
      sliceSection(markdown, /^##\s+Observations\b/)?.lines.join("\n") || "",
    ].join("\n").toLowerCase();
    for (const { fullKey, leaf } of revokedKeys) {
      if (otherText.includes(fullKey.toLowerCase()) || (leaf && leaf.length >= 4 && !leaf.startsWith("example_") && otherText.includes(leaf.toLowerCase()))) {
        warnings.push(`Wiki Claims: revoked key "${fullKey}" appears to be referenced in another section.`);
      }
    }
  }

  return { mode: "full", ok: errors.length === 0, errors, warnings };
}

function runSelfTest() {
  const baseDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
  const fullExample = fs.readFileSync(path.join(baseDir, "examples/MEMORY.example.md"), "utf8");
  const fullTemplate = fs.readFileSync(path.join(baseDir, "templates/MEMORY.template.md"), "utf8");
  const liteTemplate = fs.readFileSync(path.join(baseDir, "templates/MEMORY.lite.md"), "utf8");
  const fixedNow = new Date("2026-12-25T00:00:00Z").getTime();

  assert.equal(validateMemoryMarkdown(fullExample, { nowMs: fixedNow }).ok, true);
  assert.equal(validateMemoryMarkdown(fullTemplate, { nowMs: fixedNow }).ok, true);
  assert.equal(validateMemoryMarkdown(liteTemplate, { nowMs: fixedNow }).ok, true);

  // Observations & bi-temporal error cases
  assert.ok(validateMemoryMarkdown(fullExample.replace("`confirmed`", "`maybe`"), { nowMs: fixedNow }).errors.some((e) => e.includes("invalid Confidence")));
  assert.ok(validateMemoryMarkdown(fullExample.replace("| 2026-12-18 | 2026-12-25 |", "| bad-date | 2026-12-25 |"), { nowMs: fixedNow }).errors.some((e) => e.includes("Valid At")));
  assert.ok(validateMemoryMarkdown(fullExample.replace("| 2026-12-18 | 2026-12-25 |", "| 2026-12-18 | not-a-date |"), { nowMs: fixedNow }).errors.some((e) => e.includes("Recorded At")));

  // Lite & Full error cases
  assert.equal(validateMemoryMarkdown(liteTemplate.replace("**[current]**", "**[bogus]**"), { lite: true }).ok, false);
  assert.ok(validateMemoryMarkdown(fullExample.replace("`m_002`", "`m_001`"), { nowMs: fixedNow }).errors.some((e) => e.includes("duplicate ID")));
  assert.ok(validateMemoryMarkdown(fullExample.replace("`dormant`", "`expired`"), { nowMs: fixedNow }).errors.some((e) => e.includes("invalid status")));

  // Non-blocking warnings
  const warnCase = fullExample
    .replace("2026-12-25", "2026-10-01")
    .replace("| 30 |", "| 99 |")
    .replace("2026-12-28", "2026-12-01")
    .replace("portfolio site", "portfolio site (cryptotrading)");
  const rWarn = validateMemoryMarkdown(warnCase, { nowMs: fixedNow });
  assert.equal(rWarn.ok, true);
  assert.ok(rWarn.warnings.length >= 4);

  console.log("PASS: validate-memory.mjs self-test (full/lite/Observations/bi-temporal + errors + 4 warnings).");
}

if (process.argv.includes("--self-test")) {
  runSelfTest();
} else if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const args = process.argv.slice(2);
  const lite = args.includes("--lite");
  const target = args.find((a) => !a.startsWith("--"));
  if (!target) {
    console.error("Usage: node dmae-lite/validate-memory.mjs <MEMORY.md> [--lite]  |  --self-test");
    process.exit(1);
  }
  const res = validateMemoryMarkdown(fs.readFileSync(target, "utf8"), { lite });
  for (const w of res.warnings) console.warn(`WARN: ${w}`);
  for (const e of res.errors) console.error(`ERROR: ${e}`);
  if (!res.ok) {
    console.error(`\nFAILED [${res.mode}]: ${res.errors.length} error(s), ${res.warnings.length} warning(s).`);
    process.exit(1);
  }
  console.log(`PASS [${res.mode}]: ${target} is valid (${res.warnings.length} warning(s)).`);
}
