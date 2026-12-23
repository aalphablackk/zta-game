import { HUSTLE_PACKS, type HustlePack } from "../content/packs/hustles";
import { performActivity } from "./activity";
import { randomInt } from "./rng";
import type { GameState } from "./types";

export type HustleProgress = { wins: number; sessions: number; risk: number; stage: number; lastCompetitionDay: number; result: string };
export type HustleState = { tracks: Record<string, HustleProgress>; carTier: number; carUpgrade: number; injuryDays: number };
const initialTrack = (): HustleProgress => ({ wins: 0, sessions: 0, risk: 0, stage: 0, lastCompetitionDay: 0, result: "" });
const initialState = (): HustleState => ({ tracks: {}, carTier: 0, carUpgrade: 0, injuryDays: 0 });
const bound = (n: number) => Math.max(0, Math.min(100, n));
export const getHustles = (game: GameState) => game.hustles ?? initialState();
const safe = (n: number) => Number.isSafeInteger(n) && n >= 0;

function packFor(id: string): HustlePack {
  const pack = HUSTLE_PACKS.find(p => p.id === id);
  if (!pack) throw new Error("Unknown hustle.");
  return pack;
}
export function hustleProgress(game: GameState, id: string) {
  const pack = packFor(id);
  const h = getHustles(game);
  const track = h.tracks[id] ?? initialTrack();
  const stage = pack.stages[Math.min(track.stage, pack.stages.length - 1)];
  const skill = game.skills[pack.skill] ?? 0;
  const blocked = track.lastCompetitionDay === game.clock.day ? "Return tomorrow to compete." :
    track.stage >= pack.stages.length ? "Final complete. Continue practice or explore another lane." :
    h.injuryDays > 0 && id === "combat" ? "Recover before competing." :
    id === "racing" && track.stage >= 1 && h.carTier === 0 ? "Acquire a club car before entering the next tier." :
    track.risk >= 70 ? "Take a recovery session to reduce risk." :
    skill < stage.minSkill ? "Train until you have " + stage.minSkill + " XP." :
    game.health.energy < stage.energy || game.health.physical < 25 ? "Rest and recover before competing." :
    game.moneyCents < stage.entry ? "Not enough cash for entry." :
    game.clock.remainingMinutes < stage.minutes ? "Not enough time remaining today." : "";
  return { pack, track, stage, skill, blocked };
}
export function practiceHustle(game: GameState, id: string): GameState {
  const { pack } = hustleProgress(game, id);
  const { practice } = pack;
  if (game.health.energy < practice.energy) throw new Error("Rest before training.");
  if (id === "combat" && getHustles(game).injuryDays > 0) throw new Error("Recover from the injury before training.");
  const next = performActivity(game, {
    id: "hustle:practice:" + id, title: practice.title, durationMinutes: practice.minutes, energyCost: practice.energy,
    fatigueGain: Math.ceil(practice.energy / 2), moneyCostCents: practice.cost, moneyRewardCents: 0, category: "learning", skillId: pack.skill, skillXp: 5,
  }).state;
  return next;
}

export function runHustle(game: GameState, id: string, choices: readonly number[]): GameState {
  const { pack, track, stage, skill, blocked } = hustleProgress(game, id);
  if (blocked) throw new Error(blocked);
  if (choices.length !== pack.challenge.length || choices.some((choice, i) => !Number.isInteger(choice) || choice < 0 || choice >= pack.challenge[i].options.length)) throw new Error("Complete the challenge.");
  const h = getHustles(game);
  const correct = choices.filter((choice, i) => choice === pack.challenge[i].best).length;
  const readiness = skill - stage.minSkill + (id === "racing" ? 4 * h.carUpgrade : 0);
  const chance = randomInt((game.seed + game.clock.day * 65537 + track.sessions * 263 + id.length * 7919) >>> 0, -8, 8).value;
  const score = bound(Math.round(correct / pack.challenge.length * 70 + Math.min(20, Math.max(0, readiness)) + game.health.energy / 10 - track.risk / 5 + chance));
  const won = score >= 65;
  const reward = Math.round(stage.minReward + (stage.maxReward - stage.minReward) * score / 100);
  const risk = bound(track.risk + stage.risk + (won ? -5 : 10));
  const injured = id === "combat" && !won && risk >= 45;
  const next = performActivity(game, {
    id: "hustle:competition:" + id, title: stage.title, durationMinutes: stage.minutes, energyCost: stage.energy,
    fatigueGain: Math.ceil(stage.energy / 2), moneyCostCents: stage.entry, moneyRewardCents: reward, category: id === "gigs" || id === "resale" ? "work" : "creative", skillId: pack.skill, skillXp: won ? 8 : 4,
  }).state;
  const result = (won ? "Qualified" : "Learning experience") + " · score " + score + "/100" + (injured ? " · injury: rest two days" : "");
  return {
    ...next,
    health: { ...next.health, physical: bound(next.health.physical - (injured ? 8 : 0)), stress: bound(next.health.stress + (won ? -1 : 3)) },
    stats: { ...next.stats, confidence: bound(next.stats.confidence + (won ? 3 : 0)), discipline: bound(next.stats.discipline + 1), insightXp: next.stats.insightXp + (won ? 1 : 4) },
    hustles: { ...h, injuryDays: injured ? 2 : h.injuryDays, tracks: { ...h.tracks, [id]: {
      wins: track.wins + (won ? 1 : 0), sessions: track.sessions + 1, stage: track.stage + (won ? 1 : 0), risk, lastCompetitionDay: game.clock.day, result,
    } } },
  };
}
export function recoverHustle(game: GameState, id: string): GameState {
  const { pack, track } = hustleProgress(game, id);
  const h = getHustles(game);
  const next = performActivity(game, {
    id: "hustle:recovery:" + id, title: "Recover · " + pack.name, durationMinutes: 45,
    energyCost: -6, fatigueGain: -5, moneyCostCents: 0, moneyRewardCents: 0, category: "rest",
  }).state;
  return { ...next, hustles: { ...h, tracks: { ...h.tracks, [id]: { ...track, risk: bound(track.risk - 18) } } } };
}

export const CAR_OPTIONS = [{ label: "Shared club car", cost: 0 }, { label: "Club car", cost: 2400 }, { label: "Competition car", cost: 6500 }] as const;
export function buyCar(game: GameState, tier: number): GameState {
  const h = getHustles(game);
  if (!Number.isInteger(tier) || tier !== h.carTier + 1 || tier > 2) throw new Error("Choose the next car tier.");
  const option = CAR_OPTIONS[tier];
  const next = performActivity(game, { id: "hustle:car:" + tier, title: "Acquire " + option.label, durationMinutes: 30, energyCost: 2, fatigueGain: 1, moneyCostCents: option.cost, moneyRewardCents: 0, category: "care" }).state;
  return { ...next, hustles: { ...h, carTier: tier, carUpgrade: 0 } };
}
export function serviceCar(game: GameState): GameState {
  const h = getHustles(game);
  if (h.carTier === 0 || h.carUpgrade >= h.carTier + 1) throw new Error("No further abstract car upgrades available.");
  const next = performActivity(game, { id: "hustle:car:upgrade", title: "Club workshop service", durationMinutes: 45, energyCost: 3, fatigueGain: 2, moneyCostCents: 600, moneyRewardCents: 0, category: "care", skillId: "mechanics", skillXp: 4 }).state;
  return { ...next, hustles: { ...h, carUpgrade: h.carUpgrade + 1 } };
}
export function settleHustleDay(game: GameState): GameState {
  if (!game.hustles) return game;
  const h = getHustles(game);
  const tracks = Object.fromEntries(Object.entries(h.tracks).map(([id, p]) => [id, { ...p, risk: bound(p.risk - 8) }]));
  return { ...game, hustles: { ...h, tracks, injuryDays: Math.max(0, h.injuryDays - 1) } };
}

export function validateHustles(data: unknown): asserts data is HustleState {
  if (!data || typeof data !== "object") throw new Error("Invalid hustle state.");
  const h = data as HustleState;
  if (!safe(h.carTier) || h.carTier > 2 || !safe(h.carUpgrade) || h.carUpgrade > h.carTier + 1 || !safe(h.injuryDays) || h.injuryDays > 2 || !h.tracks || typeof h.tracks !== "object" || Array.isArray(h.tracks)) throw new Error("Invalid hustle state.");
  for (const [id, p] of Object.entries(h.tracks)) {
    const pack = packFor(id);
    if (!p || ![p.wins, p.sessions, p.risk, p.stage, p.lastCompetitionDay].every(safe) || p.risk > 100 || p.stage > pack.stages.length || p.wins > p.sessions || p.wins !== p.stage || typeof p.result !== "string") throw new Error("Invalid hustle track.");
  }
}
