"use client";
import type {GameState} from "../engine/types";
import {getLife} from "../engine/lifeState";
import {CAREER_PACKS,packProgress,packActionInfo,performPackAction,selectPack,LIFE_LANES,performLifeLane,type CareerAction} from "../engine/careerPacks";
export function CareerExpansion({game,commit}:{game:GameState;commit:(fn:(g:GameState)=>GameState,note:string)=>void}){
 return <section className="zg-panel zg-section">
 <header className="zg-panel-head"><h2>Explore career paths</h2><span>Optional</span></header>
 <p>Choose another direction while retaining prior skills and achievements. Return to it on a later day.</p>
 {CAREER_PACKS.map(({id,title})=>{
   const p=packProgress(game,id);
   const actions:CareerAction[]=["prepare","perform",...(id==="entrepreneur"?["stock","hire","expand"] as const:id==="engineer"?["certify"] as const:id==="creator"?["sponsor"] as const:[])];
   return <div key={id}>
    <div className="zg-release"><div><strong>{title}</strong><small>{p.pack.tiers[p.tier]} · {p.prepared}/{p.needed} preparation · {p.completed} challenges</small></div>
      {!p.active&&<button className="zg-secondary" onClick={()=>commit(g=>selectPack(g,id),"Career selected; prior progress preserved.")}>Explore</button>}
    </div>
    {p.active&&<>
      <p>{id==="entrepreneur"?p.stock+" inventory lots · "+p.staff+" assistants · "+p.locations+" location(s)":id==="athlete"?p.rank+" ranking points · "+p.wins+" gold finishes":id==="engineer"?"Certificate level "+p.certificate+"/3 · Latest quality "+p.quality+"/100":p.audience+" followers · "+p.sponsorRemaining+" sponsored episodes remaining · "+p.sponsorsCompleted+" completed deals"}</p>
      <p className="zg-note">{p.lastResult}</p>
      {actions.map(kind=>{
        const info=packActionInfo(game,id,kind);
        return <div className="zg-release" key={kind}><div><strong>{info.title}</strong><small>{info.minutes} min · {info.energy}% energy{info.cost?" · $"+(info.cost/100).toFixed(2):""}</small></div>
          <button className="zg-secondary" disabled={!!info.blocked} onClick={()=>commit(g=>performPackAction(g,id,kind),info.title+" completed.")}>{info.blocked??"Start"}</button>
        </div>;
      })}
    </>}
   </div>
 })}
 <details><summary>Life lanes: learning, hobbies, community and wellness</summary>
 {LIFE_LANES.map(lane=><div className="zg-release" key={lane.id}><div><strong>{lane.title}</strong><small>{lane.minutes} min · {getLife(game).counts["lane:"+lane.id]??0} sessions</small></div>
  <button className="zg-secondary" disabled={game.clock.remainingMinutes<lane.minutes||game.health.energy<lane.energy} onClick={()=>commit(g=>performLifeLane(g,lane.id),lane.title+" completed.")}>Start</button>
 </div>)}
 </details>
 </section>;
}
