"use client";
import {useState} from "react";
import type {GameState} from "../engine/types";
import {LIFE_PATH} from "../content/paths/life";
import {completeNode,finishPersonalGoal,isComplete,nodeProgress,pathMode,setPathMode,setPersonalGoal,type PathMode} from "../engine/pathLine";
import "./path-line.css";

type Props = {game:GameState;commit:(fn:(g:GameState)=>GameState,note:string)=>void};
export function PathLine({game,commit}:Props) {
  const [selected,setSelected]=useState(LIFE_PATH[0].id);
  const [goal,setGoal]=useState("");
  const mode=pathMode(game);
  const node=LIFE_PATH.find(n=>n.id===selected)??LIFE_PATH[0];
  const status=nodeProgress(game,node);
  const completed=LIFE_PATH.filter(n=>isComplete(game,n.id));
  return <section className="zg-panel zg-section zta-path">
    <header className="zg-panel-head"><h2>Your Path Line</h2><span>{completed.length} proofs</span></header>
    <label>Path mode <select value={mode} onChange={e=>commit(g=>setPathMode(g,e.target.value as PathMode),"Path mode saved.")}><option value="guided">Guided</option><option value="free">Free roam</option><option value="challenge">Challenge</option></select></label>
    <ol className="zta-path-road" aria-label="Life milestones">{LIFE_PATH.map((n,i)=>{
      const p=nodeProgress(game,n);const fog=p.status==="locked"&&mode!=="free"&&i>completed.length+2;
      return <li key={n.id}><button className="zg-secondary" aria-pressed={selected===n.id} disabled={fog} onClick={()=>setSelected(n.id)}><span>{p.status==="completed"?"✓":p.status==="available"?"●":"○"}</span> {fog?"???":n.title}</button></li>;
    })}</ol>
    <div className="zta-path-detail" aria-live="polite"><h3>{node.title}</h3><p>{node.story} {node.mentor}</p><label>Challenge readiness <progress max={100} value={status.readiness}/> {status.readiness}%</label>
      {status.requirements.map((group,i)=><p key={i}>{group.map(r=>r.label+" "+Math.min(r.current,r.goal)+"/"+r.goal).join(" OR ")}</p>)}
      <button className="zg-primary zg-wide" disabled={status.status!=="available"||!status.fulfilled} onClick={()=>commit(g=>completeNode(g,node),"Milestone recorded in your Proof Wall.")}>Record milestone</button>
      {status.status==="available"&&!status.fulfilled&&node.kind!=="gate"&&node.kind!=="fork"&&<button className="zg-secondary zg-wide" disabled={game.clock.remainingMinutes<30} onClick={()=>commit(g=>completeNode(g,node,true),"Stretch practice completed. Try the requirement again.")}>Stretch practice · 30 min</button>}
    </div>
    <h3>Proof Wall</h3><p>{completed.length?completed.map(n=>n.title+" (day "+game.flags["path:day:"+n.id]+")").join(" · "):"Your first proof awaits."}</p>
    <p>Then: day 1 · $0. Now: day {game.clock.day} · ${(game.moneyCents/100).toFixed(2)} cash · {game.stats.confidence}% confidence.</p>
    <form onSubmit={e=>{e.preventDefault();commit(g=>setPersonalGoal(g,goal),"Personal goal saved.");setGoal("");}}><label>Personal goal <input required maxLength={80} value={goal} onChange={e=>setGoal(e.target.value)}/></label><button className="zg-secondary zg-wide">Pin goal</button></form>
    {typeof game.flags.pathPersonalGoal==="string"&&<p>{game.flags.pathPersonalGoalDone?"✓ ":"○ "}{game.flags.pathPersonalGoal} {!game.flags.pathPersonalGoalDone&&<button className="zg-secondary" onClick={()=>commit(finishPersonalGoal,"Personal goal completed.")}>Mark done</button>}</p>}
  </section>;
}
