import { getFinancialAssets } from "./lifeSystems";
import { createInitialState } from "./state";
import { getLife } from "./lifeState";
import type { AvatarBase, GameState } from "./types";

const QUEST_PREFIX = "quest-day:";
const nonnegative = (value: unknown): number => typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : 0;

export function dailyQuests(game: GameState) {
  const activities = game.completedActivities;
  return [
    { id: "learn", title: "Learn or create something", done: activities.some(a => a.category === "learning" || a.category === "creative") },
    { id: "care", title: "Make time for yourself or someone else", done: activities.some(a => ["rest", "care", "social"].includes(a.category)) },
    { id: "direction", title: "Take one purposeful step", done: activities.length > 0 },
  ];
}

export function questProgress(game: GameState) {
  const days = Object.entries(game.flags)
    .filter(([key, value]) => key.startsWith(QUEST_PREFIX) && value === true)
    .map(([key]) => Number(key.slice(QUEST_PREFIX.length)))
    .filter(day => Number.isSafeInteger(day) && day >= 1 && day <= game.clock.day)
    .sort((a, b) => a - b);
  const claimedToday = days.includes(game.clock.day);
  let best = 0, run = 0, previous = 0;
  for (const day of days) {
    run = day === previous + 1 ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day;
  }
  return { completedDays: days.length, bestStreak: best, claimedToday, quests: dailyQuests(game) };
}

/** Opt-in acknowledgement; skipped days never subtract progress or rewards. */
export function claimDailyQuests(game: GameState): GameState {
  const progress = questProgress(game);
  if (progress.claimedToday) return game;
  if (!progress.quests.every(quest => quest.done)) throw new Error("Complete today's three optional goals first.");
  if (!Number.isSafeInteger(game.stats.insightXp + 2)) throw new Error("Insight limit reached.");
  return {
    ...game,
    stats: { ...game.stats, insightXp: game.stats.insightXp + 2 },
    flags: { ...game.flags, [QUEST_PREFIX + game.clock.day]: true },
  };
}

export function legacyPreview(game: GameState) {
  const life = getLife(game);
  const generation = Math.max(1, nonnegative(game.flags["legacy.generation"]));
  const existing = nonnegative(game.flags["legacy.points"]);
  const wealth = getFinancialAssets(game).total;
  if (!Number.isSafeInteger(wealth) || wealth < 0) throw new Error("Inherited wealth exceeds safe currency bounds.");
  // Use only the two strongest skills, with a bounded reduction to avoid instant mastery.
  const skills = Object.fromEntries(Object.entries(game.skills)
    .filter(([, xp]) => Number.isSafeInteger(xp) && xp >= 4)
    .sort(([a, xpA], [b, xpB]) => xpB - xpA || a.localeCompare(b))
    .slice(0, 2).map(([name, xp]) => [name, Math.min(20, Math.floor(xp / 4))]));
  const relationships = Object.fromEntries(Object.entries(life.relationships)
    .filter(([, score]) => score >= 4).map(([name, score]) => [name, Math.min(15, Math.floor(score / 4))]));
  const points = Math.min(100, Math.floor((game.clock.day - 1) / 7) + Math.floor(game.stats.confidence / 10) + Math.floor(game.stats.discipline / 10) + life.songs.filter(song => song.status === "released").length);
  return {
    eligible: game.clock.day >= 31,
    generation, inheritedCents: Math.floor(wealth / 2), skills, relationships,
    legacyPoints: Math.min(Number.MAX_SAFE_INTEGER, existing + points),
    earnedLegacyPoints: points,
    previousName: game.identity.displayName,
    completedDays: game.clock.day - 1,
  };
}

/** A voluntary, explicit successor transition; never triggered by elapsed real time. */
export function startSuccessor(game: GameState, input: { displayName: string; avatarBase: AvatarBase; confirmed: boolean }): GameState {
  if (!input.confirmed) throw new Error("Confirm the generational handoff first.");
  const preview = legacyPreview(game);
  if (!preview.eligible) throw new Error("Complete 30 personal days before choosing a successor.");
  if (input.displayName.trim().length < 1 || input.displayName.trim().length > 24) throw new Error("Enter a successor name of 1–24 characters.");
  if (!["male", "female"].includes(input.avatarBase)) throw new Error("Choose a supported avatar base.");
  const next = createInitialState({ displayName: input.displayName, avatarBase: input.avatarBase, seed: (game.seed + 2654435761) >>> 0 });
  const life = getLife(next);
  return {
    ...next,
    moneyCents: preview.inheritedCents,
    skills: preview.skills,
    stats: { ...next.stats, confidence: Math.min(100, next.stats.confidence + Math.min(15, preview.legacyPoints)) },
    life: { ...life, openingCents: preview.inheritedCents, relationships: preview.relationships },
    flags: {
      ...next.flags,
      "legacy.generation": preview.generation + 1,
      "legacy.points": preview.legacyPoints,
      "legacy.previousName": preview.previousName,
      "legacy.previousDays": preview.completedDays,
      "legacy.inheritedCents": preview.inheritedCents,
    },
  };
}
