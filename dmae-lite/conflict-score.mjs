#!/usr/bin/env node
/**
 * conflict-score — Zero-dependency weighted memory conflict scorer.
 * Generalized from Cyrene-Agent's memory-conflict-score.ts.
 */

export function scoreMemoryConflict(input) {
  const penalties = [];
  let score = 0;

  const ragCandidate = input.candidateSource === "rag" || input.ragScore !== undefined;
  const recentInjection = input.candidateSource === "recent_injection" || input.recentInjection === true;

  if (input.correctionIntent) score += 28;
  if (input.localContradiction) score += 24;
  if (recentInjection) score += 16;

  if (ragCandidate && input.ragScore !== undefined) {
    if (input.ragScore >= 0.75) score += 25;
    else if (input.ragScore >= 0.45) score += 18;
    else score += 10;
  }

  if (input.evidence === "both") score += 15;
  else if (input.evidence === "one_side") score += 8;

  if (input.activeTarget) score += 10;

  if (input.impactScope === "high") score += 10;
  else if (input.impactScope === "medium") score += 6;
  else if (input.impactScope === "low") score += 3;

  if (input.recentlyResolvedSamePair) {
    score -= 35;
    penalties.push("recently_resolved_same_pair");
  }

  const conflictScore = Math.max(0, Math.min(100, Math.round(score)));
  const resolverPriority =
    conflictScore >= 75 ? "high"
    : conflictScore >= 55 ? "normal"
    : conflictScore >= 35 ? "idle"
    : "none";

  return { conflictScore, resolverPriority, penalties };
}

if (process.argv.includes("--demo")) {
  const cases = [
    {
      name: "Explicit user correction on active L0 fact",
      input: { candidateSource: "local", correctionIntent: true, localContradiction: true, evidence: "both", activeTarget: true, impactScope: "high" },
    },
    {
      name: "Weak RAG overlap on dormant note",
      input: { candidateSource: "rag", ragScore: 0.4, evidence: "one_side", activeTarget: false, impactScope: "low" },
    },
    {
      name: "Recently resolved same pair (suppressed)",
      input: { candidateSource: "local", correctionIntent: true, evidence: "both", activeTarget: true, impactScope: "medium", recentlyResolvedSamePair: true },
    },
  ];
  for (const c of cases) {
    const res = scoreMemoryConflict(c.input);
    console.log(`${c.name} => score=${res.conflictScore}, priority=${res.resolverPriority}`);
  }
}
