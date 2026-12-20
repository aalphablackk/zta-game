"use client";
import { useState } from "react";
import type { GameState } from "../engine/types";
import { formatGameTime } from "../engine/calendar";
import { PLAYER_BASE_ASSETS, HOME_SCENE_ASSETS } from "../content/assets";
import { getZeroJobs } from "../engine/zeroJobs";
type Props = {view:"day"|"career"|"more";game:GameState;onEndDay:(minutes:number)=>void;onWork:(id:string)=>void;onExport:()=>void;message:string;error:string};
export function LifePanel({view,game,onEndDay,onWork,onExport,message,error}:Props){
 const [sleep,setSleep]=useState(480);
 const [jobId,setJobId]=useState("");
 const availableSleep=Math.min(sleep,game.clock.remainingMinutes);
 const job=getZeroJobs().find(item=>item.id===jobId);
 return <section className="life-detail" aria-label={view==="day"?"Day plan":view==="career"?"Career opportunities":"Your profile"}>
 <div className="life-scene-banner" style={{backgroundImage:`url(${view==="career"?"/assets/environments/venues/environment-music-studio-v01.webp":HOME_SCENE_ASSETS.room})`}}><img src={PLAYER_BASE_ASSETS[game.identity.appearance.avatarBase]} alt="" /><div className="life-scene-caption"><span>{view==="career"?"YOUR NEXT MOVE":view==="day"?"YOUR DAILY RHYTHM":"YOUR IDENTITY"}</span><strong>{game.identity.displayName}</strong></div></div>
 {view==="day"?<>
 <p className="eyebrow">DAY {game.clock.day} · {formatGameTime(game.clock.minuteOfDay)}</p><h2>Your day so far</h2>
 <p>{game.clock.remainingMinutes} of 1,440 minutes remain. Time advances only through your choices.</p>
 <progress max={1440} value={game.clock.minuteOfDay} aria-label="Daily time used"/>
 <ol className="life-activity-list">{game.completedActivities.map((item,index)=><li key={item.id+"-"+index}><span>{formatGameTime(item.startedAtMinute)} · {item.title}</span><strong>{item.durationMinutes} min</strong></li>)}</ol>
 {!game.completedActivities.length&&<p>No activities yet. Explore your room or take a local job.</p>}
 <div className="life-detail-section"><h3>Rest and begin tomorrow</h3><label htmlFor="sleep-minutes">Sleep duration (minutes)</label><input id="sleep-minutes" type="number" min={0} max={game.clock.remainingMinutes} step={1} value={availableSleep} onChange={event=>setSleep(Math.max(0,Math.min(game.clock.remainingMinutes,Math.trunc(Number(event.target.value)||0))))}/>
 <p>Sleep uses today&apos;s remaining time. Short sleep can increase sleep debt. Ending the day discards unused time.</p>
 <button type="button" className="primary-button" onClick={()=>{if(window.confirm("Finish this day with "+availableSleep+" minutes of sleep?"))onEndDay(availableSleep);}}>End day and sleep</button></div>
 </>:view==="career"?<>
 <p className="eyebrow">STARTING FROM ZERO</p><h2>Money &amp; career</h2><div className="life-wallet"><span>Wallet balance</span><strong>${(game.moneyCents/100).toFixed(2)}</strong></div><h3>Local opportunities</h3><p>Choose a real starter activity from the simulation engine. Each job uses time and energy and earns in-game money.</p>
 <div className="life-job-list">{getZeroJobs().map(item=><button key={item.id} type="button" aria-pressed={jobId===item.id} onClick={()=>setJobId(item.id)}><strong>{item.title}</strong><span>{item.durationMinutes} min · +${(item.moneyRewardCents/100).toFixed(2)}</span></button>)}</div>
 {job&&<div className="life-detail-section"><h3>{job.title}</h3><p>{job.durationMinutes} minutes · {job.energyCost}% energy cost · {job.fatigueGain}% fatigue gain · +${(job.moneyRewardCents/100).toFixed(2)}</p><button className="primary-button" type="button" disabled={job.durationMinutes>game.clock.remainingMinutes} onClick={()=>{onWork(job.id);setJobId("");}}>Confirm job</button>{job.durationMinutes>game.clock.remainingMinutes&&<p>Not enough time remaining.</p>}</div>}
 </>:<>
 <p className="eyebrow">YOUR JOURNEY</p><h2>{game.identity.displayName}</h2><p>Age {game.clock.ageYears} · Day {game.clock.day}</p>
 <h3>Skills</h3><ul className="life-activity-list">{Object.entries(game.skills).map(([id,xp])=><li key={id}><span>{id.replaceAll("-"," ")}</span><strong>{xp} XP</strong></li>)}</ul>{!Object.keys(game.skills).length&&<p>Skills grow through the activities you choose.</p>}
 <h3>Local save</h3><p>Download a backup of your current game. Import and cloud sync are not yet implemented.</p><button type="button" className="primary-button" onClick={onExport}>Download save backup</button>
 </>}
 {message&&<p role="status" className="success-message">{message}</p>}{error&&<p role="alert" className="error-message">{error}</p>}
 </section>;
}
