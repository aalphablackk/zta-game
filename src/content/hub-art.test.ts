import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { createInitialState } from "../engine/state";
import { interactWithHome } from "../engine/home";
import { serializeGame, loadGame } from "../engine/save";
import { STARTER_TOPS } from "../engine/character";
import { HUB_ROOM, HUB_STUDIO, HUB_WORK, hubAvatar } from "./hub-art";

describe("illustrated hub", () => {
  it("resolves each shipped character/outfit combination to existing artwork", () => {
    for (const scene of [HUB_ROOM, HUB_STUDIO, HUB_WORK]) expect(existsSync(join(process.cwd(), "public", scene))).toBe(true);
    for (const base of ["male", "female"] as const) {
      for (const top of STARTER_TOPS) {
        expect(existsSync(join(process.cwd(), "public", hubAvatar(base, top)))).toBe(true);
      }
      expect(hubAvatar(base, STARTER_TOPS[0])).not.toBe(hubAvatar(base, STARTER_TOPS[1]));
    }
  });
  it("preserves outfits, activities and the existing local save schema", () => {
    const game = createInitialState({ displayName: "Alpha", avatarBase: "male", seed: 1 });
    const changed = interactWithHome(game, "wardrobe-01", "change-outfit");
    const rested = interactWithHome(changed, "bed-01", "nap");
    const restored = loadGame(serializeGame(rested));
    expect(restored.identity.displayName).toBe("Alpha");
    expect(hubAvatar(restored.identity.appearance.avatarBase, restored.identity.appearance.equipped.tops)).toContain("-violet.webp");
    expect(restored.clock.minuteOfDay).toBe(60);
    expect(restored.completedActivities).toHaveLength(1);
    expect(restored.moneyCents).toBe(game.moneyCents);
  });
});
