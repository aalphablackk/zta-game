import { validateHustles } from "./hustles";
import { validateLifeSystems } from "./lifeSystems";
import { validateLife } from "./lifeState";
import type { GameState } from "./types";
import { validateAppearance } from "./character";
import { createStarterHome } from "./home";

export const SAVE_VERSION = 2;

type SavePayload = Partial<GameState> & { schemaVersion?: number };

function migrateSave(payload: SavePayload): GameState {
  if (payload.schemaVersion === 1) {
    return {
      ...payload,
      schemaVersion: SAVE_VERSION,
      home: payload.home ?? createStarterHome()
    } as GameState;
  }
  if (payload.schemaVersion === SAVE_VERSION) return payload as GameState;
  throw new Error("Unsupported save version.");
}

export function serializeGame(state: GameState): string {
  return JSON.stringify({ ...state, schemaVersion: SAVE_VERSION });
}

export function loadGame(serialized: string): GameState {
  let payload: SavePayload;
  try {
    payload = JSON.parse(serialized) as SavePayload;
  } catch {
    throw new Error("Save data is not valid JSON.");
  }

  const parsed = migrateSave(payload);
  if (!parsed.identity || !parsed.clock || !parsed.health || !parsed.stats || !parsed.home) {
    throw new Error("Save is missing required state.");
  }
  if (!parsed.home.propertyId || !Array.isArray(parsed.home.rooms) || !Array.isArray(parsed.home.objects)) {
    throw new Error("Save home data is invalid.");
  }
  const errors = validateAppearance(parsed.identity.appearance);
  if (errors.length) throw new Error(errors.join(" "));
  if (parsed.hustles !== undefined) validateHustles(parsed.hustles);
  if (parsed.lifeSystems !== undefined) validateLifeSystems(parsed.lifeSystems);
  if (parsed.life !== undefined) validateLife(parsed.life);
  if (!Number.isSafeInteger(parsed.moneyCents) || parsed.moneyCents < 0) throw new Error("Save money must be integer cents.");
  if (!Number.isSafeInteger(parsed.clock.day) || parsed.clock.day < 1 || !Number.isSafeInteger(parsed.clock.minuteOfDay) || !Number.isSafeInteger(parsed.clock.remainingMinutes) || parsed.clock.minuteOfDay < 0 || parsed.clock.remainingMinutes < 0 || parsed.clock.minuteOfDay + parsed.clock.remainingMinutes !== 1440 || !Array.isArray(parsed.completedActivities) || !parsed.skills || !parsed.flags) throw new Error("Invalid day or activity state.");
  return parsed;
}
