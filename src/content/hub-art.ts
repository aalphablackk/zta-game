import type { AvatarBase } from "../engine/types";
import { STARTER_TOPS } from "../engine/character";

export const HUB_ROOM = "/assets/zta-hub/room.webp";
export const HUB_STUDIO = "/assets/zta-hub/studio.webp";
export const HUB_WORK = "/assets/zta-hub/work.webp";
export function hubAvatar(base: AvatarBase, top?: string): string {
  return "/assets/zta-hub/" + base + (top === STARTER_TOPS[1] ? "-violet" : "") + ".webp";
}
