"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { MusicianWorkshop } from "./musician-workshop";
import { AdvancedCareerPanel } from "./advanced-career-panel";
import type { GameState } from "../engine/types";
import { LIFE_EVENTS, type LifeEvent } from "../content/life-events";
import { getLife, transfer } from "../engine/lifeState";
import { resolveLifeEvent, writeSong, publishSong, businessAction, pathMilestones } from "../engine/lifeActions";
import { getMusicProgress, musicAction, PERSONAS, REPERTOIRE } from "../engine/musicCareer";
import { hubAvatar } from "../content/hub-art";

type Commit = (fn:(game:GameState)=>GameState,note:string)=>void;
export const money=(n:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n/100);
export function WorldPlay({game,commit}:{game:GameState;commit:Commit}) {
  const [selected,setSelected]=useState<LifeEvent|null>(null);
  const [choices,setChoices]=useState<number[]>([]);
  const l=getLife(game);
  const limit=Object.values(l.eventDay).filter(d=>d===game.clock.day).length>=2;
  const completed=selected&&l.eventDay[selected.id]===game.clock.day;
  const step=selected?.steps[choices.length];
  function resolve(mode:number[]|"auto"|"safe") {
    if(!selected)return;
    commit(g=>resolveLifeEvent(g,selected.id,mode),"Scene completed. Your progress has been saved.");
  }
  if(selected)return <div className="zg-context">
    <section className="zg-context-art zg-world-scene" style={{backgroundImage:"url(/assets/zta-hub/"+selected.art+".webp)"}}>
      {selected.art!=="race"&&<img className="zg-scene-avatar" src={hubAvatar(game.identity.appearance.avatarBase,game.identity.appearance.equipped.tops)} alt="Your character"/>}
      <div className="zg-context-title"><div><h1>{selected.title}</h1><p>{selected.duration} min · {selected.skill} · {selected.energy}% energy</p></div></div>
    </section>
    <section className="zg-panel zg-context-controls">
      {completed?<><h2>Session complete</h2><p>{l.memories.at(-1)}</p><p className="zg-note">{selected.lesson}</p><button className="zg-primary zg-wide" onClick={()=>setSelected(null)}>Back to town →</button></>:<>
      <header className="zg-panel-head"><h2>{step?"Your next move":"Ready to finish"}</h2><span>{Math.min(choices.length+1,selected.steps.length)}/{selected.steps.length}</span></header>
      <p>Energy {game.health.energy}% · {game.skills[selected.skill]??0} skill XP · {game.clock.remainingMinutes} min left</p>
      {step?<><h3>{step.prompt}</h3>{step.choices.map((label,index)=><button className="zg-secondary zg-wide" key={label} onClick={()=>setChoices(c=>[...c,index])}>{label}</button>)}</>:<button className="zg-primary zg-wide" disabled={game.clock.remainingMinutes<selected.duration||limit} onClick={()=>resolve(choices)}>Complete session →</button>}
      <button className="zg-secondary zg-wide" disabled={game.clock.remainingMinutes<selected.duration||limit} onClick={()=>resolve("auto")}>Auto-resolve session</button>
      <button className="zg-secondary zg-wide" disabled={game.clock.remainingMinutes<20||limit} onClick={()=>resolve("safe")}>Choose safe option · 20 min</button>
      <button className="zg-secondary zg-wide" onClick={()=>setSelected(null)}>Leave · no time cost</button>
      </>}
    </section>
  </div>;
  return <div className="zg-world">
    <header className="zg-world-heading"><h1>Explore your city</h1><p>{limit?"Today's two contextual sessions are complete.": "Choose where to spend your time."}</p></header>
    <div className="zg-world-grid">{LIFE_EVENTS.map(event=><button key={event.id} className="zg-world-card zg-panel" disabled={limit||l.eventDay[event.id]===game.clock.day} onClick={()=>{setSelected(event);setChoices([])}}>
      <img src={"/assets/zta-hub/"+event.art+".webp"} alt=""/><div><strong>{event.title}</strong><small>{l.eventDay[event.id]===game.clock.day?"Completed today":event.duration+" min · "+event.skill}</small><span>→</span></div>
    </button>)}</div>
    <section className="zg-panel zg-section"><h2>People in your life</h2>{["Maya","Jordan"].map(name=><div className="zg-relationship" key={name}><strong>{name}</strong><progress max={100} value={l.relationships[name]??0}/><span>{l.relationships[name]??0}/100</span></div>)}{l.memories.length>0&&<p>{l.memories.at(-1)}</p>}</section>
  </div>;
}
export function CareerProgress({game,commit}:{game:GameState;commit:Commit}){
  const [title,setTitle]=useState("");
  const l=getLife(game);
  const milestone=pathMilestones(game);
  const music=getMusicProgress(game);
  return <>
    <section className="zg-panel zg-section"><header className="zg-panel-head"><h2>My path</h2><span>{milestone.filter(m=>m.done).length}/{milestone.length} milestones</span></header>
      <div className="zg-object-tabs">{(["music","business","explore"] as const).map(direction=><button key={direction} aria-pressed={l.direction===direction} onClick={()=>commit(g=>({...g,life:{...getLife(g),direction}}),"Direction updated. All skills are kept.")}>{direction==="explore"?"Free roam":direction}</button>)}</div>
      <div className="zg-milestones">{milestone.filter(m=>m.lane==="Life"||l.direction==="explore"||m.lane.toLowerCase()===l.direction).map(m=><div key={m.title}><span className={m.done?"zg-milestone-done":""}>{m.done?"✓":"○"}</span><strong>{m.title}</strong><small>{m.lane}</small></div>)}</div>
    </section>
    <section className="zg-panel zg-section"><header className="zg-panel-head"><h2>Musician path</h2><span>Tier {music.tier}</span></header>
      <div className="zg-music-road">{["Bedroom Dreamer","Busker","Local Act"].map((name,i)=><div key={name} className={i<=music.tier?"zg-road-active":""}><span>{i<music.tier?"✓":i===music.tier?"●":"○"}</span><strong>{name}</strong></div>)}</div>
      <h3>{music.tier===2?"Local Act unlocked":music.tier===0?"Next: Busker":"Next: Local Act"}</h3>
      {(music.tier===0?music.gate1:music.gate2).map(r=><div key={r.label} className="zg-gate-row"><div><strong>{r.label}</strong><small>{r.currency?money(r.current)+" / "+money(r.goal):r.current+" / "+r.goal}</small></div><progress max={r.goal} value={Math.min(r.goal,r.current)}/></div>)}
      <h3>Rehearse your set</h3><div className="zg-money-actions">{REPERTOIRE.map(song=><button key={song} className="zg-secondary" disabled={game.clock.remainingMinutes<45} onClick={()=>commit(g=>musicAction(g,{kind:"rehearse",song}),"Rehearsal complete.")}>{l.counts["rehearse:"+song]?"✓ ":""}{song} · 45m</button>)}</div>
      <button className="zg-primary zg-wide" disabled={!music.learned||game.clock.remainingMinutes<90} onClick={()=>commit(g=>musicAction(g,{kind:"busk"}),"Busking completed. Your earnings and fans have grown.")}>Busk at community square · 90 min</button>
      <button className="zg-secondary zg-wide" disabled={music.tier<1||game.clock.remainingMinutes<150} onClick={()=>commit(g=>musicAction(g,{kind:"gig"}),"Paid gig completed.")}>Paid café gig · 150 min{music.tier<1?" · requires Busker":""}</button>
      <label htmlFor="stage-persona">Stage persona</label><select id="stage-persona" value={music.persona} onChange={e=>{const persona=PERSONAS.find(p=>p===e.target.value);if(persona)commit(g=>musicAction(g,{kind:"persona",persona}),"Stage persona saved.");}}><option value="" disabled>Choose a sound</option>{PERSONAS.map(p=><option key={p}>{p}</option>)}</select>
    </section>
    <section className="zg-panel zg-section"><header className="zg-panel-head"><h2>Music catalogue</h2><span>{l.fans} fans</span></header><p>{game.skills["music-production"]??0} production XP · {l.songs.filter(s=>s.status==="released").length} releases</p>
      <form onSubmit={e=>{e.preventDefault();commit(g=>writeSong(g,title),"Song draft created.");}}><label htmlFor="song-title">Song title</label><input id="song-title" required maxLength={60} value={title} onChange={e=>setTitle(e.target.value)}/><button className="zg-primary zg-wide" disabled={game.clock.remainingMinutes<60}>Write song · 60 min</button></form>
      {l.songs.map(s=><div className="zg-release" key={s.id}><div><strong>{s.title}</strong><small>{s.status} · quality {s.quality}/100{s.status==="released"?" · "+s.audience+" listeners":""}</small></div>{s.status==="draft"&&!l.counts["demo:"+s.id]&&<button className="zg-secondary" disabled={game.moneyCents<300||game.clock.remainingMinutes<90} onClick={()=>commit(g=>musicAction(g,{kind:"demo",songId:s.id}),"Demo recorded.")}>Record demo · $3</button>}{s.status==="draft"&&<button className="zg-secondary" disabled={game.moneyCents<500||game.clock.remainingMinutes<90} onClick={()=>commit(g=>publishSong(g,s.id),"Song released. Royalties settle at day end.")}>Release · $5</button>}</div>)}
    </section>
    <MusicianWorkshop game={game} commit={commit}/><AdvancedCareerPanel game={game} commit={commit}/><section className="zg-panel zg-section"><header className="zg-panel-head"><h2>Market stall</h2><span>{l.businessStock} stock lots</span></header><p>Buy a lot of inventory and run a shift. Earn business XP.</p><button className="zg-secondary zg-wide" disabled={game.moneyCents<1000||game.clock.remainingMinutes<45} onClick={()=>commit(g=>businessAction(g,"stock"),"Stock purchased.")}>Buy stock · $10 · 45 min</button><button className="zg-primary zg-wide" disabled={!l.businessStock||game.clock.remainingMinutes<120} onClick={()=>commit(g=>businessAction(g,"sell"),"Stall shift complete.")}>Run stall · $15 revenue · 2h</button></section>
  </>;
}
export function MoneyPanel({game,commit}:{game:GameState;commit:Commit}){
  const l=getLife(game);const [amount,setAmount]=useState("5");
  const cents=Math.round(Number(amount)*100);
  return <section className="zg-panel zg-section">
    <header className="zg-panel-head"><h2>Finances</h2><span>Simulated economy</span></header>
    <div className="zg-balance-grid">{[["Cash",game.moneyCents],["Savings",l.savings],["Market fund",l.investment],["Financial assets",game.moneyCents+l.savings+l.investment]].map(([label,n])=><div key={label}><small>{label}</small><strong>{money(Number(n))}</strong></div>)}</div>
    <p>Fictional market fund · values may rise or fall by up to 2% when you end the in-game day. No real money.</p>
    <label htmlFor="transfer-amount">Amount ($)</label><input id="transfer-amount" type="number" min="0.01" step="0.01" value={amount} onChange={e=>setAmount(e.target.value)}/>
    <div className="zg-money-actions">{(["save","withdraw","invest","sell"] as const).map((k,i)=><button className="zg-secondary" key={k} disabled={!Number.isSafeInteger(cents)||cents<=0||cents>(k==="save"||k==="invest"?game.moneyCents:k==="withdraw"?l.savings:l.investment)} onClick={()=>commit(g=>transfer(g,k,cents),"Transfer completed.")}>{["Save cash","Withdraw savings","Buy fund","Sell fund"][i]}</button>)}</div>
    <h3>Recent transactions</h3>{l.ledger.length?<ul className="zg-history">{l.ledger.slice(-6).reverse().map((e,i)=><li key={i}><span>Day {e.day}</span><strong>{e.label}</strong><small>{e.wallet?money(e.wallet):"—"}</small></li>)}</ul>:<p>No transactions yet.</p>}
  </section>;
}
