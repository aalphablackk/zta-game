/**
 * Stable presentation asset IDs for the first playable home slice.
 * Keep engine/save data independent from URLs: persisted state stores IDs,
 * while this module resolves those IDs to public asset paths.
 */
export const HOME_SCENE_ASSETS = {
  room: "/assets/world/starter-room-background.webp",
  objects: {
    bed: "/assets/home/furniture/beds/furniture-bed-starter-v01.png",
    wardrobe: "/assets/home/furniture/wardrobes/furniture-wardrobe-starter-v01.png",
    desk: "/assets/home/furniture/desks/furniture-desk-starter-v01.png",
    sofa: "/assets/home/furniture/sofas/furniture-sofa-starter-v01.png",
  },
} as const;

export const PLAYER_BASE_ASSETS = {
  male: "/assets/characters/player-bases/player-base-male-average-short-v01.png",
  female: "/assets/characters/player-bases/player-base-female-average-bun-v01.png",
} as const;

export type HomeSceneObjectAssetId = keyof typeof HOME_SCENE_ASSETS.objects;
export type PlayerBaseAssetId = keyof typeof PLAYER_BASE_ASSETS;

export const HOME_OBJECT_ASSET_BY_INSTANCE = {
  "bed-01": HOME_SCENE_ASSETS.objects.bed,
  "wardrobe-01": HOME_SCENE_ASSETS.objects.wardrobe,
  "desk-01": HOME_SCENE_ASSETS.objects.desk,
  "sofa-01": HOME_SCENE_ASSETS.objects.sofa,
} as const;
