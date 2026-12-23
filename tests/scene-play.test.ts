import { describe, expect, it } from "vitest";
import { SCENE_LIBRARY, MINI_GAME_FAMILIES } from "../src/content/scene-library";
import { completeScene, prepareScene, sceneChallenge, scoreScene, sceneTier } from "../src/engine/scenePlay";
import { createInitialState } from "../src/engine/state";
import { getLife } from "../src/engine/lifeState";
import { endDay } from "../src/engine/dayTransition";
import { serializeGame, loadGame } from "../src/engine/save";
import catalogue from "../ZTAGAME-docs/docs/data/expanded-event-catalog.json";

const fresh=()=>createInitialState({displayName:"Test",avatarBase:"female",seed:42});
const bestMoves=(id:string)=>sceneChallenge(fresh(),id).rounds.map(round=>({choice:round.best}));

describe("phase 8 scene family integration",()=>{
  it("registers all 26 design IDs in seven families and maps 54 playable scenes to authored catalogue sources",()=>{
    expect(Object.keys(MINI_GAME_FAMILIES)).toHaveLength(26);
    expect(new Set(Object.values(MINI_GAME_FAMILIES)).size).toBe(7);
    expect(SCENE_LIBRARY).toHaveLength(54);
    expect(new Set(SCENE_LIBRARY.map(s=>s.id)).size).toBe(54);
    expect(new Set(SCENE_LIBRARY.map(s=>s.minigame))).toEqual(new Set(Object.keys(MINI_GAME_FAMILIES)));
    for(const scene of SCENE_LIBRARY){
      expect(catalogue.events.find(e=>e.id===scene.source)?.approaches.flatMap(a=>a.minigames)).toContain(scene.minigame);
      expect(sceneChallenge(fresh(),scene.id).family).toBeDefined();
    }
  });
  it("completes every scene through the shared engine, saves progress and preserves the day ledger",()=>{
    for(const scene of SCENE_LIBRARY){
      const next=completeScene(fresh(),scene.id,{moves:bestMoves(scene.id),assisted:true});
      expect(next.clock.remainingMinutes).toBe(1440-scene.duration);
      expect(next.clock.day).toBe(1);
      expect(getLife(next).lessons).toContain(scene.lesson);
      expect(getLife(next).eventDay[scene.id]).toBe(1);
      expect(loadGame(serializeGame(next))).toEqual(next);
      expect(()=>completeScene(next,scene.id,"auto")).toThrow();
      expect(completeScene(fresh(),scene.id,"safe").moneyCents).toBe(0);
      expect(completeScene(fresh(),scene.id,"auto").clock.minuteOfDay).toBe(scene.duration);
    }
  });
  it("validates input, ensures deterministic timing targets, and gives preparation genuine advantages",()=>{
    const start=fresh();
    const base=sceneChallenge(start,"open-mic",false);
    expect(base).toEqual(sceneChallenge(start,"open-mic",false));
    expect(scoreScene(start,"open-mic",base.rounds.map(r=>({timing:r.target})),false)).toBe(1);
    expect(()=>scoreScene(start,"open-mic",[{timing:-1}],false)).toThrow();
    expect(()=>scoreScene(start,"gym",[{timing:10},{timing:10},{timing:10}],false)).toThrow();
    expect(()=>scoreScene(start,"open-mic",bestMoves("open-mic"),false)).toThrow();
    const ready=prepareScene(start,"open-mic");
    expect(sceneChallenge(ready,"open-mic",false).tolerance).toBeGreaterThan(base.tolerance);
    expect(ready.clock.remainingMinutes).toBe(1410);
    expect(()=>prepareScene(ready,"open-mic")).toThrow();
    expect(sceneTier(.55,.8)).toBe("success");
    expect(sceneTier(.55,.2)).toBe("scraped");
  });
  it("enforces two scenes per day, no duplicate practice and capped safe recovery",()=>{
    const first=completeScene(fresh(),"exam","safe");
    const second=completeScene(first,"gym","safe");
    expect(()=>completeScene(second,"race","safe")).toThrow();
    const tomorrow=endDay(second,{transitionId:"day1",sleepMinutes:480,sleepQuality:1});
    expect(completeScene(tomorrow,"race","auto").clock.day).toBe(2);
    const practice=completeScene(fresh(),"exam","practice");
    expect(practice.clock.remainingMinutes).toBe(1420);
    expect(practice.moneyCents).toBe(0);
    expect(()=>completeScene(practice,"exam","practice")).toThrow();
    const tired={...fresh(),health:{...fresh().health,stress:80,energy:1}};
    expect(completeScene(tired,"calm-reset","auto").health.stress).toBeLessThan(80);
  });
  it("supports skill over readiness and a mercy buff without hiding failure",()=>{
    const low={...fresh(), health:{...fresh().health,energy:0,physical:1},stats:{...fresh().stats,confidence:0}};
    const bad=sceneChallenge(low,"open-mic",false);
    const next=completeScene(low,"open-mic",{moves:bad.rounds.map(r=>({timing:r.target})),assisted:false});
    expect(next.flags["scene-highlight:open-mic"]).toBe(true);
    const mercy={...low,flags:{...low.flags,"scene-setbacks":2}};
    expect(sceneChallenge(mercy,"open-mic",false).tolerance).toBeGreaterThan(bad.tolerance);
  });
});
