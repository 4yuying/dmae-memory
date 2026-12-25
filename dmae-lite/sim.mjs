#!/usr/bin/env node
/**
 * sim — Zero-dependency DMAE v5.1 scenario simulator.
 * Compares retention, spam damping, and wake-up recall across intrinsic values.
 */
import { createEntryState, stepDmaeEntry } from "./dmae.mjs";

const SCENARIOS = [
  {
    name: "Core L0/L2 memory (I=36) — brief mention then silence",
    intrinsicValue: 36,
    events: [
      { label: "hit", u: true, m: false },
      { label: "echo", u: false, m: true },
      ...Array.from({ length: 8 }, () => ({ label: "quiet", u: false, m: false })),
      { label: "wake", u: true, m: false },
    ],
  },
  {
    name: "Low-value trivia (I=4) — fades quickly",
    intrinsicValue: 4,
    events: [
      { label: "hit", u: true, m: false },
      ...Array.from({ length: 5 }, () => ({ label: "quiet", u: false, m: false })),
    ],
  },
  {
    name: "Repeated spam hits (I=8) — repeat damping kicks in",
    intrinsicValue: 8,
    events: Array.from({ length: 6 }, () => ({ label: "spam", u: true, m: false })),
  },
];

for (const sc of SCENARIOS) {
  console.log(`\n=== ${sc.name} ===`);
  let state = createEntryState();
  const rows = [];
  sc.events.forEach((ev, i) => {
    state = stepDmaeEntry(state, {
      turn: i + 1,
      userHit: ev.u,
      modelHit: ev.m,
      intrinsicValue: sc.intrinsicValue,
    });
    rows.push(`T${i + 1}:${ev.label}=${state.activation}(${state.state})`);
  });
  console.log(rows.join(" -> "));
}
