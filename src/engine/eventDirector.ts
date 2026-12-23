import { SCENE_LIBRARY, MINI_GAME_FAMILIES, getScene } from "../content/scene-library";
import { randomInt } from "./rng";
import { getLife } from "./lifeState";
import type { GameState } from "./types";

export type SceneRecommendation={id:string;title:string;reason:string;duration:number;safeMinutes:number;maxReward:number};
const restorative=(id:string)=>id==="calm-reset" || id==="quiet-day" || id==="creator-break";
const expansionByInterest: Record<string, string[]> = {
  music:["open-mic","rap","stage-fright","studio-failure","co-write","soundcheck","audition"],
  business:["work","dinner-rush","supplier","inventory","budget","deadline"],
  explore:["exam","friend","date","commute","neighbourhood","networking","walking"]
};
const pressureScenes = new Set(["race","stage-fright","studio-failure","rent-talk","commute","deadline"]);
export function availableSceneLibrary(game:GameState){
  return SCENE_LIBRARY.filter(scene=>game.flags["gentle-scenes"]!==true || !pressureScenes.has(scene.id));
}
export function recommendScene(game:GameState):SceneRecommendation|null {
  const life=getLife(game);
  if (Object.values(life.eventDay).filter(day=>day===game.clock.day).length>=2) return null;
  const restNeeded = game.health.energy<25 || game.health.stress>=70 || game.health.fatigue>=70;
  const candidates=availableSceneLibrary(game).filter(scene=>{
    const previous=life.eventDay[scene.id];
    return (previous===undefined || game.clock.day-previous>=2) &&
      game.flags["event-deferred:"+scene.id]!==game.clock.day &&
      game.clock.remainingMinutes>=scene.duration &&
      (!restNeeded || restorative(scene.id));
  }).map(scene=>{
    const preferred=expansionByInterest[life.direction]?.includes(scene.id) ?? false;
    const distinct=MINI_GAME_FAMILIES[scene.minigame]!==game.flags["scene-last-family"];
    const weight=1+(preferred?3:0)+(distinct?2:0)+(restNeeded&&restorative(scene.id)?4:0);
    return {scene,weight,reason:restNeeded?"Your energy, stress or fatigue suggests a gentle reset.":preferred?"This supports your current direction.":distinct?"A different activity offers variety.":"An optional moment to explore."};
  });
  if(!candidates.length) return null;
  let roll=randomInt((game.seed+game.clock.day*7919+game.clock.minuteOfDay*31)>>>0,1,candidates.reduce((total,item)=>total+item.weight,0)).value;
  for(const item of candidates){
    roll-=item.weight;
    if(roll<=0)return {id:item.scene.id,title:item.scene.title,reason:item.reason,duration:item.scene.duration,
      safeMinutes:Math.min(20,item.scene.duration),maxReward:item.scene.reward};
  }
  return null;
}
export function deferScene(game:GameState,id:string):GameState {
  getScene(id);
  return {...game,flags:{...game.flags,["event-deferred:"+id]:game.clock.day}};
}
export function setGentleMode(game:GameState,enabled:boolean):GameState {
  return {...game,flags:{...game.flags,"gentle-scenes":enabled}};
}
export function coachAdvice(game:GameState){
  const life=getLife(game);
  const lesson=typeof game.flags.lastLesson==="string"?game.flags.lastLesson:life.lessons.at(-1);
  if(game.health.energy<25||game.health.fatigue>=70)return {message:"Take a rest before another demanding activity.",lesson,reflection:"What kind of rest would help today?"};
  if(game.flags["scene-last-tier"]==="setback")return {message:"A setback is a chance to practice one small step, not a verdict.",lesson,reflection:"What did this teach you?"};
  if(game.flags["scene-last-tier"]==="flawless")return {message:"Notice what worked and how you can repeat it.",lesson,reflection:"What helped you succeed?"};
  return {message:"Choose a manageable next step that fits the time you have.",lesson,reflection:"What would make today meaningful?"};
}
export function recordReflection(game:GameState,note:string):GameState {
  const text=note.trim();
  if(!text||text.length>240) throw new Error("Write a reflection of 1–240 characters.");
  return {...game,flags:{...game.flags,"coach-reflection":text,"coach-reflection-day":game.clock.day}};
}
