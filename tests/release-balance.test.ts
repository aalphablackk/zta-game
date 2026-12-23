import {describe,it,expect} from "vitest";
import {createInitialState} from "../src/engine/state";
import {getLife,transfer} from "../src/engine/lifeState";
import {endDay} from "../src/engine/dayTransition";
import {getZeroJobs} from "../src/engine/zeroJobs";
import {performActivity} from "../src/engine/activity";
import {loadGame,serializeGame} from "../src/engine/save";

describe("release balance and long-run ledger",()=>{
 it("reconciles a $1M+ wallet and deterministic fund settlement",()=>{
   const opening=100_010_000;
   let game={...createInitialState({displayName:"Player",avatarBase:"female",seed:71}),moneyCents:opening};
   game=transfer(game,"save",500_000);
   game=transfer(game,"invest",100_000);
   const tomorrow=endDay(game,{transitionId:"first",sleepMinutes:480,sleepQuality:1});
   const repeat=endDay(game,{transitionId:"first",sleepMinutes:480,sleepQuality:1});
   expect(tomorrow).toEqual(repeat);
   const life=getLife(tomorrow);
   expect(tomorrow.moneyCents).toBe(opening+life.ledger.reduce((n,e)=>n+e.wallet,0));
   expect(life.investment).toBe(life.ledger.reduce((n,e)=>n+e.investment,0));
   expect(Number.isSafeInteger(tomorrow.moneyCents)).toBe(true);
   expect(loadGame(serializeGame(tomorrow))).toEqual(tomorrow);
 });
 it("keeps a zero-income recovery path and daily limit across 30 days",()=>{
   let g=createInitialState({displayName:"Zero",avatarBase:"male",seed:73});
   for(let day=1;day<=30;day++){
     g=performActivity(g,getZeroJobs()[day%3]).state;
     expect(g.clock.minuteOfDay+g.clock.remainingMinutes).toBe(1440);
     g=endDay(g,{transitionId:"balance-"+day,sleepMinutes:480,sleepQuality:1});
     expect(g.clock.day).toBe(day+1);
     expect(g.clock.remainingMinutes).toBe(1440);
     expect(g.health.energy).toBeGreaterThanOrEqual(0);
   }
   expect(g.moneyCents).toBeGreaterThan(0);
   expect(loadGame(serializeGame(g))).toEqual(g);
 });
});
