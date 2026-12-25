#!/usr/bin/env node
/**
 * dmae-lite — Zero-dependency DMAE v5.1 dynamic memory activation engine.
 * Generalized from Cyrene-Agent's worldbook.ts & l2-dmae-manager.ts.
 *
 * Formulas:
 *   G_sat    = (1 - A_old / A_max)^p
 *   G_repeat = 1 / (1 + rho * n_w)
 *   Ru*      = Bu * (1 + gamma * ln(1 + U_old)) * G_sat * G_repeat   [userHit]
 *   Rm       = Bm * exp(-lambda * U_old)                             [modelHit & Active]
 *   D        = (alpha * U_new^2 + beta * M_new^2) / sqrt(I)
 */

export const DEFAULT_DMAE_PARAMS = {
  maxScore: 100,
  promptThreshold: 30,
  userRewardBase: 10,
  wakeGamma: 0.5,
  modelRewardBase: 4,
  wakeLambda: 0.3,
  decayAlpha: 1.0,
  decayBeta: 0.2,
  repeatRho: 0.5,
  satPower: 2,
  repeatWindow: 6,
  wakeBonus: 5,
};

/** Default rank-based intrinsic value gradient for top-K vector/keyword hits. */
export const RANK_INTRINSIC_GRADIENT = [36, 8, 8, 1];

export function deriveState(activation, promptThreshold = DEFAULT_DMAE_PARAMS.promptThreshold) {
  if (activation >= promptThreshold) return "Active";
  if (activation > 0) return "Dormant";
  return "Archived";
}

export function createEntryState(initial = {}) {
  return {
    activation: initial.activation ?? 0,
    userSilence: initial.userSilence ?? 0,
    modelSilence: initial.modelSilence ?? 0,
    recentUserHits: Array.isArray(initial.recentUserHits) ? [...initial.recentUserHits] : [],
  };
}

/**
 * Advance a single memory entry by one conversation turn.
 *
 * @param {object} state - Current runtime state { activation, userSilence, modelSilence, recentUserHits }
 * @param {object} opts
 * @param {number} opts.turn - Monotonic turn counter
 * @param {boolean} opts.userHit - Whether the user message referenced/recalled this entry
 * @param {boolean} opts.modelHit - Whether the assistant reply referenced this entry
 * @param {number} [opts.intrinsicValue=8] - Resistance to forgetting (I > 0)
 * @param {boolean} [opts.permanent=false] - Pinned entries bypass decay
 * @param {object} [params] - Override DEFAULT_DMAE_PARAMS
 */
export function stepDmaeEntry(state, opts, params = DEFAULT_DMAE_PARAMS) {
  const {
    turn,
    userHit,
    modelHit,
    intrinsicValue = 8,
    permanent = false,
  } = opts;

  if (permanent) {
    return {
      ...state,
      activation: params.maxScore,
      state: "Active",
    };
  }

  const I = Math.max(1, intrinsicValue);
  const oldActivation = state.activation;
  const oldUserSilence = state.userSilence;
  const oldState = deriveState(oldActivation, params.promptThreshold);

  // Prune hit history outside repeatWindow
  const recentHits = state.recentUserHits.filter((t) => turn - t <= params.repeatWindow && t < turn);

  let activation = oldActivation;
  let userSilence = userHit ? 0 : oldUserSilence + 1;
  let modelSilence = modelHit ? 0 : state.modelSilence + 1;

  // Wake-up boost when an Archived entry is hit by the user
  if (userHit && oldState === "Archived") {
    activation = Math.min(params.maxScore, params.promptThreshold + params.wakeBonus);
  }

  // Reward
  if (userHit) {
    const gSat = Math.pow(Math.max(0, 1 - activation / params.maxScore), params.satPower);
    const gRepeat = 1 / (1 + params.repeatRho * recentHits.length);
    const wakeGain = 1 + params.wakeGamma * Math.log(1 + oldUserSilence);
    const ru = params.userRewardBase * wakeGain * gSat * gRepeat;
    activation = Math.min(params.maxScore, activation + ru);
    recentHits.push(turn);
  }

  if (modelHit && oldState === "Active") {
    const rm = params.modelRewardBase * Math.exp(-params.wakeLambda * oldUserSilence);
    activation = Math.min(params.maxScore, activation + rm);
  }

  // Decay when not directly hit by user on this turn
  if (!userHit) {
    const decay =
      (params.decayAlpha * userSilence * userSilence +
        params.decayBeta * modelSilence * modelSilence) /
      Math.sqrt(I);
    activation = Math.max(0, activation - decay);
  }

  const nextState = deriveState(activation, params.promptThreshold);
  return {
    activation: Number(activation.toFixed(2)),
    userSilence,
    modelSilence,
    recentUserHits: recentHits,
    state: nextState,
  };
}

// CLI demo
if (process.argv.includes("--demo")) {
  let s = createEntryState();
  const intrinsicValue = 20;
  console.log("Turn | Event        | Activation | State");
  console.log("-----+--------------+------------+---------");
  const script = [
    { label: "userHit", userHit: true, modelHit: false },
    { label: "modelHit", userHit: false, modelHit: true },
    { label: "silent", userHit: false, modelHit: false },
    { label: "silent", userHit: false, modelHit: false },
    { label: "silent", userHit: false, modelHit: false },
    { label: "silent", userHit: false, modelHit: false },
    { label: "userHit(wake)", userHit: true, modelHit: false },
  ];
  script.forEach((ev, idx) => {
    s = stepDmaeEntry(s, { turn: idx + 1, ...ev, intrinsicValue });
    console.log(
      `${String(idx + 1).padStart(4)} | ${ev.label.padEnd(12)} | ${String(s.activation).padStart(10)} | ${s.state}`
    );
  });
}
