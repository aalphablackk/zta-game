import { describe, expect, it } from "vitest";
import { createInitialState } from "../src/engine/state";
import { serializeGame } from "../src/engine/save";
import { clearLocalSave, readLocalSave, writeLocalSave, SAVE_KEY, PREVIOUS_SAVE_KEY } from "../src/lib/local-save";

const game = createInitialState({ displayName: "Tester", avatarBase: "female", seed: 42 });
const memoryStorage = () => {
  const values = new Map<string, string>();
  return { getItem: (k: string) => values.get(k) ?? null, setItem: (k: string, value: string) => { values.set(k, value); }, removeItem: (k: string) => { values.delete(k); } };
};

describe("local recovery journal", () => {
  it("loads legacy direct save and retains the last valid snapshot", () => {
    const s = memoryStorage();
    s.setItem(SAVE_KEY, serializeGame(game));
    const second = { ...game, moneyCents: 10 };
    writeLocalSave(s, second);
    expect(readLocalSave(s)).toEqual({ kind: "current", game: second });
    writeLocalSave(s, second);
    s.setItem(SAVE_KEY, "invalid JSON");
    expect(readLocalSave(s)).toEqual({ kind: "recovered", game });
    writeLocalSave(s, game);
    expect(readLocalSave(s)).toEqual({ kind: "current", game });
  });
  it("preserves current state when storage quota interrupts a write", () => {
    const s = memoryStorage();
    writeLocalSave(s, game);
    const broken = { ...s, setItem: (key: string, value: string) => {
      if (key === SAVE_KEY) throw new Error("quota");
      s.setItem(key, value);
    }};
    expect(() => writeLocalSave(broken, { ...game, moneyCents: 1 })).toThrow("quota");
    expect(readLocalSave(s)).toEqual({ kind: "current", game });
    expect(s.getItem(PREVIOUS_SAVE_KEY)).toBe(serializeGame(game));
  });
  it("reports corruption without clearing it; explicit reset removes both copies", () => {
    const s = memoryStorage();
    s.setItem(SAVE_KEY, "{bad");
    expect(readLocalSave(s)).toEqual({ kind: "corrupt" });
    expect(s.getItem(SAVE_KEY)).toBe("{bad");
    s.setItem(PREVIOUS_SAVE_KEY, serializeGame(game));
    clearLocalSave(s);
    expect(readLocalSave(s)).toEqual({ kind: "empty" });
  });
});
