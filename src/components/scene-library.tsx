"use client";

/* Existing illustrated assets and button styles keep the game hub consistent. */
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { getScene } from "../content/scene-library";
import { completeScene, prepareScene, sceneChallenge, scoreSceneRound, type SceneMode, type SceneMove } from "../engine/scenePlay";
import { SceneControls } from "./scene-controls";
import { sceneControl } from "../engine/sceneControls";
import { getLife } from "../engine/lifeState";
import { availableSceneLibrary, recommendScene, deferScene, coachAdvice, recordReflection, setGentleMode } from "../engine/eventDirector";
import type { GameState } from "../engine/types";
import { hubAvatar } from "../content/hub-art";

type Commit = (fn: (game: GameState) => GameState, note: string) => void;

function TimingRound({target,tolerance,onSelect}: {target:number;tolerance:number;onSelect:(position:number)=>void}) {
  const [position,setPosition] = useState(0);
  const current = useRef(0);
  useEffect(() => {
    let animation = 0;
    const start = performance.now();
    const frame = (time: number) => {
      const point = ((time-start)/15) % 200;
      current.current = point <= 100 ? point : 200-point;
      setPosition(current.current);
      animation = requestAnimationFrame(frame);
    };
    animation = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animation);
  }, []);
  return <>
    <p>Tap Stop when the marker enters the target zone.</p>
    <div aria-hidden="true" style={{height:22,position:"relative",background:"#303034",border:"1px solid #aaa",borderRadius:4}}>
      <span style={{position:"absolute",left:Math.max(0,target-tolerance)+"%",right:Math.max(0,100-target-tolerance)+"%",height:"100%",background:"#376b47",border:"2px dashed white"}}/>
      <span style={{position:"absolute",left:position+"%",height:"100%",width:4,background:"white"}}/>
    </div>
    <button type="button" className="zg-primary zg-wide" onClick={()=>onSelect(current.current)}>Stop marker</button>
  </>;
}

export function SceneLibrary({game,commit,initialScene,onOpen}: {game:GameState;commit:Commit;initialScene?:string;onOpen?:(open:boolean)=>void}) {
  const [selected,setSelected] = useState(initialScene ?? "");
  const [moves,setMoves] = useState<SceneMove[]>([]);
  const [assisted,setAssisted] = useState(true);
  const [preview,setPreview] = useState(false);
  const [reflection,setReflection] = useState("");
  const suggestion = recommendScene(game);
  const advice = coachAdvice(game);
  const life=getLife(game);
  const limit=Object.values(life.eventDay).filter(day=>day===game.clock.day).length>=2;
  const chosen=selected ? getScene(selected) : null;
  function open(id: string) {
    setSelected(id);
    onOpen?.(!!id);
    setPreview(false);
    setMoves([]);
  }
  if (!chosen) return <div className="zg-world">
    <header className="zg-world-heading"><h1>Explore your city</h1><p>{limit?"You've completed today's two scenes.":"There is always another story waiting around the corner."}</p></header>
    <div className="zg-world-grid">{availableSceneLibrary(game).map(scene=><button className="zg-world-card zg-panel" key={scene.id} onClick={()=>open(scene.id)}>
      <img src={"/assets/zta-hub/"+scene.art+".webp"} alt=""/>
      <div><strong>{scene.title}</strong><small>{life.eventDay[scene.id]===game.clock.day?"Completed today":scene.duration+" min · "+scene.skill}</small><span>→</span></div>
    </button>)}</div>
    <details className="zg-game-details"><summary>Optional moment &amp; mentor advice</summary>
    <section className="zg-panel zg-section">
      <header className="zg-panel-head"><h2>Today&apos;s optional moment</h2><span>Never required</span></header>
      {suggestion ? <>
        <h3>{suggestion.title}</h3><p>{suggestion.reason}</p>
        <button className="zg-secondary zg-wide" onClick={()=>setPreview(value=>!value)} aria-expanded={preview}>Preview choice</button>
        {preview && <div className="zg-panel" aria-label="Decision preview">
          <p>Full scene: {suggestion.duration} in-game minutes. Safe route: {suggestion.safeMinutes} minutes.</p>
          <p>Potential reward: up to ${(suggestion.maxReward/100).toFixed(2)}. No mandatory cost. Your calendar remains yours.</p>
          <button className="zg-primary zg-wide" onClick={()=>open(suggestion.id)}>Open scene</button>
          <button className="zg-secondary zg-wide" onClick={()=>{commit(g=>deferScene(g,suggestion.id),"Deferred for today.");setPreview(false);}}>Not today</button>
        </div>}
      </>:<p>No recommendation right now. Free roam remains available.</p>}
      <label><input type="checkbox" checked={game.flags["gentle-scenes"]===true} onChange={e=>commit(g=>setGentleMode(g,e.target.checked),"Content preference saved.")}/> Gentle mode (hide higher-pressure scenes)</label>
    </section>
    <section className="zg-panel zg-section">
      <h2>Mentor corner</h2><p>{advice.message}</p>
      {advice.lesson && <p>Recent lesson: {advice.lesson}</p>}
      <label htmlFor="reflection">{advice.reflection}</label>
      <textarea id="reflection" rows={3} maxLength={240} value={reflection} onChange={e=>setReflection(e.target.value)} />
      <button className="zg-secondary zg-wide" disabled={!reflection.trim()} onClick={()=>{commit(g=>recordReflection(g,reflection),"Reflection saved on this device.");setReflection("");}}>Save reflection locally</button>
      {typeof game.flags["coach-reflection"]==="string"&&<p>Last reflection: {game.flags["coach-reflection"]}</p>}
      {limit&&<p>Two contextual scenes done. Take a break or explore without another challenge.</p>}
    </section>
    </details>
    <section className="zg-panel zg-section"><h2>People in your life</h2>{["Maya","Jordan"].map(name=><div className="zg-relationship" key={name}><strong>{name}</strong><progress max={100} value={life.relationships[name]??0} aria-label={name+" relationship"}/><span>{life.relationships[name]??0}/100</span></div>)}</section>
  </div>;
  const challenge=sceneChallenge(game,chosen.id,assisted);
  const completed=life.eventDay[chosen.id]===game.clock.day;
  const round=challenge.rounds[moves.length];
  const control=sceneControl(chosen.id);
  const available=!limit && !completed && game.clock.remainingMinutes>=chosen.duration;
  const finish=(mode:SceneMode)=>commit(g=>completeScene(g,chosen.id,mode), "You lived through the moment.");
  const best=Number(game.flags["scene-best:"+chosen.id]??0);
  const recentMove=moves.at(-1);
  const lastRound=recentMove ? scoreSceneRound(game, chosen.id, recentMove, assisted, moves.length-1) : null;
  return <div className="zg-context">
    <section className="zg-context-art zg-world-scene" style={{backgroundImage:"url(/assets/zta-hub/"+chosen.art+".webp)"}}>
      {chosen.art!=="race" && <img className="zg-scene-avatar" src={hubAvatar(game.identity.appearance.avatarBase,game.identity.appearance.equipped.tops)} alt="Your character"/>}
      <div className="zg-context-title"><div><small>LIFE ENCOUNTER</small><h1>{chosen.title}</h1><p>{chosen.duration} min · {chosen.skill} · {chosen.energy}% energy</p></div></div>
    </section>
    <section className="zg-panel zg-context-controls">
      <header className="zg-panel-head"><h2>{completed?"Session complete":"Your next move"}</h2><span>{Math.round(challenge.readiness.score*100)}% ready</span></header>
      {completed ? <><p role="status">{[...life.memories].reverse().find(entry=>entry.startsWith(chosen.title+":"))}</p><p>{chosen.lesson}</p>{typeof game.flags["scene-result:"+chosen.id]==="string" && <p>{game.flags["scene-result:"+chosen.id]}</p>}</> : <>
      <progress className="zg-ready-meter" max={100} value={Math.round(challenge.readiness.score*100)} aria-label="Readiness"/>
      <details className="zg-game-details"><summary>Why am I ready?</summary>{challenge.readiness.factors.map(item=><p key={item.id}>{item.label}: {Math.round(item.value*100)}% · {item.explanation}</p>)}</details>
      {challenge.mercy && <p>Recovery support is active after two setbacks.</p>}
      {available && <>
      {challenge.family==="timing" && <label><input type="checkbox" checked={assisted} onChange={e=>{setAssisted(e.target.checked);setMoves([]);}}/> Untimed accessible controls (recommended for reduced motion)</label>}
      {lastRound && <p role="status">{lastRound.label} · {Math.round(lastRound.score*100)}%</p>}
      <div className="zg-round-track" aria-label={`Round ${Math.min(moves.length+1,challenge.rounds.length)} of ${challenge.rounds.length}`}><strong>Round {Math.min(moves.length+1,challenge.rounds.length)} / {challenge.rounds.length}</strong><div>{challenge.rounds.map((_, i) => <span key={i} className={i<moves.length?"done":i===moves.length?"active":""}/>)}</div></div>
      {round ? control ? <><h3>{control.kind==="order"&&control.memory?"Repeat the sequence when ready.":round.prompt}</h3><SceneControls key={chosen.id+"-"+moves.length} control={control} onSelect={move=>setMoves(list=>[...list,move])}/></> : challenge.family==="timing" && !assisted ?
        <TimingRound key={moves.length} target={round.target} tolerance={challenge.tolerance} onSelect={timing=>setMoves(list=>[...list,{timing}])}/> :
        <><h3>{round.prompt}</h3>{round.choices.map((label,choice)=><button className="zg-secondary zg-wide" key={choice} onClick={()=>setMoves(list=>[...list,{choice}])}>{label}</button>)}</> :
        <button className="zg-primary zg-wide" onClick={()=>finish({moves,assisted})}>Complete session</button>}
      </>}
      {!available && <p>Not enough time or today&apos;s scene limit has been reached.</p>}
      <button className="zg-secondary zg-wide" disabled={!available} onClick={()=>finish("auto")}>Let the moment play out · {chosen.duration} min</button>
      <button className="zg-secondary zg-wide" disabled={limit||game.clock.remainingMinutes<Math.min(20,chosen.duration)} onClick={()=>finish("safe")}>Safe option · {Math.min(20,chosen.duration)} min</button>
      </>}
      <p>Personal best: {best}% · {best>=85?"Gold":best>=60?"Silver":best>0?"Bronze":"Not ranked"}</p>
      <button className="zg-secondary zg-wide" disabled={game.clock.remainingMinutes<30||game.flags["scene-prepared:"+chosen.id]===game.clock.day} onClick={()=>commit(g=>prepareScene(g,chosen.id),"You feel more prepared for this moment.")}>Prepare · 30 min</button>
      <button className="zg-secondary zg-wide" disabled={game.clock.remainingMinutes<20||game.flags["scene-practice:"+chosen.id]===game.clock.day} onClick={()=>finish("practice")}>Practice · 20 min, no reward</button>
      <button className="zg-secondary zg-wide" onClick={()=>open("")}>Back to town · free</button>
    </section>
  </div>;
}
