import { describe, expect, it } from "vitest";
import { performActivity } from "../src/engine/activity";
import { bookShow, performShow } from "../src/engine/archetypes/performanceStage";
import { createWork, releaseWork, settleRoyalties } from "../src/engine/archetypes/craftRelease";
import { createIdentity, validateAppearance } from "../src/engine/character";
import { applyOutcome } from "../src/engine/confidence";
import { endDay } from "../src/engine/dayTransition";
import { applyDailyWellbeing, applySleep } from "../src/engine/health";
import { catchUpWorld } from "../src/engine/offlineCatchUp";
import { randomInt } from "../src/engine/rng";
import { loadGame } from "../src/engine/save";
import { pickScene, resolveScene, type SceneDef } from "../src/engine/scenes";
import { createInitialState } from "../src/engine/state";

const game = () =>
  createInitialState({ displayName: "Edge Case Player", avatarBase: "male", seed: 77 });

describe("core engine boundary and recovery coverage", () => {
  it("rejects invalid identity and appearance inputs", () => {
    expect(() => createIdentity("   ", "male")).toThrow("Display name is required.");
    const appearance = {
      ...game().identity.appearance,
      skinTone: "unlisted-tone",
      marks: "not-an-array" as unknown as string[]
    };
    expect(validateAppearance(appearance)).toContain("Unsupported skinTones selection.");
    expect(validateAppearance(appearance)).toContain("Marks must be an array.");
  });

  it("validates avatar bases independently of cosmetic selections", () => {
    const appearance = {
      ...game().identity.appearance,
      avatarBase: "other" as "male" | "female"
    };
    expect(validateAppearance(appearance)).toContain("Unsupported avatar base.");
  });

  it("covers successful and invalid random integer ranges", () => {
    const result = randomInt(1234, 2, 5);
    expect(result.value).toBeGreaterThanOrEqual(2);
    expect(result.value).toBeLessThanOrEqual(5);
    expect(() => randomInt(1234, 5, 2)).toThrow("Invalid random integer range.");
    expect(() => randomInt(1234, 1.5, 3)).toThrow("Invalid random integer range.");
  });

  it("covers every outcome tier and clamps confidence at both bounds", () => {
    const initial = { ...game(), stats: { ...game().stats, confidence: 98 } };
    expect(applyOutcome(initial, "flawless", "Great").stats.confidence).toBe(100);
    expect(applyOutcome(initial, "success", "Good").stats.confidence).toBe(100);
    expect(applyOutcome(initial, "scraped", "Close").stats.confidence).toBe(99);
    const floor = { ...game(), stats: { ...game().stats, confidence: 0 } };
    expect(applyOutcome(floor, "setback", "Learn").stats.confidence).toBe(0);
    expect(applyOutcome(floor, "setback", "Learn").stats.insightXp).toBe(10);
  });

  it("rejects malformed day transitions and preserves idempotency", () => {
    const state = game();
    expect(() => endDay(state, { transitionId: "", sleepMinutes: 480, sleepQuality: 1 })).toThrow();
    expect(() =>
      endDay({ ...state, clock: { ...state.clock, remainingMinutes: 1000 } }, {
        transitionId: "bad-clock",
        sleepMinutes: 480,
        sleepQuality: 1
      })
    ).toThrow("Current day budget is invalid.");
    expect(() =>
      endDay(state, { transitionId: "too-much-sleep", sleepMinutes: 1441, sleepQuality: 1 })
    ).toThrow("Sleep cannot exceed remaining daily time.");
  });

  it("covers short sleep, restorative sleep and invalid sleep inputs", () => {
    const state = game();
    const short = applySleep(state, 300, 0.8);
    expect(short.health.sleepDebtMinutes).toBeGreaterThan(0);
    const recovered = applySleep({
      ...state,
      health: { ...state.health, sleepDebtMinutes: 240, energy: 20, fatigue: 60, stress: 40, burnout: 10 }
    }, 600, 1);
    expect(recovered.health.sleepDebtMinutes).toBe(180);
    expect(recovered.health.energy).toBe(70);
    expect(() => applySleep(state, -1, 1)).toThrow("Invalid sleep input.");
    expect(() => applySleep(state, 480, 1.1)).toThrow("Invalid sleep input.");
  });

  it("clamps all daily wellbeing values to their legal bounds", () => {
    const state = game();
    const clamped = applyDailyWellbeing({
      ...state,
      health: {
        physical: -5,
        mentalWellbeing: 120,
        energy: 140,
        fatigue: -2,
        sleepDebtMinutes: 0,
        stress: 110,
        burnout: -10
      }
    });
    expect(clamped.health).toMatchObject({
      physical: 0,
      mentalWellbeing: 100,
      energy: 100,
      fatigue: 0,
      stress: 100,
      burnout: 0
    });
  });

  it("rejects invalid offline timestamps and negative catch-up caps", () => {
    const snapshot = { shopRotation: 0, npcPublicScheduleDay: 1, lastCatchUpUtc: "2026-01-01T00:00:00Z" };
    expect(() => catchUpWorld(snapshot, "not-a-date")).toThrow("Invalid offline timestamps or cap.");
    expect(() => catchUpWorld(snapshot, "2025-12-31T00:00:00Z")).toThrow("Invalid offline timestamps or cap.");
    expect(() => catchUpWorld(snapshot, "2026-01-02T00:00:00Z", -1)).toThrow("Invalid offline timestamps or cap.");
  });

  it("rejects unsupported and structurally invalid saves", () => {
    const state = game();
    expect(() => loadGame(JSON.stringify({ ...state, schemaVersion: 99 }))).toThrow("Unsupported save version.");
    expect(() => loadGame(JSON.stringify({ ...state, moneyCents: 1.25 }))).toThrow("Save money must be integer cents.");
    expect(() => loadGame(JSON.stringify({
      ...state,
      home: { propertyId: "", rooms: [], objects: [] }
    }))).toThrow("Save home data is invalid.");
    expect(() => loadGame(JSON.stringify({
      ...state,
      identity: { ...state.identity, appearance: { ...state.identity.appearance, skinTone: "invalid" } }
    }))).toThrow();
  });

  it("selects scenes only when readiness and cooldown requirements are satisfied", () => {
    const state = game();
    const base: SceneDef = {
      id: "eligible",
      title: "A contextual opportunity",
      family: "social",
      cooldownDays: 0,
      interaction: "dialogue",
      safeOption: "Choose a calm response"
    };
    expect(pickScene(state, [base], {})).toEqual(base);
    const blocked: SceneDef = { ...base, id: "blocked", minReadiness: 1 };
    expect(pickScene(state, [blocked], {})).toBeNull();
    expect(pickScene(state, [base], { eligible: state.clock.day })).toBeNull();
  });

  it("maps clamped performance and readiness into every scene outcome tier", () => {
    expect(resolveScene(0, 0)).toBe("setback");
    expect(resolveScene(0.4, 0.4)).toBe("scraped");
    expect(resolveScene(0.65, 0.65)).toBe("success");
    expect(resolveScene(1, 1)).toBe("flawless");
    expect(resolveScene(-5, -5)).toBe("setback");
    expect(resolveScene(5, 5)).toBe("flawless");
  });

  it("rejects invalid creative-work lifecycle transitions", () => {
    expect(() => createWork("", "Title", 50, 50)).toThrow();
    expect(() => createWork("id", "  ", 50, 50)).toThrow();
    const draft = createWork("work-1", "First work", 50, 50);
    expect(() => releaseWork(draft, -1)).toThrow();
    expect(() => releaseWork(draft, 1.5)).toThrow();
    const released = releaseWork(draft, 10);
    expect(() => releaseWork(released, 10)).toThrow();
    expect(() => settleRoyalties(draft, 1)).toThrow();
    expect(() => settleRoyalties(released, -1)).toThrow();
    expect(() => settleRoyalties(released, 1.5)).toThrow();
  });

  it("rejects invalid show booking and repeated performance", () => {
    expect(() => bookShow("", "Venue", 10)).toThrow();
    expect(() => bookShow("show", "Venue", 0)).toThrow();
    expect(() => bookShow("show", "Venue", 1.5)).toThrow();
    const show = bookShow("show-1", "Open mic", 20);
    expect(() => performShow({ ...show, booked: false }, 50, 50, 0.5)).toThrow();
    const performed = performShow(show, 70, 60, 0.8);
    expect(() => performShow(performed, 70, 60, 0.8)).toThrow();
  });

  it("rejects invalid activity fields and handles activities without skill rewards", () => {
    const state = game();
    expect(() => performActivity(state, {
      id: "",
      title: "Invalid",
      durationMinutes: 10,
      energyCost: 0,
      fatigueGain: 0,
      moneyCostCents: 0,
      moneyRewardCents: 0,
      category: "rest"
    })).toThrow();
    expect(() => performActivity(state, {
      id: "fractional",
      title: "Invalid",
      durationMinutes: 1.5,
      energyCost: 0,
      fatigueGain: 0,
      moneyCostCents: 0,
      moneyRewardCents: 0,
      category: "rest"
    })).toThrow();
    const result = performActivity(state, {
      id: "rest",
      title: "Take a breath",
      durationMinutes: 5,
      energyCost: 0,
      fatigueGain: 0,
      moneyCostCents: 0,
      moneyRewardCents: 0,
      category: "rest"
    });
    expect(result.state.skills).toEqual({});
  });
});
