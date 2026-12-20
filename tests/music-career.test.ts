import { describe,it,expect } from "vitest";
import { createInitialState } from "../src/engine/state";
import { getMusicProgress,musicAction,REPERTOIRE } from "../src/engine/musicCareer";
import { writeSong } from "../src/engine/lifeActions";
import { endDay } from "../src/engine/dayTransition";
import { getLife } from "../src/engine/lifeState";
describe("musician career gates",()=>{
 it("requires real repertoire, musical earnings, gigs, demo, audience and persona",()=>{
  let g=createInitialState({displayName:"Alpha",avatarBase:"male",seed:1});
  expect(getMusicProgress(g).tier).toBe(0);
  expect(()=>musicAction(g,{kind:"busk"})).toThrow();
  expect(()=>musicAction(g,{kind:"gig"})).toThrow();
  for(const song of REPERTOIRE)g=musicAction(g,{kind:"rehearse",song});
  for(let i=0;i<7&&getMusicProgress(g).tier===0;i++)g=musicAction(g,{kind:"busk"});
  expect(getMusicProgress(g).tier).toBe(1);
  g=endDay(g,{transitionId:"one",sleepMinutes:Math.min(480,g.clock.remainingMinutes),sleepQuality:1});
  g=writeSong(g,"Original");
  g=musicAction(g,{kind:"demo",songId:"song-1"});
  expect(()=>musicAction(g,{kind:"demo",songId:"song-1"})).toThrow();
  g=musicAction(g,{kind:"persona",persona:"Afro-fusion"});
  for(let i=0;i<12&&getMusicProgress(g).tier<2;i++){
   if(g.clock.remainingMinutes<150||g.health.energy<30)g=endDay(g,{transitionId:"day-"+g.clock.day,sleepMinutes:Math.min(480,g.clock.remainingMinutes),sleepQuality:1});
   g=musicAction(g,{kind:"gig"});
  }
  expect(getMusicProgress(g).tier).toBe(2);
  expect(getLife(g).fans).toBeGreaterThanOrEqual(100);
  expect(getMusicProgress(g).gigs).toBeGreaterThanOrEqual(5);
  expect(getMusicProgress(g).demos).toBe(1);
 });
});
