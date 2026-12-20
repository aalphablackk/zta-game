import type { GameState, ActivityDefinition } from "./types";
import { getLife } from "./lifeState";
import { performActivity } from "./activity";
import { bookShow, performShow } from "./archetypes/performanceStage";

export const REPERTOIRE = ["First Light","City Echoes","After Hours"] as const;
export const PERSONAS = ["Soul & R&B","Hip-hop","Afro-fusion","Indie pop"] as const;
export type MusicCommand={kind:"rehearse";song:typeof REPERTOIRE[number]}|{kind:"busk"|"gig"}|{kind:"demo";songId:string}|{kind:"persona";persona:typeof PERSONAS[number]};
export function getMusicProgress(game:GameState){
  const l=getLife(game);
  const learned=REPERTOIRE.filter(s=>!!l.counts["rehearse:"+s]).length;
  const busked=l.counts["music:busk"]??0;
  const earned=l.ledger.filter(e=>e.label.startsWith("Music:")&&e.wallet>0).reduce((sum,e)=>sum+e.wallet,0);
  const gigs=(l.counts["music:gig"]??0)+(l.counts["scene:open-mic"]??0);
  const demos=l.songs.filter(s=>!!l.counts["demo:"+s.id]).length;
  const persona=typeof game.flags.stagePersona==="string"?game.flags.stagePersona:"";
  const gate1=[{label:"Learn three songs",current:learned,goal:3},{label:"First busking session",current:busked,goal:1},{label:"Earn $50 from music",current:earned,goal:5000,currency:true}];
  const gate2:typeof gate1=[{label:"Build an audience",current:l.fans,goal:100},{label:"Perform five gigs",current:gigs,goal:5},{label:"Record your first demo",current:demos,goal:1},{label:"Choose your stage persona",current:persona?1:0,goal:1}];
  const ready=(g:typeof gate1)=>g.every(r=>r.current>=r.goal);
  const tier=ready(gate1)?ready(gate2)?2:1:0;
  return {tier,title:["Bedroom Dreamer","Busker","Local Act"][tier],gate1,gate2,learned,busked,earned,gigs,demos,persona};
}
export function musicAction(game:GameState,c:MusicCommand):GameState{
  const p=getMusicProgress(game);const l=getLife(game);
  if(c.kind==="persona"){
    if(!PERSONAS.includes(c.persona))throw new Error("Unknown stage persona.");
    return {...game,flags:{...game.flags,stagePersona:c.persona}};
  }
  let activity:ActivityDefinition;
  const make=(id:string,title:string,minutes:number,energy:number,cost:number,reward:number,skill:string,xp:number):ActivityDefinition=>({id,title,durationMinutes:minutes,energyCost:energy,fatigueGain:Math.ceil(energy/2),moneyCostCents:cost,moneyRewardCents:reward,skillId:skill,skillXp:xp,category:"creative"});
  let fans=0;
  if(c.kind==="rehearse"){
    if(!REPERTOIRE.includes(c.song))throw new Error("Unknown rehearsal song.");
    activity=make("rehearse:"+c.song,"Rehearse "+c.song,45,7,0,0,"performance",5);
  }else if(c.kind==="demo"){
    const song=l.songs.find(s=>s.id===c.songId);
    if(!song||song.status!=="draft"||l.counts["demo:"+song.id])throw new Error("Choose a draft that has not been recorded.");
    activity=make("demo:"+song.id,"Record demo: "+song.title,90,12,300,0,"music-production",7);
  }else if(c.kind==="busk"||c.kind==="gig"){
    const gig=c.kind==="gig";
    if(gig&&p.tier<1)throw new Error("Reach Busker before booking paid gigs.");
    if(!p.learned)throw new Error("Rehearse at least one song first.");
    const skill=game.skills.performance??0;
    const show=performShow(bookShow("show-"+game.clock.day+"-"+game.clock.minuteOfDay,gig?"Local café":"Community square",gig?50:20),skill,game.stats.confidence,game.health.energy/100);
    fans=Math.max(1,Math.round(show.crowd*(gig?.7:.4)));
    activity=make("music:"+c.kind,gig?"Music: paid café gig":"Music: busking",gig?150:90,gig?22:14,0,(gig?2000:700)+show.crowd*(gig?40:20),"performance",gig?9:6);
  }else throw new Error("Unknown music action.");
  const next=performActivity(game,activity).state;
  return {...next,life:{...getLife(next),fans:l.fans+fans}};
}
