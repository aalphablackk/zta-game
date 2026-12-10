import { describe, it, expect } from "vitest";
import { createInitialState } from "../src/engine/state";
import { getHomeObject, interactWithHome } from "../src/engine/home";
import { loadGame, serializeGame } from "../src/engine/save";

const newGame = () => createInitialState({ displayName: "Player", avatarBase: "male", seed: 7 });

describe("starter home simulation", () => {
  it("creates a starter room with five interactive objects", () => {
    const state = newGame();
    expect(state.home.tier).toBe("starter-room");
    expect(state.home.rooms).toHaveLength(1);
    expect(state.home.objects).toHaveLength(5);
    expect(getHomeObject(state, "bed-01").definition.name).toBe("Bed");
  });

  it("uses the bed to spend time and recover energy", () => {
    const state = newGame();
    const tired = { ...state, health: { ...state.health, energy: 50, fatigue: 30 } };
    const next = interactWithHome(tired, "bed-01", "nap");
    expect(next.clock.minuteOfDay).toBe(60);
    expect(next.clock.remainingMinutes).toBe(1380);
    expect(next.health.energy).toBe(75);
    expect(next.health.fatigue).toBe(15);
    expect(next.completedActivities).toHaveLength(1);
  });

  it("uses the desk to develop a skill", () => {
    const next = interactWithHome(newGame(), "desk-01", "study");
    expect(next.clock.minuteOfDay).toBe(45);
    expect(next.skills["general-learning"]).toBe(5);
  });

  it("uses the computer for creative or learning activities", () => {
    const next = interactWithHome(newGame(), "computer-01", "create-music");
    expect(next.skills["music-production"]).toBe(6);
    expect(next.clock.minuteOfDay).toBe(60);
  });

  it("changes outfit without advancing time or changing unrelated state", () => {
    const state = newGame();
    const next = interactWithHome(state, "wardrobe-01", "change-outfit");
    expect(next.clock).toEqual(state.clock);
    expect(next.moneyCents).toBe(state.moneyCents);
    expect(next.identity.appearance.equipped.tops).not.toBe(state.identity.appearance.equipped.tops);
  });

  it("rejects unknown objects and actions without mutating the original state", () => {
    const state = newGame();
    expect(() => interactWithHome(state, "missing", "nap")).toThrow("This object is not in your home.");
    expect(() => interactWithHome(state, "bed-01", "cook")).toThrow("This action is not available for that object.");
    expect(state.clock.minuteOfDay).toBe(0);
    expect(state.completedActivities).toHaveLength(0);
  });

  it("round-trips home state through the existing local save format", () => {
    const state = interactWithHome(newGame(), "desk-01", "study");
    expect(loadGame(serializeGame(state))).toEqual(state);
  });
});
