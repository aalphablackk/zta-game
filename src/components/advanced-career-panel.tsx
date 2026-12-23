import { useState } from "react";
import type { GameState } from "../engine/types";
import { getLife } from "../engine/lifeState";
import { getMusicProgress } from "../engine/musicCareer";
import { activeDeal, DEAL_TYPES, DEAL_PRIORITIES, quoteDeal, releasedCount, musicRoyaltyPercent, type DealType, type DealPriority } from "../engine/musicDeals";
import { acceptDeal, buyOutDeal, CAREER_ACTIONS, careerActionBlocker, chooseSpecialization, extendedMusicProgress, finishLegacyProject, handleMusicCrisis, LEGACY_PROJECTS, MUSIC_TIERS, pivotCareer, runCareerAction, SPECIALIZATIONS } from "../engine/advancedMusicCareer";

type Props = {game:GameState;commit:(fn:(game:GameState)=>GameState,note:string)=>void};
const usd=(cents:number)=>"$"+(cents/100).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
export function AdvancedCareerPanel({game,commit}:Props){
  const [deal,setDeal]=useState<DealType>("indie");
  const [priority,setPriority]=useState<DealPriority>("balance");
  const p=extendedMusicProgress(game);
  const terms=quoteDeal(game,deal,priority);
  const life=getLife(game);
  const f=game.flags;
  const hasDeal=f["music:dealAccepted"]===true;
  const canSign=p.tier>=2&&p.specialization&&life.fans>=1000&&releasedCount(game)>=1&&game.clock.remainingMinutes>=45&&game.health.energy>=5&&(deal!=="independent"||getMusicProgress(game).earned>=50000);
  return <section className="zg-panel zg-section">
    <header className="zg-panel-head"><h2>Long-term music career</h2><span>Tier {p.tier}/5</span></header>
    <div className="zg-music-road">{MUSIC_TIERS.slice(2).map((name,index)=><div key={name} className={p.tier>=index+2?"zg-road-active":""}>
      <span>{p.tier>index+2?"✓":p.tier===index+2?"●":"○"}</span><strong>{name}</strong>
    </div>)}</div>
    <h3>{p.title}</h3>
    {p.tier<5&&p.nextGate.map(r=><div className="zg-gate-row" key={r.label}>
      <div><strong>{r.label}</strong><small>{r.currency?usd(r.current)+" / "+usd(r.goal):r.current+" / "+r.goal}</small></div>
      <progress max={r.goal} value={Math.min(r.goal,r.current)}/>
    </div>)}
    {p.tier>=2&&<>
      <h3>Choose your sound and role</h3>
      {p.specialization?<p>{p.specialization} · explore specialist bookings and build the skills you choose.</p>:
        <div className="zg-money-actions">{SPECIALIZATIONS.map(s=><button className="zg-secondary" key={s} onClick={()=>commit(g=>chooseSpecialization(g,s),s+" branch chosen.")}>{s}</button>)}</div>}
      <details open={!hasDeal}>
        <summary>Label and independent deals</summary>
        {hasDeal?<><p><strong>{String(f["music:dealName"])}</strong> · {activeDeal(game)?"Active contract":"Independent / completed contract"} · {musicRoyaltyPercent(game)}% current royalty share</p>
          {activeDeal(game)&&<><p>Creative control: {String(f["music:creativeControl"])} · {Math.max(0,Number(f["music:dealUntilRelease"])-releasedCount(game))} releases remaining · {f["music:exclusive"]===true?"Exclusive":"Non-exclusive"}</p>
          <button className="zg-secondary zg-wide" disabled={game.moneyCents<Number(f["music:buyoutCents"])||game.clock.remainingMinutes<60||game.health.energy<5}
            onClick={()=>commit(buyOutDeal,"Contract bought out. Your music progress is preserved.")}>Buy out contract · {usd(Number(f["music:buyoutCents"]))} · 60 min</button></>}
        </>:<>
          <label htmlFor="deal-type">Deal type</label><select id="deal-type" value={deal} onChange={e=>setDeal(e.target.value as DealType)}>{DEAL_TYPES.map(d=><option key={d} value={d}>{quoteDeal(game,d,"balance").name}</option>)}</select>
          <label htmlFor="deal-priority">Negotiate for</label><select id="deal-priority" value={priority} onChange={e=>setPriority(e.target.value as DealPriority)}>{DEAL_PRIORITIES.map(v=><option key={v}>{v}</option>)}</select>
          <p>Advance {usd(terms.advanceCents)} · {terms.royaltyPercent}% royalty share · {terms.creativeControl.toLowerCase()} creative control · {terms.releaseTerm} new releases · {terms.marketingFans} promotional fans · {terms.exclusive?"exclusive":"non-exclusive"} · buyout {usd(terms.buyoutCents)}.</p>
          <p className="zg-note">Complete one released song, choose a branch and reach 1,000 fans. Independent distribution also requires $500 music earnings. Royalties revert to 100% after the deal term or a paid buyout.</p>
          <button className="zg-primary zg-wide" disabled={!canSign} onClick={()=>commit(g=>acceptDeal(g,deal,priority),"Your career deal is saved.")}>Accept {terms.name} · 45 min</button>
        </>}
      </details>
      <details><summary>Bookings, projects and touring</summary>{CAREER_ACTIONS.map(action=>{
        const blocked=careerActionBlocker(game,action);
        return <div className="zg-release" key={action.id}><div><strong>{action.title}</strong><small>{action.minutes} min · {action.energy}% energy · {action.fans} fans{action.cost?" · Cost "+usd(action.cost):""}{action.reward?" · Gross "+usd(action.reward):""}</small></div>
        <button className="zg-secondary" disabled={!!blocked} onClick={()=>commit(g=>runCareerAction(g,action.id),action.title+" completed.")}>{blocked??"Start"}</button></div>;
      })}</details>
      {p.tier>=3&&!life.counts["career:crisis"]&&<details><summary>Public crisis: a show was cancelled</summary>
        <p>Fans are disappointed. Choose how you respond; each option affects your time, wallet or audience.</p>
        <div className="zg-money-actions">
          <button className="zg-secondary" disabled={game.moneyCents<3000} onClick={()=>commit(g=>handleMusicCrisis(g,"apologize"),"Crisis resolved.")}>Apologize &amp; repair · $30</button>
          <button className="zg-secondary" onClick={()=>commit(g=>handleMusicCrisis(g,"clarify"),"Crisis resolved.")}>Explain honestly</button>
          <button className="zg-secondary" onClick={()=>commit(g=>handleMusicCrisis(g,"withdraw"),"Crisis resolved.")}>Take a break · lose up to 100 fans</button>
        </div>
      </details>}
    </>}
    {p.tier>=1&&<details><summary>Fresh Start: career pivot</summary>
      <p>Current career: {p.career}. A pivot consumes 120 minutes and $10, teaches transferable skills, and preserves your old music path. A seven-day cooldown applies.</p>
      <button className="zg-secondary zg-wide" disabled={game.moneyCents<1000||game.health.energy<8||game.clock.remainingMinutes<120||(typeof f["career:lastPivot"]==="number"&&game.clock.day-f["career:lastPivot"]<7)} onClick={()=>commit(g=>pivotCareer(g,p.career==="music"?"business":"music"),"Career pivot completed.")}>{p.career==="music"?"Start market-stall career":"Resume music career"}</button>
    </details>}
    {p.tier===5&&<><h3>Icon legacy</h3>{p.capstone?<p>Completed: {p.capstone}. Continue your life.</p>:LEGACY_PROJECTS.map(project=><button className="zg-secondary zg-wide" key={project} disabled={game.clock.remainingMinutes<240||game.health.energy<20||game.moneyCents<(project==="Charity concert"?50000:100000)} onClick={()=>commit(g=>finishLegacyProject(g,project),"Legacy project completed.")}>{project} · 4h · {usd(project==="Charity concert"?50000:100000)}</button>)}</>}
  </section>;
}
