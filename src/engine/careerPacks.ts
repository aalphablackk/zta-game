import type { GameState, ActivityDefinition } from "./types";
import { performActivity } from "./activity";
import { getLife } from "./lifeState";
import { randomInt } from "./rng";

export type PackId = "entrepreneur" | "athlete" | "engineer" | "creator";
export type CareerAction = "prepare" | "perform" | "stock" | "hire" | "expand" | "certify" | "sponsor";
type Pack = {id:PackId; title:string; preparation:string; challenge:string; skill:string; minutes:number; preparationGoal:number; reward:number; cost:number; tiers:string[]};
export const CAREER_PACKS: readonly Pack[] = [
  {id:"entrepreneur",title:"Entrepreneur",preparation:"Plan inventory",challenge:"Operate a market stall",skill:"business",minutes:120,preparationGoal:2,reward:1700,cost:500,tiers:["Hawker","Stall owner","Shop owner","Multi-site","Company","Tycoon"]},
  {id:"athlete",title:"Track athlete",preparation:"Train on the track",challenge:"Compete in a meet",skill:"athletics",minutes:90,preparationGoal:3,reward:2000,cost:0,tiers:["Club runner","Regional","National","Professional","Olympian","Record holder"]},
  {id:"engineer",title:"Engineer",preparation:"Study for certification",challenge:"Complete an assessed project",skill:"engineering",minutes:150,preparationGoal:4,reward:2200,cost:0,tiers:["Student","Apprentice","Junior engineer","Engineer","Lead","Fellow"]},
  {id:"creator",title:"Creator",preparation:"Develop a content plan",challenge:"Publish a channel episode",skill:"content-creation",minutes:75,preparationGoal:2,reward:800,cost:0,tiers:["Lurker","Small channel","Partner","Full time","Network","Platform icon"]},
];
const flag=(id:PackId,key:string)=>"pack:"+id+":"+key;
const value=(game:GameState,id:PackId,key:string,def=0)=>{
  const n=game.flags[flag(id,key)];
  return typeof n==="number"&&Number.isSafeInteger(n)&&n>=0?n:def;
};
const changes=(game:GameState,id:PackId,record:Record<string,number|string>):GameState=>({
  ...game,flags:{...game.flags,...Object.fromEntries(Object.entries(record).map(([key,v])=>[flag(id,key),v]))},
});
const levels=(requirements:boolean[])=>requirements.findIndex(v=>!v)===-1?requirements.length:requirements.findIndex(v=>!v);

export function packProgress(game:GameState, id:PackId){
  const pack=CAREER_PACKS.find(p=>p.id===id);if(!pack)throw new Error("Unknown career pack.");
  const counts=getLife(game).counts;
  const prepared=counts[id+":prepare"]??0, completed=counts[id+":perform"]??0;
  const stock=value(game,id,"stock"), staff=value(game,id,"staff"), locations=value(game,id,"locations",1);
  const rank=value(game,id,"rank"), wins=value(game,id,"wins");
  const certificate=value(game,id,"certification"), quality=value(game,id,"quality");
  const audience=value(game,id,"audience"), sponsorRemaining=value(game,id,"sponsorRemaining");
  const sponsorsCompleted=value(game,id,"sponsorsCompleted");
  const tier=id==="entrepreneur"?levels([completed>=3,completed>=7&&locations>=2,completed>=12&&locations>=3,completed>=20&&staff>=2,completed>=32&&staff>=3])
    :id==="athlete"?levels([rank>=8,rank>=20,rank>=40,rank>=75,wins>=15&&rank>=120])
    :id==="engineer"?levels([certificate>=1,certificate>=1&&completed>=4,certificate>=2&&completed>=8,certificate>=2&&completed>=12,certificate>=3&&completed>=20])
    :levels([audience>=100,audience>=300,audience>=800&&sponsorsCompleted>=1,audience>=1600&&sponsorsCompleted>=2,audience>=3000&&sponsorsCompleted>=3]);
  const needed=(tier+1)*pack.preparationGoal;
  return {pack,prepared,completed,tier,needed,active:game.flags.packActive===id,stock,staff,locations,rank,wins,certificate,quality,audience,sponsorRemaining,sponsorsCompleted,lastResult:String(game.flags[flag(id,"result")]??"No results yet")};
}
export function selectPack(game:GameState,id:PackId):GameState{
  if(packProgress(game,id).active)return game;
  if(typeof game.flags.packPivotDay==="number"&&game.flags.packPivotDay===game.clock.day)throw new Error("You can change direction again tomorrow.");
  return {...game,flags:{...game.flags,packActive:id,packPivotDay:game.clock.day}};
}
type ActionTerms={title:string;minutes:number;energy:number;cost:number;skillXp:number;category:ActivityDefinition["category"]};
type Progress=ReturnType<typeof packProgress>;
function terms(p:Progress,kind:CareerAction):ActionTerms{
  const common={energy:6,cost:0,skillXp:5,category:"learning" as const};
  if(kind==="prepare")return {...common,title:p.pack.preparation,minutes:45};
  if(kind==="perform")return {title:p.pack.challenge,minutes:p.pack.minutes,energy:15,cost:p.pack.id==="entrepreneur"?p.staff*300:0,skillXp:8,category:"work"};
  if(kind==="stock"&&p.pack.id==="entrepreneur")return {title:"Buy three stock lots",minutes:30,energy:4,cost:1500,skillXp:1,category:"work"};
  if(kind==="hire"&&p.pack.id==="entrepreneur")return {title:"Train and hire assistant",minutes:90,energy:8,cost:2500,skillXp:4,category:"work"};
  if(kind==="expand"&&p.pack.id==="entrepreneur")return {title:"Open another market location",minutes:120,energy:10,cost:5000*p.locations,skillXp:8,category:"work"};
  if(kind==="certify"&&p.pack.id==="engineer")return {...common,title:"Take certification assessment",minutes:90,energy:10,skillXp:5};
  if(kind==="sponsor"&&p.pack.id==="creator")return {title:"Accept a disclosed sponsorship",minutes:30,energy:4,cost:0,skillXp:3,category:"work"};
  throw new Error("Action does not belong to this career.");
}
export function packActionInfo(game:GameState,id:PackId,kind:CareerAction){
  const p=packProgress(game,id);const t=terms(p,kind);let blocked:string|null=null;
  if(!p.active)blocked="Select this career first.";
  else if(kind==="perform"&&p.prepared<p.needed)blocked="Complete preparation first.";
  else if(kind==="perform"&&id==="entrepreneur"&&p.stock<Math.min(1+p.staff,p.locations+1))blocked="Insufficient inventory. Buy stock first.";
  else if(kind==="stock"&&p.stock+3>30*p.locations)blocked="Storage capacity reached.";
  else if(kind==="hire"&&(p.staff>=3||p.completed<(p.staff+1)*3))blocked="Complete "+((p.staff+1)*3)+" sale shifts to unlock the next assistant.";
  else if(kind==="expand"&&(p.locations>=3||p.completed<p.locations*6))blocked=p.locations>=3?"All locations opened.":"Complete "+(p.locations*6)+" sale shifts first.";
  else if(kind==="certify"&&(p.certificate>=3||p.prepared<(p.certificate+1)*4||p.completed<[1,5,13][p.certificate]))blocked=p.certificate>=3?"All certificates earned.":"Study and finish "+[1,5,13][p.certificate]+" assessed projects first.";
  else if(kind==="sponsor"&&(p.audience<300||p.sponsorRemaining>0))blocked=p.sponsorRemaining>0?"Finish the existing sponsorship first.":"Reach 300 followers first.";
  else if(kind==="perform"&&id==="creator"&&value(game,id,"lastDay")===game.clock.day)blocked="Publish again tomorrow; healthy cadence protects your energy.";
  else if(game.moneyCents<t.cost)blocked="Insufficient funds.";
  else if(game.clock.remainingMinutes<t.minutes)blocked="Not enough time remains.";
  else if(game.health.energy<t.energy)blocked="Rest before this activity.";
  return {...t,blocked};
}
export function performPackAction(game:GameState,id:PackId,kind:CareerAction):GameState{
  const p=packProgress(game,id), info=packActionInfo(game,id,kind), pack=p.pack;
  if(info.blocked)throw new Error(info.blocked);
  const variance=randomInt((game.seed+Math.imul(game.clock.day,2654435761)+game.clock.minuteOfDay)>>>0,80,120).value;
  const skill=game.skills[pack.skill]??0;
  let reward=0, update:Record<string,number|string>={};
  if(kind==="stock")update={stock:p.stock+3,result:"Three sale lots added to inventory."};
  if(kind==="hire")update={staff:p.staff+1,result:"Assistant hired. Wages apply during each sale shift."};
  if(kind==="expand")update={locations:p.locations+1,result:"Additional market location opened."};
  if(kind==="certify")update={certification:p.certificate+1,result:"Assessment passed: certificate level "+(p.certificate+1)};
  if(kind==="sponsor")update={sponsorRemaining:3,result:"Three disclosed sponsored episodes accepted; payment follows publication."};
  if(kind==="perform"){
    if(id==="entrepreneur"){
      const units=Math.min(1+p.staff,p.locations+1);
      reward=Math.round(units*pack.reward*variance/100);
      update={stock:p.stock-units,result:"Sold "+units+" inventory lots across "+p.locations+" location(s). Staff wages paid from your wallet."};
    }else if(id==="athlete"){
      const score=Math.max(0,Math.min(100,Math.round(Math.min(100,skill)*.6+game.health.energy*.25+game.stats.confidence*.15+(variance-100))));
      const points=score>=75?8:score>=50?5:2; const place=score>=75?"Gold":score>=50?"Podium":"Finished";
      reward=score>=75?pack.reward*2:score>=50?pack.reward:500;
      update={rank:p.rank+points,wins:p.wins+(score>=75?1:0),result:place+" · performance "+score+"/100 · +"+points+" ranking points"};
    }else if(id==="engineer"){
      const quality=Math.max(0,Math.min(100,Math.round(skill*.6+game.health.energy*.25+(variance-80)*.4)));
      reward=p.certificate===0?0:Math.round(pack.reward*p.certificate*(.5+quality/100));
      update={quality,result:"Assessed project quality "+quality+"/100 · "+(p.certificate?"paid licensed work":"unpaid study project")};
    }else{
      const last=value(game,id,"lastDay");
      const cadence=last===game.clock.day-1?20:0;
      const followers=Math.max(5,Math.round((12+Math.min(100,skill)*1.1+cadence)*variance/100));
      const sponsored=p.sponsorRemaining>0;
      reward=(p.audience>=100?Math.round(followers*.9)+pack.reward:0)+(sponsored?2500:0);
      update={audience:p.audience+followers,lastDay:game.clock.day,sponsorRemaining:Math.max(0,p.sponsorRemaining-1),sponsorsCompleted:p.sponsorsCompleted+(p.sponsorRemaining===1?1:0),result:"+"+followers+" followers"+(sponsored?" · disclosed sponsor payment":"")+" · "+(cadence?"consistent cadence":"fresh episode")};
    }
  }
  const activity:ActivityDefinition={id:id+":"+kind,title:info.title,durationMinutes:info.minutes,energyCost:info.energy,fatigueGain:Math.ceil(info.energy/2),moneyCostCents:info.cost,moneyRewardCents:reward,skillId:pack.skill,skillXp:info.skillXp,category:info.category};
  return changes(performActivity(game,activity).state,id,update);
}

export const LIFE_LANES = [
  {id:"education",title:"Study a language",minutes:45,skill:"language",energy:5,category:"learning"},
  {id:"hobby",title:"Practice photography",minutes:45,skill:"photography",energy:4,category:"creative"},
  {id:"community",title:"Volunteer at the library",minutes:60,skill:"teamwork",energy:6,category:"social"},
  {id:"wellness",title:"Take a quiet nature walk",minutes:30,skill:"wellbeing",energy:0,category:"care"},
] as const;
export function performLifeLane(game:GameState,id:typeof LIFE_LANES[number]["id"]):GameState{
  const lane=LIFE_LANES.find(l=>l.id===id);
  if(!lane)throw new Error("Unknown life lane.");
  if(game.health.energy<lane.energy)throw new Error("Rest before this activity.");
  const next=performActivity(game,{id:"lane:"+id,title:lane.title,durationMinutes:lane.minutes,energyCost:lane.energy,fatigueGain:0,moneyCostCents:0,moneyRewardCents:0,skillId:lane.skill,skillXp:4,category:lane.category}).state;
  return id==="wellness"?{...next,health:{...next.health,stress:Math.max(0,next.health.stress-5),mentalWellbeing:Math.min(100,next.health.mentalWellbeing+3)}}:next;
}
