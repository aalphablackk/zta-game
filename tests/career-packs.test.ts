import {describe,it,expect} from "vitest";
import {createInitialState} from "../src/engine/state";
import {selectPack,performPackAction,packProgress} from "../src/engine/careerPacks";
import {endDay} from "../src/engine/dayTransition";
describe("career expansion packs",()=>{
 const fresh=()=>createInitialState({displayName:"Player",avatarBase:"female",seed:5});
 it("requires preparation and trains an engineer with no false income",()=>{
  let g=selectPack(fresh(),"engineer");
  expect(()=>performPackAction(g,"engineer","perform")).toThrow("preparation");
  for(let i=0;i<4;i++)g=performPackAction(g,"engineer","prepare");
  g=performPackAction(g,"engineer","perform");
  expect(g.moneyCents).toBe(0);expect(g.clock.minuteOfDay).toBe(330);
 });
 it("preserves accumulated skill when pivoting, with a one-day cooldown",()=>{
  let g=selectPack(fresh(),"creator");
  g=performPackAction(g,"creator","prepare");
  expect(()=>selectPack(g,"athlete")).toThrow("tomorrow");
  g=endDay(g,{transitionId:"day1",sleepMinutes:480,sleepQuality:1});
  g=selectPack(g,"athlete");expect(packProgress(g,"creator").prepared).toBe(1);
  expect(g.skills["content-creation"]).toBe(5);
 });
 it("prevents an unfunded business transaction",()=>{
  let g=selectPack(fresh(),"entrepreneur");
  g=performPackAction(g,"entrepreneur","prepare");
  g=performPackAction(g,"entrepreneur","prepare");
  expect(()=>performPackAction(g,"entrepreneur","perform")).toThrow("Insufficient");
 });
});

describe("distinct archetype loops",()=>{
 const fresh=()=>createInitialState({displayName:"Player",avatarBase:"female",seed:5});
 const fund=()=>({...fresh(),moneyCents:10000});
 it("purchases stock, consumes units, debits paid staff wages, preserves inventory and tier",()=>{
  let g=selectPack(fund(),"entrepreneur");
  for(let i=0;i<2;i++)g=performPackAction(g,"entrepreneur","prepare");
  g=performPackAction(g,"entrepreneur","stock");
  expect(packProgress(g,"entrepreneur").stock).toBe(3);
  expect(g.moneyCents).toBe(8500);
  for(let i=0;i<3;i++)g=performPackAction(g,"entrepreneur","perform");
  expect(packProgress(g,"entrepreneur").tier).toBe(1);
  expect(packProgress(g,"entrepreneur").stock).toBe(0);
  g=performPackAction(g,"entrepreneur","hire");
  expect(packProgress(g,"entrepreneur").staff).toBe(1);
  expect(()=>performPackAction(g,"entrepreneur","perform")).toThrow("preparation");
 });
 it("records deterministically scored meet results and points rather than automatic promotion",()=>{
  let g=selectPack(fresh(),"athlete");
  for(let i=0;i<3;i++)g=performPackAction(g,"athlete","prepare");
  const result=performPackAction(g,"athlete","perform");
  expect(performPackAction(g,"athlete","perform")).toEqual(result);
  expect(packProgress(result,"athlete").rank).toBeGreaterThan(0);
  expect(packProgress(result,"athlete").lastResult).toContain("ranking points");
 });
 it("requires assessed study before qualification and pays only licensed work",()=>{
  let g=selectPack(fresh(),"engineer");
  expect(()=>performPackAction(g,"engineer","certify")).toThrow();
  for(let i=0;i<4;i++)g=performPackAction(g,"engineer","prepare");
  g=performPackAction(g,"engineer","perform");
  expect(g.moneyCents).toBe(0);
  g=performPackAction(g,"engineer","certify");
  expect(packProgress(g,"engineer").certificate).toBe(1);
  expect(packProgress(g,"engineer").tier).toBe(1);
  g=endDay(g,{transitionId:"d1",sleepMinutes:480,sleepQuality:1});
  for(let i=0;i<4;i++)g=performPackAction(g,"engineer","prepare");
  g=performPackAction(g,"engineer","perform");
  expect(g.moneyCents).toBeGreaterThan(0);
 });
 it("limits publication cadence, grows audience, and fulfills paid sponsorship deliveries",()=>{
  let g=selectPack(fresh(),"creator");
  for(let i=0;i<2;i++)g=performPackAction(g,"creator","prepare");
  g=performPackAction(g,"creator","perform");
  expect(packProgress(g,"creator").audience).toBeGreaterThan(0);
  expect(()=>performPackAction(g,"creator","perform")).toThrow("tomorrow");
  expect(()=>performPackAction(g,"creator","sponsor")).toThrow("300");
  g={...g,flags:{...g.flags,"pack:creator:audience":350}};
  g=performPackAction(g,"creator","sponsor");
  expect(packProgress(g,"creator").sponsorRemaining).toBe(3);
  for(let i=0;i<3;i++){
   g=endDay(g,{transitionId:"d"+i,sleepMinutes:480,sleepQuality:1});
   while(packProgress(g,"creator").prepared<packProgress(g,"creator").needed)g=performPackAction(g,"creator","prepare");
   g=performPackAction(g,"creator","perform");
  }
  expect(packProgress(g,"creator").sponsorRemaining).toBe(0);
  expect(packProgress(g,"creator").sponsorsCompleted).toBe(1);
  expect(g.moneyCents).toBeGreaterThanOrEqual(7500);
  expect(g.clock.minuteOfDay+g.clock.remainingMinutes).toBe(1440);
 });
});
