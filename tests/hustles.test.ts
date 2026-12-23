import { describe, expect, it } from "vitest";
import { HUSTLE_PACKS, validateHustlePacks } from "../src/content/packs/hustles";
import { buyCar, getHustles, hustleProgress, practiceHustle, recoverHustle, runHustle, serviceCar } from "../src/engine/hustles";
import { createInitialState } from "../src/engine/state";
import { endDay } from "../src/engine/dayTransition";
import { loadGame, serializeGame } from "../src/engine/save";
import { getLife } from "../src/engine/lifeState";

const initial = () => ({ ...createInitialState({ displayName: "Alex", avatarBase: "male", seed: 729 }), moneyCents: 50000 });
const advance = (g: ReturnType<typeof initial>) => endDay(g, { transitionId: "day-" + g.clock.day, sleepMinutes: 480, sleepQuality: 1 });

describe("optional hustle packs", () => {
  it("validates definitions and walks every ladder to the final without altering the core day", () => {
    expect(validateHustlePacks(HUSTLE_PACKS)).toEqual([]);
    expect(validateHustlePacks([HUSTLE_PACKS[0], HUSTLE_PACKS[0]])).toHaveLength(1);
    for (const pack of HUSTLE_PACKS) {
      let g = initial();
      if (pack.id === "racing") g = serviceCar(buyCar(g,1));
      expect(() => runHustle(g, pack.id, [0, 0, 0])).toThrow();
      for (let i = 0; i < 8; i++) g = practiceHustle(g, pack.id);
      g = advance(g);
      for (const stage of pack.stages) {
        const before = g.clock.remainingMinutes;
        const correct = pack.challenge.map(c => c.best);
        expect(hustleProgress(g, pack.id).blocked).toBe("");
        g = runHustle(g, pack.id, correct);
        expect(g.clock.remainingMinutes).toBe(before - stage.minutes);
        expect(() => runHustle(g, pack.id, correct)).toThrow();
        expect(() => runHustle(g, pack.id, [99])).toThrow();
        g = advance(g);
      }
      expect(hustleProgress(g, pack.id).track.stage).toBe(3);
      expect(getHustles(g).tracks[pack.id].wins).toBe(3);
      expect(loadGame(serializeGame(g))).toEqual(g);
      expect(getLife(g).openingCents + getLife(g).ledger.reduce((n,e) => n + e.wallet, 0)).toBe(g.moneyCents);
    }
  });
  it("allows free practice with no cash, prevents forged choices and excessive risks", () => {
    let g = { ...initial(), moneyCents: 0 };
    g = practiceHustle(g, "resale");
    expect(g.moneyCents).toBe(0);
    expect(() => runHustle(g, "resale", [0,1,2])).toThrow();
    expect(() => buyCar(g, 2)).toThrow();
    const rested = recoverHustle(g, "combat");
    expect(rested.clock.remainingMinutes).toBe(g.clock.remainingMinutes - 45);
    expect(() => loadGame(JSON.stringify({ ...g, hustles: { ...getHustles(g), injuryDays: -1 } }))).toThrow();
  });
  it("failure is recoverable, payout is deterministic, and only explicit days decay risk", () => {
    let g = practiceHustle(initial(), "combat");
    const first = runHustle(g, "combat", [0,1,0]);
    expect(runHustle(g, "combat", [0,1,0])).toEqual(first);
    expect(hustleProgress(first, "combat").track.stage).toBe(0);
    expect(first.stats.insightXp).toBeGreaterThan(g.stats.insightXp);
    g = advance(first);
    expect(hustleProgress(g, "combat").track.risk).toBeLessThan(hustleProgress(first, "combat").track.risk);
    expect(endDay(g, { transitionId: "day-1", sleepMinutes: 480, sleepQuality: 1 })).toBe(g);
  });
});
