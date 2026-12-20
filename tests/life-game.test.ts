import { describe,it,expect } from "vitest";
import { createInitialState } from "../src/engine/state";
import { getLife, transfer } from "../src/engine/lifeState";
import { businessAction, pathMilestones, publishSong, resolveLifeEvent, writeSong } from "../src/engine/lifeActions";
import { performActivity } from "../src/engine/activity";
import { getZeroJobs } from "../src/engine/zeroJobs";
import { endDay } from "../src/engine/dayTransition";
import { loadGame,serializeGame } from "../src/engine/save";
import { LIFE_EVENTS } from "../src/content/life-events";
import catalogue from "../ZTAGAME-docs/docs/data/expanded-event-catalog.json";
const initial=()=>createInitialState({displayName:"Test",avatarBase:"female",seed:72});
const advance=(g:ReturnType<typeof initial>)=>endDay(g,{transitionId:"day-"+g.clock.day,sleepMinutes:Math.min(480,g.clock.remainingMinutes),sleepQuality:1});
describe("connected life game",()=>{
it("links each implemented scene to the canonical supplemental catalogue",()=>{
 for(const e of LIFE_EVENTS){const source=catalogue.events.find(s=>s.id===e.source);expect(source).toBeDefined();expect(source?.approaches.flatMap(a=>a.minigames)).toContain(e.minigame);}
});
it("runs every scene, with bounded time, choices, cooldown and safe/auto paths",()=>{
 for(const e of LIFE_EVENTS){const g=initial();const next=resolveLifeEvent(g,e.id,e.steps.map(s=>s.best));expect(next.clock.remainingMinutes).toBe(1440-e.duration);expect(next.skills[e.skill]).toBe(8);expect(getLife(next).lessons).toContain(e.lesson);expect(()=>resolveLifeEvent(next,e.id,"auto")).toThrow();expect(resolveLifeEvent(g,e.id,"safe").moneyCents).toBe(0);expect(resolveLifeEvent(g,e.id,"auto").clock.minuteOfDay).toBe(e.duration);}
 expect(()=>resolveLifeEvent(initial(),"missing","auto")).toThrow();
 expect(()=>resolveLifeEvent(initial(),"gym",[10,0,0])).toThrow();
 const two=resolveLifeEvent(resolveLifeEvent(initial(),"gym","auto"),"race","safe");
 expect(()=>resolveLifeEvent(two,"friend","auto")).toThrow();
 expect(resolveLifeEvent(advance(two),"gym","auto").clock.day).toBe(2);
});
it("records career and business progress and settles royalties exactly once",()=>{
 let g=performActivity(initial(),getZeroJobs()[0]).state;
 g=writeSong(g,"First track");g=publishSong(g,"song-1");g=businessAction(g,"stock");g=businessAction(g,"sell");
 expect(getLife(g).songs[0].status).toBe("released");
 expect(pathMilestones(g).filter(m=>m.done).length).toBeGreaterThanOrEqual(4);
 const next=advance(g);expect(next.moneyCents-g.moneyCents).toBe(getLife(g).songs[0].audience);
 expect(endDay(next,{transitionId:"day-1",sleepMinutes:480,sleepQuality:1})).toBe(next);
 expect(loadGame(serializeGame(next))).toEqual(next);
 expect(()=>publishSong(g,"song-1")).toThrow();
 expect(()=>businessAction(initial(),"sell")).toThrow();
 expect(()=>writeSong(g,"")).toThrow();
});
it("preserves cents beyond one million dollars and reconciles transfers",()=>{
 let g={...initial(),moneyCents:150_000_000};
 g=transfer(g,"save",120_000_000);g=transfer(g,"invest",20_000_000);g=transfer(g,"withdraw",5_000_000);g=transfer(g,"sell",1_000_000);
 const l=getLife(g);expect(g.moneyCents+l.savings+l.investment).toBe(150_000_000);
 expect(l.openingCents+l.ledger.reduce((n,e)=>n+e.wallet,0)).toBe(g.moneyCents);
 const next=advance(g);expect(advance(g)).toEqual(next);
 expect(getLife(next).investment).toBeGreaterThanOrEqual(l.investment*.98);
 expect(()=>transfer(g,"invest",999_000_000)).toThrow();
 expect(()=>transfer(g,"save",1.5)).toThrow();
});
it("supports old saves and rejects malformed life extensions",()=>{
 const g=initial();expect(loadGame(serializeGame(g))).toEqual(g);
 expect(()=>loadGame(JSON.stringify({...g,life:{savings:-1}}))).toThrow();
 const friend=resolveLifeEvent(g,"friend","auto");expect(getLife(friend).relationships.Maya).toBeGreaterThan(0);expect(getLife(advance(friend)).relationships.Maya).toBe(getLife(friend).relationships.Maya-1);
});
});
