import type { GameState } from "./types";

export const DEAL_TYPES = ["indie", "major", "management", "independent"] as const;
export type DealType = typeof DEAL_TYPES[number];
export const DEAL_PRIORITIES = ["balance", "royalties", "advance", "control"] as const;
export type DealPriority = typeof DEAL_PRIORITIES[number];
export type DealTerms = {
  name: string; advanceCents: number; royaltyPercent: number; creativeControl: "High" | "Partial" | "Low";
  releaseTerm: number; marketingFans: number; buyoutCents: number; exclusive: boolean;
};
const BASE_TERMS: Record<DealType, DealTerms> = {
  indie: { name:"Indie label", advanceCents:40000, royaltyPercent:65, creativeControl:"High", releaseTerm:3, marketingFans:250, buyoutCents:20000, exclusive:true },
  major: { name:"Major label", advanceCents:125000, royaltyPercent:35, creativeControl:"Low", releaseTerm:5, marketingFans:750, buyoutCents:90000, exclusive:true },
  management: { name:"Management only", advanceCents:10000, royaltyPercent:85, creativeControl:"High", releaseTerm:2, marketingFans:150, buyoutCents:5000, exclusive:false },
  independent: { name:"Independent", advanceCents:0, royaltyPercent:100, creativeControl:"High", releaseTerm:0, marketingFans:0, buyoutCents:0, exclusive:false },
};
export function quoteDeal(game: GameState, deal: DealType, priority: DealPriority): DealTerms {
  if (!DEAL_TYPES.includes(deal) || !DEAL_PRIORITIES.includes(priority)) throw new Error("Unknown deal terms.");
  const terms = {...BASE_TERMS[deal]};
  if (deal === "independent") return terms;
  const skillBonus = Math.floor(Math.min(100, game.skills.business ?? 0) / 10);
  terms.royaltyPercent = Math.min(95, terms.royaltyPercent + skillBonus);
  if (priority === "royalties") {
    terms.advanceCents = Math.round(terms.advanceCents * 0.75);
    terms.royaltyPercent = Math.min(95, terms.royaltyPercent + 10);
  } else if (priority === "advance") {
    terms.advanceCents = Math.round(terms.advanceCents * 1.25);
    terms.royaltyPercent = Math.max(10, terms.royaltyPercent - 10);
    terms.buyoutCents = Math.round(terms.buyoutCents * 1.25);
  } else if (priority === "control") {
    terms.creativeControl = terms.creativeControl === "Low" ? "Partial" : "High";
    terms.marketingFans = Math.round(terms.marketingFans * 0.7);
  }
  return terms;
}
export function releasedCount(game: GameState): number {
  return game.life?.songs.filter(song => song.status === "released").length ?? 0;
}
export function activeDeal(game: GameState): boolean {
  const f = game.flags;
  return f["music:dealAccepted"] === true && f["music:dealEnded"] !== true
    && typeof f["music:dealUntilRelease"] === "number"
    && releasedCount(game) < f["music:dealUntilRelease"];
}
export function musicRoyaltyPercent(game: GameState): number {
  const share = game.flags["music:royaltyPercent"];
  return activeDeal(game) && typeof share === "number" && Number.isSafeInteger(share) && share >= 0 && share <= 100 ? share : 100;
}
