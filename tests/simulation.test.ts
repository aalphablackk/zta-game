import { describe, expect, it } from "vitest";
import { performActivity } from "../src/engine/activity";
import { endDay } from "../src/engine/dayTransition";
import { assertClock, formatGameTime } from "../src/engine/calendar";
import { applyOutcome } from "../src/engine/confidence";
import { nextSeed, random01 } from "../src/engine/rng";
import { createInitialState } from "../src/engine/state";
import type { GameState } from "../src/engine/types";

function runThirtyDayBot(seed: number): GameState {
  let state = createInitialState({
    displayName: "Simulation Bot",
    avatarBase: "female",
    seed
  });

  // Start at the confidence floor to prove that setbacks do not block future progress.
  state = { ...state, stats: { ...state.stats, confidence: 0 } };

  for (let day = 1; day <= 30; day += 1) {
    const work = performActivity(state, {
      id: `bot-work-${day}`,
      title: "Part-time shift",
      durationMinutes: 360,
      energyCost: 8,
      fatigueGain: 7,
      moneyCostCents: 0,
      moneyRewardCents: 2500,
      skillId: "reliability",
      skillXp: 2,
      category: "work"
    });
    state = work.state;

    const learning = performActivity(state, {
      id: `bot-learning-${day}`,
      title: "Skill practice",
      durationMinutes: 60,
      energyCost: 5,
      fatigueGain: 3,
      moneyCostCents: 0,
      moneyRewardCents: 0,
      skillId: "reliability",
      skillXp: 1,
      category: "learning"
    });
    state = learning.state;

    // A setback is recoverable: it grants Insight XP and never removes confidence.
    state = applyOutcome(state, "setback", "Review the attempt and try a safer approach.");

    // Periodic wins prove that reaching zero confidence does not prevent later success.
    if (day % 5 === 0) {
      state = applyOutcome(state, "success", "Preparation and practice paid off.");
    }

    state = endDay(state, {
      transitionId: `bot-day-${day}`,
      sleepMinutes: 480,
      sleepQuality: 0.9
    });

    assertClock(state.clock);
    expect(state.clock.day).toBe(day + 1);
    expect(state.clock.minuteOfDay).toBe(0);
    expect(state.clock.remainingMinutes).toBe(1440);
    expect(Number.isSafeInteger(state.moneyCents)).toBe(true);
    expect(state.moneyCents).toBe(day * 2500);
    expect(state.stats.confidence).toBeGreaterThanOrEqual(0);
    expect(state.stats.confidence).toBeLessThanOrEqual(100);
    expect(state.stats.insightXp).toBeGreaterThan(0);

    for (const value of [
      state.health.physical,
      state.health.mentalWellbeing,
      state.health.energy,
      state.health.fatigue,
      state.health.stress,
      state.health.burnout
    ]) {
      expect(Number.isFinite(value)).toBe(true);
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThanOrEqual(100);
    }
  }

  return state;
}

describe("deterministic simulation invariants", () => {
  it("completes a meaningful 30-day routine without corrupting state or softlocking confidence", () => {
    const finalState = runThirtyDayBot(20261210);

    expect(finalState.clock.day).toBe(31);
    expect(finalState.moneyCents).toBe(75000);
    expect(finalState.skills.reliability).toBe(90);
    expect(finalState.stats.confidence).toBe(12);
    expect(finalState.stats.insightXp).toBe(306);
    expect(finalState.health.sleepDebtMinutes).toBe(0);
  });

  it("replays the same 30-day simulation deterministically", () => {
    expect(runThirtyDayBot(20261210)).toEqual(runThirtyDayBot(20261210));
    expect(runThirtyDayBot(20261210)).not.toEqual(runThirtyDayBot(20261211));
  });

  it("replays the same seeded random sequence", () => {
    let a = 123456;
    let b = 123456;
    for (let i = 0; i < 100; i += 1) {
      const ra = random01(a);
      const rb = random01(b);
      expect(ra.value).toBe(rb.value);
      a = ra.seed;
      b = rb.seed;
    }
    expect(nextSeed(0)).toBe(nextSeed(0));
  });

  it("formats the final minute and exact end-of-day boundary safely", () => {
    expect(formatGameTime(1439)).toBe("23:59");
    expect(formatGameTime(1440)).toBe("24:00");
    expect(() => formatGameTime(1441)).toThrow();
  });

  it("rejects invalid clock budgets", () => {
    expect(() =>
      assertClock({
        day: 1,
        minuteOfDay: 500,
        remainingMinutes: 500,
        ageYears: 18,
        transitionId: null
      })
    ).toThrow();
  });
});
