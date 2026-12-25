import { getScene, MINI_GAME_FAMILIES } from "../content/scene-library";
import { performActivity } from "./activity";
import { applyOutcome } from "./confidence";
import { getLife } from "./lifeState";
import { computeReadiness } from "./readiness";
import { sceneControl, scoreControl, type ControlMove } from "./sceneControls";
import { randomInt } from "./rng";
import type { GameState, OutcomeTier } from "./types";

export type SceneRound = {
  prompt: string;
  choices: readonly string[];
  best: number;
  target: number;
};
export type SceneMove = { choice: number } | { timing: number } | ControlMove;
export type SceneMode = "safe" | "auto" | "practice" | { moves: readonly SceneMove[]; assisted: boolean };
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const numberFlag = (game: GameState, key: string) => Number(game.flags[key] ?? 0);

export function sceneReadiness(game: GameState, id: string) {
  const scene = getScene(id);
  const life = getLife(game);
  const prepared = numberFlag(game, "scene-prepared:" + id) === game.clock.day;
  return computeReadiness(game, {skillId: scene.skill, preparation: prepared ? 100 : 0,
    allies: scene.person ? life.relationships[scene.person] ?? 0 : 0});
}

export function sceneChallenge(game: GameState, id: string, assisted = true) {
  const scene = getScene(id);
  const readiness = sceneReadiness(game, id);
  const mercy = numberFlag(game, "scene-setbacks") >= 2;
  const value = clamp(readiness.score + (mercy ? 0.15 : 0));
  const rounds: SceneRound[] = scene.steps.map((step, index) => ({
    ...step,
    target: randomInt((game.seed + game.clock.day * 7919 + id.length * 173 + index * 9091) >>> 0, 20, 80).value,
  }));
  return {id, rounds, family: MINI_GAME_FAMILIES[scene.minigame], readiness, mercy,
    tolerance: Math.round(7 + value * 15 + (assisted ? 6 : 0)),
    durationSeconds: 45};
}

/** Report the same scored input used by the actual outcome calculation. */
export function scoreSceneRound(game: GameState, id: string, move: SceneMove, assisted: boolean, index: number) {
  const challenge = sceneChallenge(game, id, assisted);
  const round = challenge.rounds[index];
  if (!round) throw new Error("Invalid round.");
  const control = sceneControl(id);
  let score: number;
  let kind: string;
  if ("value" in move || "ordering" in move || "allocation" in move) {
    if (!control) throw new Error("Scene does not use this control.");
    score = scoreControl(control, move, assisted);
    kind = "ordering" in move ? "Sequence accuracy" : "allocation" in move ? "Resource balance" : "Precision";
  } else if ("timing" in move) {
    if (challenge.family !== "timing" || assisted || !Number.isFinite(move.timing) || move.timing < 0 || move.timing > 100)
      throw new Error("Invalid timing response.");
    score = Math.abs(move.timing - round.target) <= challenge.tolerance ? 1 : 0;
    kind = "Timing accuracy";
  } else {
    if (!Number.isInteger(move.choice) || move.choice < 0 || move.choice >= round.choices.length)
      throw new Error("Invalid challenge response.");
    if (challenge.family === "timing" && !assisted) throw new Error("Use the timing control for this round.");
    score = move.choice === round.best ? 1 : 0;
    kind = "Decision quality";
  }
  return { score, label: kind + (score >= .8 ? " · strong" : score >= .4 ? " · getting there" : " · try another approach next time") };
}

export function scoreScene(game: GameState, id: string, moves: readonly SceneMove[], assisted: boolean) {
  const challenge = sceneChallenge(game, id, assisted);
  if (moves.length !== challenge.rounds.length) throw new Error("Complete every challenge round.");
  const score = moves.reduce((sum, move, index) => sum + scoreSceneRound(game, id, move, assisted, index).score, 0);
  return challenge.family === "restore" ? 1 : score / moves.length;
}

export function sceneTier(performance: number, readiness: number): OutcomeTier {
  const score = clamp(performance + (readiness - 0.5) * 0.2);
  return score >= .85 ? "flawless" : score >= .6 ? "success" : score >= .35 ? "scraped" : "setback";
}

export function prepareScene(game: GameState, id: string) {
  const scene = getScene(id);
  const key = "scene-prepared:" + id;
  if (numberFlag(game, key) === game.clock.day) throw new Error("Already prepared today.");
  const next = performActivity(game, {id: "prepare-scene:" + id, title: "Prepare for " + scene.title,
    durationMinutes: 30, energyCost: 2, fatigueGain: 0, moneyCostCents: 0, moneyRewardCents: 0,
    skillId: scene.skill, skillXp: 1, category: "learning"}).state;
  return {...next, flags: {...next.flags, [key]: game.clock.day}};
}

export function completeScene(game: GameState, id: string, mode: SceneMode): GameState {
  const scene = getScene(id);
  const life = getLife(game);
  if (mode === "practice") {
    const key = "scene-practice:" + id;
    if (numberFlag(game,key) === game.clock.day) throw new Error("Already practiced today.");
    const next = performActivity(game,{id: "practice-scene:" + id,title:"Practice: " + scene.title,
      durationMinutes:20,energyCost:2,fatigueGain:0,moneyCostCents:0,moneyRewardCents:0,
      skillId:scene.skill,skillXp:2,category:"learning"}).state;
    return {...next,flags:{...next.flags,[key]:game.clock.day}};
  }
  if (life.eventDay[id] === game.clock.day) throw new Error("Return tomorrow for this scene.");
  if (Object.values(life.eventDay).filter(day => day === game.clock.day).length >= 2)
    throw new Error("Two scenes completed today.");
  const challenge = sceneChallenge(game,id);
  const readiness = clamp(challenge.readiness.score + (challenge.mercy ? .15 : 0));
  const performance = mode === "safe" ? .35 : mode === "auto" ? Math.min(.72, .45 + readiness * .3) :
    scoreScene(game,id,mode.moves,mode.assisted);
  const restored = challenge.family === "restore";
  const tier = restored ? "success" : mode === "safe" ? "scraped" : sceneTier(performance, readiness);
  const safe = mode === "safe";
  const reward = safe || tier === "setback" ? 0 : Math.round(scene.reward * (.5 + .5 * performance));
  let next = performActivity(game, {id:"scene:" + id,title:scene.title + (safe ? " · safe option" : ""),
    durationMinutes: safe ? Math.min(20,scene.duration) : scene.duration,
    energyCost: safe ? 2 : scene.energy, fatigueGain:safe ? 0 : Math.floor(scene.energy / 2),
    moneyCostCents:0,moneyRewardCents:reward,skillId:scene.skill,skillXp:safe ? 1 : 2 + Math.round(6 * performance),
    category:restored ? "rest" : scene.person ? "social" : id === "work" || id === "dinner-rush" ? "work" : "creative"}).state;
  next = applyOutcome(next,tier,scene.lesson);
  const currentLife = getLife(next);
  const name = tier === "flawless" ? "Flawless" : tier === "success" ? "Success" : tier === "scraped" ? "Learning experience" : "Setback";
  const againstOdds = mode !== "safe" && mode !== "auto" && readiness < .4 && performance >= .8;
  const bestKey = "scene-best:" + id;
  const gain = scene.person ? Math.round(2 + performance * 6) : 0;
  return {...next,
    health: restored ? {...next.health,energy:Math.min(100,next.health.energy+6),stress:Math.max(0,next.health.stress-5)} : next.health,
    stats: {...next.stats,confidence:Math.min(100,next.stats.confidence+(againstOdds ? 2 : 0)),reputation:next.stats.reputation+(safe ? 0 : Math.round(performance*2))},
    flags: {...next.flags,[bestKey]: Math.max(numberFlag(game,bestKey), Math.round(performance*100)),
      "scene-setbacks": tier === "setback" ? numberFlag(game,"scene-setbacks")+1 : 0, "scene-last-family":challenge.family,
      "scene-last-tier":tier,"scene-last-performance":Math.round(performance*100),
      "scene-last-readiness":Math.round(readiness*100),["scene-result:"+id]:Math.round(performance*100)+"% performance · "+(safe ? Math.min(20,scene.duration) : scene.duration)+"m · $"+(reward/100).toFixed(2)+" earned · +"+(safe ? 1 : 2 + Math.round(6 * performance))+" XP",["scene-highlight:"+id]:againstOdds || game.flags["scene-highlight:"+id] === true},
    life: {...currentLife,eventDay:{...currentLife.eventDay,[id]:game.clock.day},fans:currentLife.fans+(safe ? 0 : Math.round(scene.fans*performance)),
      relationships:scene.person ? {...currentLife.relationships,[scene.person]:Math.min(100,(currentLife.relationships[scene.person]??0)+gain)} : currentLife.relationships,
      memories:[...currentLife.memories,scene.title + ": " + (safe ? "Chose a safe option" : name) + (againstOdds ? " · against the odds" : "")],
      lessons:[...new Set([...currentLife.lessons,scene.lesson])]}};
}
