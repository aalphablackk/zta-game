import { describe, expect, it } from "vitest";
import { endDay } from "../src/engine/dayTransition";
import { assertClock, formatGameTime } from "../src/engine/calendar";
import { nextSeed, random01 } from "../src/engine/rng";
import { createInitialState } from "../src/engine/state";

describe("deterministic simulation invariants", () => {
  it("completes a 30-day bot run without corrupting the personal calendar", () => {
    let state = createInitialState({ displayName: "Simulation Bot", avatarBase: "female", seed: 20261210 });
    for (let day = 1; day <= 30; day += 1) {
      state = endDay(state, { transitionId: `bot-day-${day}`, sleepMinutes: 480, sleepQuality: 0.9 });
      assertClock(state.clock);
      expect(state.clock.day).toBe(day + 1);
      expect(state.clock.remainingMinutes).toBe(1440);
      expect(state.moneyCents).toBe(0);
    }
    expect(state.health.sleepDebtMinutes).toBe(0);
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
    expect(() => assertClock({ day: 1, minuteOfDay: 500, remainingMinutes: 500, ageYears: 18, transitionId: null })).toThrow();
  });
});
