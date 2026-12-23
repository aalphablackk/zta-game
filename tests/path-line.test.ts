import {describe,it,expect} from "vitest";
import {createInitialState} from "../src/engine/state";
import {LIFE_PATH} from "../src/content/paths/life";
import {completeNode,nodeProgress,setPathMode,validatePath,setPersonalGoal,finishPersonalGoal} from "../src/engine/pathLine";
import {performActivity} from "../src/engine/activity";
import {getZeroJobs} from "../src/engine/zeroJobs";
import {loadGame,serializeGame} from "../src/engine/save";
describe("Path Line",()=>{
 const start=()=>createInitialState({displayName:"Player",avatarBase:"female",seed:5});
 it("validates reachable ten-node map and rejects locked gate",()=>{
  validatePath(LIFE_PATH);expect(LIFE_PATH).toHaveLength(10);
  expect(()=>completeNode(start(),LIFE_PATH[3])).toThrow("preceding");
 });
 it("credits real prior activities and OR gate, locks alternate fork",()=>{
  let g=start();
  g=performActivity(g,getZeroJobs()[0]).state;
  g=performActivity(g,getZeroJobs()[1]).state;
  for(const n of LIFE_PATH.slice(0,5))g=completeNode(g,n);
  expect(nodeProgress(g,LIFE_PATH[5]).status).toBe("locked");
  expect(loadGame(serializeGame(g))).toEqual(g);
  expect(g.clock.minuteOfDay).toBe(300);
 });
 it("preserves time and allows stretching without fake proof",()=>{
  const g=completeNode(start(),LIFE_PATH[0],true);
  expect(g.clock.remainingMinutes).toBe(1410);
  expect(nodeProgress(g,LIFE_PATH[0]).status).toBe("available");
  expect(g.stats.insightXp).toBe(2);
 });
 it("keeps user goal and mode without advancing clock",()=>{
  const g=finishPersonalGoal(setPersonalGoal(setPathMode(start(),"challenge"),"Learn guitar"));
  expect(g.flags.pathPersonalGoalDone).toBe(true);expect(g.clock.day).toBe(1);
 });
});
