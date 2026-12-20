import { LIFE_EVENTS } from "../content/life-events";
import { performActivity } from "./activity";
import { createWork, releaseWork } from "./archetypes/craftRelease";
import { getLife } from "./lifeState";
import type { GameState, ActivityDefinition } from "./types";

const action=(id:string,title:string,durationMinutes:number,energyCost:number,moneyCostCents:number,moneyRewardCents:number,skillId:string,skillXp:number,category:ActivityDefinition["category"]="creative"):ActivityDefinition=>({id,title,durationMinutes,energyCost,fatigueGain:Math.max(0,Math.floor(energyCost/2)),moneyCostCents,moneyRewardCents,skillId,skillXp,category});
export function resolveLifeEvent(game:GameState,id:string,choices:number[]|"auto"|"safe"):GameState {
  const event=LIFE_EVENTS.find(e=>e.id===id);
  if(!event)throw new Error("Unknown scene.");
  const life=getLife(game);
  if(life.eventDay[id]===game.clock.day)throw new Error("Return tomorrow for this scene.");
  if(Object.values(life.eventDay).filter(d=>d===game.clock.day).length>=2)throw new Error("Two scenes completed today. Try other activities or rest.");
  if(Array.isArray(choices)&&(choices.length!==event.steps.length||choices.some((c,i)=>!Number.isInteger(c)||c<0||c>=event.steps[i].choices.length)))throw new Error("Complete all scene choices.");
  const score=choices==="safe"?0.35:choices==="auto"?Math.min(.85,.45+(game.skills[event.skill]??0)/200):choices.filter((c,i)=>c===event.steps[i].best).length/event.steps.length;
  const safe=choices==="safe";
  const next=performActivity(game,action("scene:"+id,event.title+(safe?" · safe option":""),safe?Math.min(20,event.duration):event.duration,safe?2:event.energy,0,safe?0:Math.round(event.reward*(.5+.5*score)),event.skill,safe?1:Math.round(2+score*6),event.person?"social":id==="work"?"work":"creative")).state;
  const l=getLife(next);
  const gain=event.person?Math.round(2+score*6):0;
  return {...next,stats:{...next.stats,confidence:Math.min(100,next.stats.confidence+Math.round(score*3)),insightXp:next.stats.insightXp+1,reputation:next.stats.reputation+(safe?0:Math.round(score*2))},life:{...l,eventDay:{...l.eventDay,[id]:game.clock.day},fans:l.fans+(safe?0:Math.round(event.fans*score)),relationships:event.person?{...l.relationships,[event.person]:Math.min(100,(l.relationships[event.person]??0)+gain)}:l.relationships,memories:[...l.memories,event.title+": "+(safe?"Chose the safe option":score>=.67?"Strong session":"Learning experience")],lessons:[...new Set([...l.lessons,event.lesson])]}};
}
export function writeSong(game:GameState,title:string):GameState {
  if(!title.trim()||title.length>60)throw new Error("Choose a song title of 1–60 characters.");
  const life=getLife(game);
  const work=createWork("song-"+(life.songs.length+1),title,game.skills["music-production"]??0,game.stats.discipline);
  const next=performActivity(game,action("write-song","Write a song",60,10,0,0,"songwriting",5)).state;
  return {...next,life:{...getLife(next),songs:[...life.songs,work]}};
}
export function publishSong(game:GameState,id:string):GameState {
  const life=getLife(game);const work=life.songs.find(s=>s.id===id);
  if(!work||work.status!=="draft")throw new Error("Select an unreleased song.");
  const audience=5+Math.round(work.quality/3)+Math.floor(life.fans/5);
  const released=releaseWork(work,audience);
  const next=performActivity(game,action("release-song","Release "+work.title,90,12,500,0,"music-production",8)).state;
  return {...next,life:{...getLife(next),songs:life.songs.map(s=>s.id===id?released:s),fans:life.fans+audience}};
}
export function businessAction(game:GameState,kind:"stock"|"sell"):GameState {
  const life=getLife(game);
  if(kind==="sell"&&!life.businessStock)throw new Error("Buy stock before opening your stall.");
  const next=performActivity(game,kind==="stock"?action("stock-stall","Buy stall stock",45,5,1000,0,"business",2,"work"):action("sell-stall","Run a market stall",120,15,0,1500,"business",6,"work")).state;
  return {...next,life:{...getLife(next),businessStock:life.businessStock+(kind==="stock"?1:-1)}};
}
export function pathMilestones(game:GameState) {
  const l=getLife(game);
  return [
    {title:"First earnings",done:l.ledger.some(e=>e.wallet>0),lane:"Life"},
    {title:"Practise your craft",done:(game.skills["music-production"]??0)>=6,lane:"Music"},
    {title:"Write a song",done:l.songs.length>0,lane:"Music"},
    {title:"Release a song",done:l.songs.some(s=>s.status==="released"),lane:"Music"},
    {title:"Take the stage",done:!!l.counts["scene:open-mic"],lane:"Music"},
    {title:"Reach 25 fans",done:l.fans>=25,lane:"Music"},
    {title:"Start saving",done:l.savings>0,lane:"Life"},
    {title:"First investment",done:l.ledger.some(e=>e.label==="invest"),lane:"Life"},
    {title:"Build a friendship",done:Object.values(l.relationships).some(n=>n>=15),lane:"Life"},
    {title:"Open your stall",done:!!l.counts["sell-stall"],lane:"Business"},
    {title:"Develop business skill",done:(game.skills.business??0)>=20,lane:"Business"},
    {title:"Finish a week",done:game.clock.day>=8,lane:"Life"},
  ];
}
