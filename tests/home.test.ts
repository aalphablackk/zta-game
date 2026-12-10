import { describe, it, expect } from "vitest";
import { createInitialState } from "../src/engine/state";
import { getHomeObject, interactWithHome } from "../src/engine/home";
import { loadGame, serializeGame, SAVE_VERSION } from "../src/engine/save";

const newGame = (avatarBase: "male" | "female" = "male") =>
  createInitialState({ displayName: "Player", avatarBase, seed: 7 });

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

  it("changes outfits without advancing time for both avatar bases", () => {
    for (const avatarBase of ["male", "female"] as const) {
      const state = newGame(avatarBase);
      const next = interactWithHome(state, "wardrobe-01", "change-outfit");
      expect(next.clock).toEqual(state.clock);
      expect(next.moneyCents).toBe(state.moneyCents);
      expect(next.identity.appearance.equipped.tops).not.toBe(state.identity.appearance.equipped.tops);
      const returned = interactWithHome(next, "wardrobe-01", "change-outfit");
      expect(returned.identity.appearance.equipped.tops).toBe(state.identity.appearance.equipped.tops);
    }
  });

  it("rejects unknown objects and actions without mutating the original state", () => {
    const state = newGame();
    expect(() => interactWithHome(state, "missing", "nap")).toThrow("This object is not in your home.");
    expect(() => interactWithHome(state, "bed-01", "cook")).toThrow("This action is not available for that object.");
    expect(state.clock.minuteOfDay).toBe(0);
    expect(state.completedActivities).toHaveLength(0);
  });

  it("round-trips home state through the current local save format", () => {
    const state = interactWithHome(newGame(), "desk-01", "study");
    expect(loadGame(serializeGame(state))).toEqual(state);
    expect(SAVE_VERSION).toBe(2);
  });

  it("migrates a version-one save without home data without losing progress", () => {
    const current = newGame();
    const legacy = {
      ...current,
      schemaVersion: 1,
      home: undefined,
      moneyCents: 12500,
      clock: { ...current.clock, day: 4, minuteOfDay: 240, remainingMinutes: 1200 },
      skills: { writing: 12 }
    };
    const migrated = loadGame(JSON.stringify(legacy));
    expect(migrated.schemaVersion).toBe(2);
    expect(migrated.home.objects).toHaveLength(5);
    expect(migrated.moneyCents).toBe(12500);
    expect(migrated.clock.day).toBe(4);
    expect(migrated.skills.writing).toBe(12);
  });

  it("preserves an existing home when migrating a version-one save", () => {
    const current = newGame();
    const legacy = { ...current, schemaVersion: 1 };
    expect(loadGame(JSON.stringify(legacy)).home).toEqual(current.home);
  });
});
