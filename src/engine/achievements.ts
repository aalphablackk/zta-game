import { getLife } from "./lifeState";
import type { GameState } from "./types";

type Achievement = { id: string; title: string; description: string; current: number; target: number };

export function achievements(game: GameState): (Achievement & { unlocked: boolean })[] {
  const life = getLife(game);
  const progress: Achievement[] = [
    { id: "first-earnings", title: "First earnings", description: "Earn money through an activity.", current: Number(life.ledger.some(e => e.wallet > 0 && e.wallet + e.savings + e.investment > 0)), target: 1 },
    { id: "week-one", title: "One week wiser", description: "Complete seven personal days.", current: game.clock.day - 1, target: 7 },
    { id: "song-release", title: "Release day", description: "Publish your first song.", current: life.songs.filter(s => s.status === "released").length, target: 1 },
    { id: "audience", title: "A growing audience", description: "Reach 100 fans.", current: life.fans, target: 100 },
    { id: "friendship", title: "Stronger together", description: "Grow a relationship to 25 points.", current: Math.max(0, ...Object.values(life.relationships)), target: 25 },
    { id: "savings", title: "Build a cushion", description: "Save $100.", current: life.savings, target: 10000 },
    { id: "entrepreneur", title: "Small business owner", description: "Complete five market stall shifts.", current: life.counts["sell-stall"] ?? 0, target: 5 },
    { id: "learner", title: "Keep learning", description: "Earn 50 skill XP across your life.", current: Object.values(game.skills).reduce((sum, xp) => sum + xp, 0), target: 50 },
  ];
  return progress.map(item => ({ ...item, unlocked: item.current >= item.target }));
}

/** A private, locally derived summary — never a verified online score. */
export function personalScorecard(game: GameState) {
  const life = getLife(game);
  const assets = game.moneyCents + life.savings + life.investment;
  return {
    completedDays: game.clock.day - 1,
    financialAssetsCents: assets,
    totalSkillXp: Object.values(game.skills).reduce((sum, value) => sum + value, 0),
    milestonesUnlocked: achievements(game).filter(item => item.unlocked).length,
  };
}
