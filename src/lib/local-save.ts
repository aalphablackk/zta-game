import { loadGame, serializeGame } from "../engine/save";
import type { GameState } from "../engine/types";

export const SAVE_KEY = "zta.local-save.v2";
export const PREVIOUS_SAVE_KEY = SAVE_KEY + ".previous";

type SaveStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

type LoadResult =
  | { kind: "empty" }
  | { kind: "current" | "recovered"; game: GameState }
  | { kind: "corrupt" };

function readSnapshot(raw: string | null): GameState | null {
  if (raw === null) return null;
  try { return loadGame(raw); }
  catch { return null; }
}

/** Retain the last valid snapshot before replacing the current one. */
export function writeLocalSave(storage: SaveStorage, game: GameState): void {
  const next = serializeGame(game);
  loadGame(next);
  const current = storage.getItem(SAVE_KEY);
  // An identical write must not discard the recovery snapshot.
  if (current === next) return;
  if (current !== null && readSnapshot(current)) {
    storage.setItem(PREVIOUS_SAVE_KEY, current);
  }
  storage.setItem(SAVE_KEY, next);
}

export function readLocalSave(storage: SaveStorage): LoadResult {
  const currentRaw = storage.getItem(SAVE_KEY);
  const current = readSnapshot(currentRaw);
  if (current) return { kind: "current", game: current };
  const previousRaw = storage.getItem(PREVIOUS_SAVE_KEY);
  const previous = readSnapshot(previousRaw);
  if (previous) return { kind: "recovered", game: previous };
  return currentRaw === null && previousRaw === null ? { kind: "empty" } : { kind: "corrupt" };
}

export function clearLocalSave(storage: SaveStorage): void {
  // Never allow an old backup to resurrect a deliberately reset life.
  storage.removeItem(PREVIOUS_SAVE_KEY);
  storage.removeItem(SAVE_KEY);
}
