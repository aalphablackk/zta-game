import { performActivity } from "./activity";
import type { GameState } from "./types";

export const FURNITURE = [
  { id: "bed-01", basic: "bed-basic", upgrade: "bed-comfort", name: "Comfort bed", cost: 1800, image: "/assets/home/furniture/beds/furniture-bed-improved-v01.png", benefit: "More energy from a nap or rest" },
  { id: "desk-01", basic: "desk-basic", upgrade: "desk-study", name: "Study desk", cost: 1600, image: "/assets/home/furniture/desks/furniture-desk-study-v01.png", benefit: "More learning and writing XP" },
  { id: "sofa-01", basic: "sofa-basic", upgrade: "sofa-comfort", name: "Comfort sofa", cost: 1200, image: "/assets/home/furniture/sofas/furniture-sofa-improved-v01.png", benefit: "More recovery from relaxation" },
] as const;
export type FurnitureId = typeof FURNITURE[number]["id"];

export function furnitureValue(game: GameState) {
  return FURNITURE.filter(item => game.home.objects.some(object => object.id === item.id && object.definitionId === item.upgrade))
    .reduce((sum, item) => sum + Math.floor(item.cost / 2), 0);
}

export function tradeFurniture(game: GameState, id: FurnitureId, action: "buy" | "sell") {
  const item = FURNITURE.find(f => f.id === id);
  if (!item || !["buy", "sell"].includes(action)) throw new Error("This furniture transaction is unavailable.");
  const object = game.home.objects.find(o => o.id === id);
  const buying = action === "buy";
  if (object?.definitionId !== (buying ? item.basic : item.upgrade)) throw new Error("This furniture is already in the requested state.");
  if (game.health.energy < 2) throw new Error("Rest before moving furniture.");
  const next = performActivity(game, { id: "furniture:" + action + ":" + id,
    title: (buying ? "Buy " : "Sell ") + item.name, durationMinutes: 20, energyCost: 2, fatigueGain: 1,
    moneyCostCents: buying ? item.cost : 0, moneyRewardCents: buying ? 0 : Math.floor(item.cost / 2), category: "care" }).state;
  return { ...next, home: { ...next.home, objects: next.home.objects.map(o => o.id === id ? { ...o, definitionId: buying ? item.upgrade : item.basic } : o) } };
}
