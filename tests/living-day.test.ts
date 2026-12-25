import { describe, expect, test } from "vitest";
import { createInitialState } from "../src/engine/state";
import { dayGuide, districtInfo, freeMeal, visitResident } from "../src/engine/livingDay";
import { endDay } from "../src/engine/dayTransition";
import { loadGame, serializeGame } from "../src/engine/save";
const start = () => createInitialState({ displayName: "Alex", avatarBase: "male", seed: 12 });
describe("local living day", () => {
  test("free meal is real, limited to once a personal day, and survives a save", () => {
    const game = freeMeal(start());
    expect(game.moneyCents).toBe(0);
    expect(game.clock.remainingMinutes).toBe(1415);
    expect(dayGuide(game).done).toBe(1);
    expect(() => freeMeal(loadGame(serializeGame(game)))).toThrow();
    expect(() => freeMeal(endDay(game, { transitionId: "day1", sleepMinutes: 480, sleepQuality: 1 }))).not.toThrow();
  });
  test("town contacts honor visit windows, persist and impose a daily boundary", () => {
    const game = start();
    expect(districtInfo(game, "cafe").open).toBe(false);
    expect(() => visitResident(game, "cafe", "chat")).toThrow();
    const visited = visitResident(game, "square", "help");
    expect(visited.clock.minuteOfDay).toBeGreaterThan(20);
    expect(visited.flags["town:discovered:square"]).toBe(true);
    expect(districtInfo(loadGame(serializeGame(visited)), "square").blocked).toContain("already");
    expect(() => visitResident(visited, "square", "help")).toThrow();
  });
});

import { tradeFurniture, furnitureValue } from "../src/engine/furniture";
import { interactWithHome } from "../src/engine/home";
import { getZeroJobs } from "../src/engine/zeroJobs";
import { performActivity } from "../src/engine/activity";
import { packActionInfo, packProgress, performPackAction, selectPack } from "../src/engine/careerPacks";
import { chooseHousing, getFinancialAssets, tradeInvestment } from "../src/engine/lifeSystems";
import { getLife } from "../src/engine/lifeState";
import { legacyPreview, startSuccessor } from "../src/engine/legacy";
import { completeScene } from "../src/engine/scenePlay";

test("earn, improve home, train, meet people, save, age and pass a legacy through real actions", () => {
  let game = selectPack(start(), "engineer");
  for (let day = 1; day <= 30; day++) {
    game = performActivity(game, getZeroJobs()[0]).state;
    if (day === 1) {
      game = tradeFurniture(game, "bed-01", "buy");
      expect(game.moneyCents).toBe(0);
      expect(furnitureValue(game)).toBe(900);
      const recovery = interactWithHome(game, "bed-01", "nap");
      expect(recovery.health.energy).toBeGreaterThan(game.health.energy);
      game = recovery;
    }
    game = visitResident(game, "square", "help");
    game = freeMeal(game);
    if (day === 4) game = chooseHousing(game, "shared-room");
    game = performPackAction(game, "engineer", "prepare");
    if (!packActionInfo(game, "engineer", "perform").blocked) game = performPackAction(game, "engineer", "perform");
    if (!packActionInfo(game, "engineer", "certify").blocked) game = performPackAction(game, "engineer", "certify");
    if (day === 5) game = completeScene(game, "work", "safe");
    if (day === 29) game = tradeInvestment(game, "bonds", "buy", 100);
    if (day === 30) game = tradeFurniture(game, "bed-01", "sell");
    expect(game.clock.remainingMinutes).toBeGreaterThanOrEqual(480);
    game = endDay(game, { transitionId: "day-" + day, sleepMinutes: 480, sleepQuality: 1 });
    const ledger = getLife(game);
    expect(game.moneyCents).toEqual(ledger.openingCents + ledger.ledger.reduce((sum, entry) => sum + entry.wallet, 0));
    game = loadGame(serializeGame(game));
  }
  expect(game.clock.day).toBe(31);
  expect(packProgress(game, "engineer").certificate).toBeGreaterThan(0);
  expect(legacyPreview(game).eligible).toBe(true);
  expect(legacyPreview(game).inheritedCents).toBe(Math.floor(getFinancialAssets(game).total / 2));
  const successor = startSuccessor(game, {displayName: "Next", avatarBase: "female", confirmed: true});
  expect(successor.clock.day).toBe(1);
  expect(successor.moneyCents).toBe(legacyPreview(game).inheritedCents);
  const age = endDay({...start(), clock: {...start().clock, day: 365}}, { transitionId: "year", sleepMinutes: 480, sleepQuality: 1 });
  expect(age.clock.ageYears).toBe(19);
});
