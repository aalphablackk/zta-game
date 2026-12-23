import { performActivity } from "./activity";
import { getLife } from "./lifeState";
import { getMusicProgress } from "./musicCareer";
import { computeReadiness } from "./readiness";
import type { ActivityDefinition, GameState } from "./types";

/** Music actions share the normal time, wallet, health and skill transaction. */
type WorkshopAction = ActivityDefinition & {
  minimumTier?: number;
  gear?: "microphone" | "interface";
  audienceGain?: number;
};
const task = (
  id: string, title: string, minutes: number, energy: number, skill: string, xp: number,
  options: Partial<WorkshopAction> = {},
): WorkshopAction => ({
  id: "workshop:" + id, title, durationMinutes: minutes, energyCost: energy,
  fatigueGain: Math.ceil(energy / 2), moneyCostCents: 0, moneyRewardCents: 0,
  skillId: skill, skillXp: xp, category: "creative", ...options,
});
export const WORKSHOP_ACTIONS: readonly WorkshopAction[] = [
  task("vocals", "Practice vocals", 30, 5, "vocals", 5),
  task("instrument", "Practice instrument", 45, 7, "instrument", 7),
  task("lyrics", "Study songwriting", 45, 5, "songwriting", 6, { category: "learning" }),
  task("production", "Study production", 45, 5, "music-production", 6, { category: "learning" }),
  task("industry", "Study music business", 45, 4, "business", 6, { category: "learning" }),
  task("mentor", "Ask the studio mentor", 30, 3, "networking", 4, { category: "social" }),
  task("content", "Post a practice clip", 30, 4, "marketing", 4, { audienceGain: 4 }),
  task("network", "Meet local artists", 60, 8, "networking", 7, { minimumTier: 1, audienceGain: 8, category: "social" }),
  task("interview", "Record a local interview", 60, 8, "marketing", 6, { minimumTier: 1, audienceGain: 12 }),
  task("support", "Perform a support slot", 120, 18, "performance", 8, { minimumTier: 1, audienceGain: 20, moneyRewardCents: 2500 }),
  task("studio", "Rent a practice studio", 75, 10, "music-production", 12, { minimumTier: 1, moneyCostCents: 700 }),
  task("mic", "Buy a starter microphone", 30, 3, "music-production", 1, { moneyCostCents: 2500, gear: "microphone" }),
  task("interface", "Buy an audio interface", 30, 3, "music-production", 1, { minimumTier: 1, moneyCostCents: 4500, gear: "interface" }),
];

const gearFlag = (gear: NonNullable<WorkshopAction["gear"]>) => "music:gear:" + gear;
export function workshopBlocker(game: GameState, action: WorkshopAction): string | null {
  if (action.gear && game.flags[gearFlag(action.gear)] === true) return "Already owned";
  if (getMusicProgress(game).tier < (action.minimumTier ?? 0)) return "Reach Busker first";
  if (game.clock.remainingMinutes < action.durationMinutes) return "Not enough time";
  if (game.health.energy < action.energyCost) return "Rest first";
  if (game.moneyCents < action.moneyCostCents) return "Not enough cash";
  return null;
}
export function runWorkshopAction(game: GameState, id: string): GameState {
  const action = WORKSHOP_ACTIONS.find(item => item.id === id);
  if (!action) throw new Error("Unknown music workshop action.");
  const blocked = workshopBlocker(game, action);
  if (blocked) throw new Error(blocked);
  const next = performActivity(game, action).state;
  const life = getLife(next);
  const mentor = id === "workshop:mentor";
  const audienceGain = action.audienceGain
    ? action.audienceGain + Math.floor(Math.min(100, game.skills.marketing ?? 0) / 10)
    : 0;
  return {
    ...next,
    flags: action.gear ? { ...next.flags, [gearFlag(action.gear)]: true } : next.flags,
    life: {
      ...life,
      fans: life.fans + audienceGain,
      relationships: mentor ? { ...life.relationships, "Studio mentor": Math.min(100, (life.relationships["Studio mentor"] ?? 0) + 7) } : life.relationships,
      memories: mentor ? [...life.memories, mentorAdvice(game)] : life.memories,
    },
  };
}

export function musicReadiness(game: GameState) {
  const gear = Number(game.flags[gearFlag("microphone")] === true) * 40
    + Number(game.flags[gearFlag("interface")] === true) * 40;
  return computeReadiness(game, {
    skillId: "performance", gear,
    allies: getLife(game).relationships["Studio mentor"] ?? 0,
    preparation: getMusicProgress(game).learned * 30,
  });
}
export function mentorAdvice(game: GameState): string {
  const p = getMusicProgress(game);
  if (game.health.energy < 25) return "Mentor: Rest now. Consistency matters more than one extra rehearsal.";
  if (p.learned < 3) return "Mentor: Learn your three songs. A set list makes your first street performance easier.";
  if (p.tier === 0) return "Mentor: Take your rehearsed set outside and earn your first $50 in music.";
  if (!p.demos) return "Mentor: Write an original and record a demo. You need something listeners can remember.";
  if (!p.persona) return "Mentor: Choose a stage persona that sounds like you.";
  if (p.tier < 2) return "Mentor: Keep booking café gigs, meeting artists and collecting fans.";
  return "Mentor: You made Local Act. Protect your health while widening your audience.";
}

/** Improve an unreleased original through an explicit, repeatable-but-bounded session. */
export function polishSong(game: GameState, songId: string, method: "co-write" | "produce"): GameState {
  const life = getLife(game);
  const song = life.songs.find(item => item.id === songId);
  if (!song || song.status !== "draft" || song.quality >= 100) throw new Error("Choose an unreleased track that can improve.");
  if (method !== "co-write" && method !== "produce") throw new Error("Unknown song method.");
  const maximumSessions = 3;
  const action = task(method + ":" + song.id, method === "co-write" ? "Co-write " + song.title : "Produce " + song.title,
    75, 10, method === "co-write" ? "songwriting" : "music-production", 7,
    { moneyCostCents: method === "produce" && game.flags[gearFlag("microphone")] !== true ? 500 : 0 });
  if ((life.counts[action.id] ?? 0) >= maximumSessions) throw new Error("This song has reached the session limit.");
  const blocked = workshopBlocker(game, action);
  if (blocked) throw new Error(blocked);
  const gain = 7 + Math.floor(Math.min(100, game.skills[action.skillId!] ?? 0) / 12);
  const next = performActivity(game, action).state;
  return { ...next, life: { ...getLife(next), songs: life.songs.map(item => item.id === songId
    ? { ...item, quality: Math.min(100, item.quality + gain) } : item) } };
}
