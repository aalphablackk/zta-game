import { expect, test } from "vitest";
import { gameOutcome } from "../src/components/game-presentation";
import { createInitialState } from "../src/engine/state";
import { performActivity } from "../src/engine/activity";
import { getZeroJobs } from "../src/engine/zeroJobs";
import { endDay } from "../src/engine/dayTransition";

test("scene feedback is derived from real game changes rather than invented rewards", () => {
  const before = createInitialState({displayName:"Player",avatarBase:"male",seed:1});
  const after = performActivity(before, getZeroJobs()[0]).state;
  expect(gameOutcome(before, after, "Shift complete.")).toEqual({
    title: "Shift complete.",
    changes: ["2h passed", "+$18.00", "−12% energy", "+2 skill XP"],
  });
  const tomorrow = endDay(after,{transitionId:"day-1",sleepMinutes:480,sleepQuality:1});
  expect(gameOutcome(after,tomorrow,"A new day begins.").changes).toContain("Day 2");
  expect(gameOutcome(after,tomorrow,"A new day begins.").changes.find(change=>change.endsWith("passed"))).toBeUndefined();
  expect(gameOutcome(before,before,"No change").changes).toEqual([]);
});
