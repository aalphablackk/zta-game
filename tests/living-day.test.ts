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
