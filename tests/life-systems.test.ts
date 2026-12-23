import { describe, expect, it } from "vitest";
import { createInitialState } from "../src/engine/state";
import { endDay } from "../src/engine/dayTransition";
import { getLife } from "../src/engine/lifeState";
import { chooseHousing, connectPerson, getFinancialAssets, getLifeSystems, getWeeklyRecap, practiceWellness, relationshipOptions, relationshipStatus, setSavingsGoal, tradeInvestment } from "../src/engine/lifeSystems";
import { loadGame, serializeGame } from "../src/engine/save";

const initial = () => ({ ...createInitialState({ displayName: "Alex", avatarBase: "female", seed: 78 }), moneyCents: 150_000_000 });
const tomorrow = (game: ReturnType<typeof initial>) => endDay(game, { transitionId: "day-" + game.clock.day, sleepMinutes: 480, sleepQuality: 1 });

describe("life systems", () => {
  it("builds three relationships over ten days, with neglect and saved memories", () => {
    let game = initial();
    let neglected = connectPerson(game, "Maya", "help");
    expect(() => connectPerson(neglected, "Maya", "chat")).toThrow();
    for (let i = 0; i < 10; i++) {
      for (const person of ["Maya", "Jordan", "Zara"] as const) game = connectPerson(game, person, "help");
      game = tomorrow(game);
      neglected = tomorrow(neglected);
    }
    expect(relationshipStatus(game, "Maya").affinity).toBeGreaterThan(relationshipStatus(neglected, "Maya").affinity);
    expect(relationshipStatus(game, "Jordan").status).toEqual("Close");
    expect(relationshipOptions(game, "Zara")).toContain("mentor");
    expect(relationshipOptions(game, "Jordan")).toContain("commit");
    game = connectPerson(game, "Jordan", "commit");
    expect(relationshipStatus(game, "Jordan").partner).toBe(true);
    game = connectPerson(game, "Jordan", "separate");
    expect(relationshipStatus(game, "Jordan").partner).toBe(false);
    expect(loadGame(serializeGame(game))).toEqual(game);
    expect(getWeeklyRecap(game).days).toBe(7);
  });
  it("uses optional prepaid housing and free wellness, with no silent rent", () => {
    let game = chooseHousing(initial(), "shared-room");
    expect(game.moneyCents).toBe(initial().moneyCents - 3500);
    expect(game.home.tier).toBe("shared-room");
    expect(game.clock.remainingMinutes).toBe(1410);
    expect(() => chooseHousing(game, "shared-room")).toThrow();
    game = practiceWellness({ ...game, health: { ...game.health, stress: 40 } }, "reflect");
    expect(game.health.stress).toBe(32);
    expect(game.clock.remainingMinutes).toBe(1380);
    const next = tomorrow(game);
    expect(next.moneyCents).toBe(game.moneyCents);
    expect(getWeeklyRecap(next).expenses).toBe(3500);
  });
  it("allocates diverse fictional holdings without cash creation or lost cents", () => {
    let game = setSavingsGoal(initial(), 100000);
    game = tradeInvestment(game, "bonds", "buy", 100000);
    game = tradeInvestment(game, "enterprise", "buy", 200000);
    expect(getFinancialAssets(game).total).toBe(initial().moneyCents);
    expect(() => tradeInvestment(game, "bonds", "sell", 100001)).toThrow();
    expect(() => tradeInvestment(game, "bonds", "buy", 0.5)).toThrow();
    game = tradeInvestment(game, "enterprise", "sell", 1000);
    const next = tomorrow(game);
    expect(tomorrow(game)).toEqual(next);
    expect(endDay(next, { transitionId: "day-1", sleepMinutes: 480, sleepQuality: 1 })).toBe(next);
    const l = getLife(next);
    expect(l.openingCents + l.ledger.reduce((sum, e) => sum + e.wallet, 0)).toBe(next.moneyCents);
    expect(l.ledger.reduce((sum, e) => sum + e.investment, 0)).toBe(getFinancialAssets(next).portfolio);
    expect(getLifeSystems(next).positions.enterprise?.withdrawn).toBe(1000);
    expect(getWeeklyRecap(next).income).toBe(0);
    expect(getWeeklyRecap(next).expenses).toBe(0);
  });
  it("rejects malformed optional extension without affecting old saves", () => {
    expect(loadGame(serializeGame(initial()))).toEqual(initial());
    const game = setSavingsGoal(initial(), 100);
    expect(() => loadGame(JSON.stringify({ ...game, lifeSystems: { ...game.lifeSystems, savingsGoal: -1 } }))).toThrow();
  });
});
