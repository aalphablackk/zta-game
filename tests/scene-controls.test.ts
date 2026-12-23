import {describe,it,expect} from "vitest";
import {sceneControl,scoreControl} from "../src/engine/sceneControls";
import {completeScene,scoreScene} from "../src/engine/scenePlay";
import {createInitialState} from "../src/engine/state";
import {getLife} from "../src/engine/lifeState";

const game=()=>createInitialState({displayName:"Tester",avatarBase:"female",seed:32});
describe("interactive mini-game family controls",()=>{
 it("reorders memory, trace, route and packing with valid unique indices",()=>{
  for(const id of ["pattern-memory","steady-trace","route-plan","stack-plan"]){
   const control=sceneControl(id);
   if(control?.kind!=="order")throw Error("No order control");
   expect(scoreControl(control,{ordering:control.target},true)).toBe(1);
   expect(scoreControl(control,{ordering:[...control.target].reverse()},false)).toBeLessThan(1);
   expect(()=>scoreControl(control,{ordering:[0,0,0]},true)).toThrow();
   expect(getLife(completeScene(game(),id,{moves:[{ordering:control.target}],assisted:true})).eventDay[id]).toBe(1);
  }
 });
 it("validates allocations and resolves balancing, mixing and management",()=>{
  for(const id of ["allocate-budget","mix-lab","plate-spin"]){
   const control=sceneControl(id);
   if(control?.kind!=="allocation")throw Error("No allocation control");
   expect(scoreScene(game(),id,[{allocation:control.target}],false)).toBe(1);
   expect(()=>scoreScene(game(),id,[{allocation:[100,100,100]}],false)).toThrow();
   expect(()=>scoreScene(game(),id,[{allocation:[-1,1,100]}],false)).toThrow();
   expect(completeScene(game(),id,{moves:[{allocation:control.target}],assisted:true}).clock.minuteOfDay).toBe(30);
  }
 });
 it("makes offers and pacing constrained numeric controls",()=>{
  for(const [id,value] of [["haggle",60],["pace-plan",50]] as const){
    const control=sceneControl(id);
    if(control?.kind!=="value")throw Error("No numeric control");
    expect(scoreScene(game(),id,[{value}],true)).toBe(1);
    expect(scoreScene(game(),id,[{value:0}],false)).toBe(0);
    expect(()=>scoreScene(game(),id,[{value:101}],false)).toThrow();
    expect(()=>scoreScene(game(),id,[{ordering:[0,1,2]}],true)).toThrow();
  }
 });
});
