import {describe,it,expect} from "vitest";
import {createInitialState} from "../src/engine/state";
import {interactWithHome} from "../src/engine/home";
import {getZeroJobs} from "../src/engine/zeroJobs";
import {performActivity} from "../src/engine/activity";
import {endDay} from "../src/engine/dayTransition";
import {loadGame,serializeGame} from "../src/engine/save";
describe("playable home/day/career flow",()=>{
 it("preserves progress across home, work, day transition and backup",()=>{
 const initial=createInitialState({displayName:"Player",avatarBase:"female",seed:7});
 const studied=interactWithHome(initial,"desk-01","study");
 const job=getZeroJobs()[0];
 const worked=performActivity(studied,job).state;
 expect(worked.moneyCents).toBe(job.moneyRewardCents);
 expect(worked.clock.remainingMinutes).toBe(1440-45-job.durationMinutes);
 expect(worked.completedActivities).toHaveLength(2);
 const tomorrow=endDay(worked,{transitionId:"day-1",sleepMinutes:480,sleepQuality:1});
 expect(tomorrow.clock.day).toBe(2);expect(tomorrow.clock.remainingMinutes).toBe(1440);
 expect(tomorrow.skills["general-learning"]).toBe(5);
 expect(tomorrow.completedActivities).toHaveLength(0);
 expect(loadGame(serializeGame(tomorrow))).toEqual(tomorrow);
 expect(initial.clock.day).toBe(1);
 });
});
