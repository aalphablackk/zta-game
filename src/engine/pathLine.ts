import type { GameState } from "./types";
import { getLife } from "./lifeState";
import { performActivity } from "./activity";
import { computeReadiness } from "./readiness";
export type PathMode = "guided" | "free" | "challenge";
export type Requirement = { label: string; value: (game: GameState) => number; goal: number };
export type PathNode = {
  id: string; title: string; kind: "milestone" | "gate" | "fork" | "side" | "rest";
  previous: string[]; requirements: Requirement[][]; story: string; mentor: string;
  optional?: boolean; fork?: string; skill?: string;
};
export const pathMode = (game: GameState): PathMode => {
  const mode = game.flags.pathMode;
  return mode === "guided" || mode === "challenge" ? mode : "free";
};
export function setPathMode(game: GameState, mode: PathMode): GameState {
  if (!["guided", "free", "challenge"].includes(mode)) throw new Error("Invalid path mode.");
  return {...game, flags:{...game.flags,pathMode:mode}};
}
export const isComplete = (game: GameState, id: string) => game.flags["path:done:"+id] === true;
export function nodeProgress(game: GameState, node: PathNode) {
  const requirements = node.requirements.map(group => group.map(r => ({label:r.label, current:r.value(game), goal:r.goal})));
  const fulfilled = requirements.every(g => g.some(r => r.current >= r.goal));
  const reachable = node.previous.every(id => isComplete(game,id));
  const forkChoice = node.fork && game.flags.pathFork;
  const lockedFork = !!forkChoice && forkChoice !== node.fork;
  return {
    requirements, fulfilled, reachable: reachable && !lockedFork,
    status: isComplete(game,node.id) ? "completed" : reachable && !lockedFork ? "available" : "locked",
    readiness: Math.round(computeReadiness(game,{skillId:node.skill}).score*100)
  } as const;
}
export function completeNode(game: GameState, node: PathNode, stretch = false): GameState {
  const progress=nodeProgress(game,node);
  if(progress.status==="completed")return game;
  if(!progress.reachable)throw new Error("Complete the preceding milestone first.");
  // Evidence is retroactive; unprepared attempts spend time, yield learning, and never falsely certify a gate.
  if(!progress.fulfilled){
    if(!stretch || node.kind==="gate" || node.kind==="fork")throw new Error("Complete one option in each requirement group.");
    const key="path:attempt:"+node.id;
    if(game.flags[key]===game.clock.day)throw new Error("Reflect and try again tomorrow.");
    const next=performActivity(game,{id:key,title:"Stretch practice: "+node.title,durationMinutes:30,energyCost:4,fatigueGain:2,moneyCostCents:0,moneyRewardCents:0,skillId:node.skill??"general-learning",skillXp:4,category:"learning"}).state;
    return {...next,flags:{...next.flags,[key]:game.clock.day},stats:{...next.stats,insightXp:next.stats.insightXp+2}};
  }
  return {...game,flags:{...game.flags,["path:done:"+node.id]:true,["path:day:"+node.id]:game.clock.day,...(node.fork?{pathFork:node.fork}:{})}};
}
export function validatePath(nodes: readonly PathNode[]) {
  const visited=new Set<string>();
  for(const node of nodes){
    if(visited.has(node.id)||node.previous.some(id=>!visited.has(id))||node.requirements.some(g=>g.length===0||g.some(r=>r.goal<=0)))throw new Error("Invalid or unreachable node: "+node.id);
    visited.add(node.id);
  }
}
export function setPersonalGoal(game: GameState, label: string): GameState {
  const title=label.trim();
  if(!title||title.length>80)throw new Error("Enter a goal of 1–80 characters.");
  return {...game,flags:{...game.flags,pathPersonalGoal:title,pathPersonalGoalDone:false}};
}
export function finishPersonalGoal(game: GameState):GameState {
  if(typeof game.flags.pathPersonalGoal!=="string")throw new Error("Set a personal goal first.");
  return {...game,flags:{...game.flags,pathPersonalGoalDone:true}};
}
export const pathCount=(game:GameState,id:string)=>getLife(game).counts[id]??0;
