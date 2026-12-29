import { expect, test } from "vitest";
import { createInitialState } from "../src/engine/state";
import { reviewDay } from "../src/engine/dayReview";
import { performActivity } from "../src/engine/activity";
import { getZeroJobs } from "../src/engine/zeroJobs";
import { freeMeal, visitResident } from "../src/engine/livingDay";
import { endDay } from "../src/engine/dayTransition";
import { getLife } from "../src/engine/lifeState";
import { chooseHousing, getLifeSystems } from "../src/engine/lifeSystems";
import { loadGame, serializeGame } from "../src/engine/save";

const start = () => createInitialState({displayName: "Alex", avatarBase: "female", seed: 12});

test("review uses genuine time and activity transactions without advancing or mutating game", () => {
  const game = freeMeal(visitResident(performActivity(start(), getZeroJobs()[0]).state, "square", "help"));
  const before = serializeGame(game);
  const summary = reviewDay(game, 480);
  expect(summary.earnedCents).toBe(1800);
  expect(summary.spentCents).toBe(0);
  expect(summary.time.find(c => c.id === "work")?.minutes).toBe(120);
  expect(summary.time.find(c => c.id === "social")?.minutes).toBeGreaterThan(0);
  expect(summary.activeMinutes + summary.sleepMinutes + summary.unallocatedMinutes).toBe(1440);
  expect(summary.time.reduce((sum,c) => sum + c.minutes, 0)).toBe(summary.activeMinutes);
  expect(serializeGame(game)).toBe(before);
});

test("sleep preview corresponds to real explicit day transition and persisted recap", () => {
  const game = performActivity(start(), getZeroJobs()[1]).state;
  const review = reviewDay(game, 360);
  expect(review.belowTargetMinutes).toBe(120);
  const next = loadGame(serializeGame(endDay(game, {transitionId: "day-1", sleepMinutes: review.sleepMinutes, sleepQuality: 1})));
  expect(next.clock.day).toBe(2);
  expect(next.health.sleepDebtMinutes).toBe(review.afterSleep.sleepDebtMinutes);
  expect(next.health.energy).toBe(review.afterSleep.energy);
  expect(next.health.fatigue).toBe(review.afterSleep.fatigue);
  expect(getLife(next).summaries.at(-1)).toEqual({day: 1, minutes: 180, wallet: 2600});
});

test("zero remaining time, excessive, invalid and fractional sleep are safely bounded", () => {
  const empty = start();
  const busy = performActivity(empty, {...getZeroJobs()[0], durationMinutes: 1440}).state;
  for (const requested of [0, -4, NaN, Infinity, 1440]) expect(reviewDay(busy, requested).sleepMinutes).toBe(0);
  expect(reviewDay(empty, 1441).sleepMinutes).toBe(1440);
  expect(reviewDay(empty, 480.9).sleepMinutes).toBe(480);
  expect(reviewDay(empty, -1).sleepMinutes).toBe(0);
});

test("paid housing preview matches the actual overnight bonus and expiry", () => {
  let game = performActivity(start(), getZeroJobs()[0]).state;
  game = chooseHousing(performActivity(game, getZeroJobs()[0]).state, "shared-room");
  const review = reviewDay(game, 120);
  expect(review.housingBonus).toBe(3);
  const next = endDay(game, {transitionId: "day-1", sleepMinutes: 120, sleepQuality: 1});
  expect(next.health.energy).toBe(review.afterSleep.energy);
  const expired = {...game, lifeSystems: {...getLifeSystems(game), paidThroughDay: 0}};
  expect(reviewDay(expired, 120).housingBonus).toBe(0);
});
