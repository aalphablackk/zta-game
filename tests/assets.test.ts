import { describe, expect, it } from "vitest";
import { HOME_OBJECT_ASSET_BY_INSTANCE, HOME_SCENE_ASSETS, PLAYER_BASE_ASSETS } from "../src/content/assets";

describe("runtime presentation asset registry", () => {
  it("resolves the five starter-room scene assets", () => {
    expect(HOME_SCENE_ASSETS.room).toBe("/assets/world/starter-room-background.webp");
    expect(Object.keys(HOME_OBJECT_ASSET_BY_INSTANCE)).toEqual(["bed-01", "wardrobe-01", "desk-01", "sofa-01"]);
    for (const path of Object.values(HOME_OBJECT_ASSET_BY_INSTANCE)) {
      expect(path).toMatch(/^\/assets\/home\/furniture\//);
    }
  });

  it("provides equivalent player base entry points for both avatar choices", () => {
    expect(Object.keys(PLAYER_BASE_ASSETS)).toEqual(["male", "female"]);
    expect(PLAYER_BASE_ASSETS.male).toContain("player-base-male-");
    expect(PLAYER_BASE_ASSETS.female).toContain("player-base-female-");
  });
});
