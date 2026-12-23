import { describe, expect, it } from "vitest";
import { createInitialState } from "../src/engine/state";
import { performActivity } from "../src/engine/activity";
import { claimDailyQuests, legacyPreview, questProgress, startSuccessor } from "../src/engine/legacy";
import { loadGame, serializeGame } from "../src/engine/save";
import { getLife } from "../src/engine/lifeState";
import { endDay } from "../src/engine/dayTransition";
const newGame = () => createInitialState({ displayName: "First", avatarBase: "female", seed: 42 });

describe("voluntary generational handoff", () => {
  it("requires explicit confirmation, starts a new calendar and gives a bounded inheritance", () => {
    const fresh = newGame();
    expect(() => startSuccessor(fresh, { displayName: "Next", avatarBase: "male", confirmed: true })).toThrow("30");
    const game = { ...fresh, clock: { ...fresh.clock, day: 31 }, moneyCents: 10000, skills: { music: 80, work: 21, care: 4 } };
    expect(() => startSuccessor(game, { displayName: "Next", avatarBase: "male", confirmed: false })).toThrow("Confirm");
    const preview = legacyPreview(game);
    const next = startSuccessor(game, { displayName: "Next", avatarBase: "male", confirmed: true });
    expect(next.moneyCents).toBe(5000);
    expect(getLife(next).openingCents).toBe(5000);
    expect(next.skills).toEqual({ music: 20, work: 5 });
    expect(next.clock.remainingMinutes).toBe(1440);
    expect(next.clock.day).toBe(1);
    expect(next.flags["legacy.generation"]).toBe(2);
    expect(next.flags["legacy.points"]).toBe(preview.legacyPoints);
    expect(loadGame(serializeGame(next))).toEqual(next);
    expect(game.moneyCents).toBe(10000);
  });
});
describe("optional daily goals", () => {
  const action = (category: "creative" | "care") => ({ id: category, title: category, durationMinutes: 15, energyCost: 0, fatigueGain: 0, moneyCostCents: 0, moneyRewardCents: 0, category });
  it("recognises once, persists, and never penalises missed days", () => {
    const fresh = newGame();
    expect(() => claimDailyQuests(fresh)).toThrow();
    const active = performActivity(performActivity(fresh, action("creative")).state, action("care")).state;
    const recognised = claimDailyQuests(active);
    expect(recognised.stats.insightXp).toBe(2);
    expect(claimDailyQuests(recognised)).toBe(recognised);
    const tomorrow = endDay(recognised, { transitionId: "day1", sleepMinutes: 480, sleepQuality: 1 });
    const missed = endDay(tomorrow, { transitionId: "day2", sleepMinutes: 480, sleepQuality: 1 });
    expect(questProgress(missed)).toMatchObject({ completedDays: 1, bestStreak: 1, claimedToday: false });
    expect(missed.stats.insightXp).toBe(2);
    expect(loadGame(serializeGame(missed))).toEqual(missed);
  });
});
