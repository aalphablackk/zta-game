import { describe, expect, it } from "vitest";
import { achievements, personalScorecard } from "../src/engine/achievements";
import { createInitialState } from "../src/engine/state";
import { performActivity } from "../src/engine/activity";
import { getZeroJobs } from "../src/engine/zeroJobs";
import { transfer } from "../src/engine/lifeState";
const base = createInitialState({ displayName: "Test", avatarBase: "male", seed: 42 });
describe("local achievements", () => {
  it("derives progress without mutating state or awarding arbitrary score", () => {
    expect(achievements(base).every(item => !item.unlocked)).toBe(true);
    const next = performActivity(base, getZeroJobs()[0]).state;
    expect(achievements(next).find(a => a.id === "first-earnings")?.unlocked).toBe(true);
    expect(personalScorecard(next).financialAssetsCents).toBe(next.moneyCents);
    expect(personalScorecard(next).milestonesUnlocked).toBe(1);
    expect(base.moneyCents).toBe(0);
  });
  it("does not count internal transfers as new financial assets", () => {
    const rich = { ...base, moneyCents: 150_000_000 };
    const saved = transfer(rich, "save", 120_000_000);
    expect(personalScorecard(saved).financialAssetsCents).toBe(150_000_000);
    expect(achievements(saved).find(a => a.id === "savings")?.unlocked).toBe(true);
    const withdrawal = transfer(saved, "withdraw", 3000);
    expect(achievements(withdrawal).find(a => a.id === "first-earnings")?.unlocked).toBe(false);
  });
});
