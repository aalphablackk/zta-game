import type { ActivityDefinition, GameState } from "./types";
import type { CreativeWork } from "./archetypes/craftRelease";
import { randomInt } from "./rng";
import { musicRoyaltyPercent } from "./musicDeals";

export type LedgerEntry = { day: number; label: string; wallet: number; savings: number; investment: number };
export type LifeProgress = {
  counts: Record<string, number>; minutes: number; openingCents: number;
  ledger: LedgerEntry[]; savings: number; investment: number; songs: CreativeWork[];
  fans: number; relationships: Record<string, number>; memories: string[];
  eventDay: Record<string, number>; lessons: string[]; direction: "music" | "business" | "explore";
  businessStock: number; summaries: {day:number; minutes:number; wallet:number}[];
};
export function getLife(game: GameState): LifeProgress {
  return game.life ?? {counts:{},minutes:0,openingCents:game.moneyCents,ledger:[],savings:0,investment:0,songs:[],fans:0,relationships:{},memories:[],eventDay:{},lessons:[],direction:"music",businessStock:0,summaries:[]};
}
export function addLedger(life: LifeProgress, entry: LedgerEntry): LifeProgress {
  return {...life,ledger:[...life.ledger,entry]};
}
export function recordActivity(game: GameState, activity: ActivityDefinition): LifeProgress {
  const life=getLife(game);
  const next={...life,counts:{...life.counts,[activity.id]:(life.counts[activity.id]??0)+1},minutes:life.minutes+activity.durationMinutes};
  const delta=activity.moneyRewardCents-activity.moneyCostCents;
  return delta ? addLedger(next,{day:game.clock.day,label:activity.title,wallet:delta,savings:0,investment:0}) : next;
}
export function settleLifeDay(game:GameState):GameState {
  const life=getLife(game);
  const change=Math.round(life.investment*randomInt((game.seed+game.clock.day*7919)>>>0,-200,200).value/10000)||0;
  const royalties=Math.floor(life.songs.filter(s=>s.status==="released").reduce((n,s)=>n+s.audience,0)*musicRoyaltyPercent(game)/100);
  const next={...life,investment:life.investment+change,summaries:[...life.summaries,{day:game.clock.day,minutes:game.clock.minuteOfDay,wallet:game.moneyCents}],relationships:Object.fromEntries(Object.entries(life.relationships).map(([id,n])=>[id,Math.max(0,n-1)]))};
  if(!Number.isSafeInteger(game.moneyCents+royalties))throw new Error("Wallet limit reached.");
  return {...game,moneyCents:game.moneyCents+royalties,life:change||royalties?addLedger(next,{day:game.clock.day,label:"Daily market and royalties",wallet:royalties,savings:0,investment:change}):next};
}
export function transfer(game:GameState, kind:"save"|"withdraw"|"invest"|"sell", cents:number):GameState {
  if(!Number.isSafeInteger(cents)||cents<=0)throw new Error("Enter a positive amount in cents.");
  const life=getLife(game);
  const into=kind==="save"||kind==="invest";
  const wallet=into?-cents:cents;
  const savings=kind==="save"?cents:kind==="withdraw"?-cents:0;
  const investment=kind==="invest"?cents:kind==="sell"?-cents:0;
  const balances=[game.moneyCents+wallet,life.savings+savings,life.investment+investment];
  if(balances.some(n=>!Number.isSafeInteger(n)||n<0))throw new Error("Insufficient balance or account limit reached.");
  return {...game,moneyCents:balances[0],life:addLedger({...life,savings:balances[1],investment:balances[2]},{day:game.clock.day,label:kind,wallet,savings,investment})};
}

export function validateLife(life:LifeProgress):void {
  const nonnegative=(n:unknown)=>typeof n==="number"&&Number.isSafeInteger(n)&&n>=0;
  const record=(v:unknown)=>v!==null&&typeof v==="object"&&!Array.isArray(v);
  if(!life||!nonnegative(life.openingCents)||!nonnegative(life.minutes)||!nonnegative(life.savings)||!nonnegative(life.investment)||!nonnegative(life.fans)||!nonnegative(life.businessStock)||!["music","business","explore"].includes(life.direction))throw new Error("Invalid life progress.");
  for(const v of [life.counts,life.relationships,life.eventDay])if(!record(v)||!Object.values(v).every(nonnegative))throw new Error("Invalid life progress records.");
  if(Object.values(life.relationships).some(n=>n>100))throw new Error("Invalid relationship value.");
  for(const v of [life.memories,life.lessons])if(!Array.isArray(v)||!v.every(x=>typeof x==="string"))throw new Error("Invalid memories or lessons.");
  if(!Array.isArray(life.ledger)||!life.ledger.every(e=>e&&nonnegative(e.day)&&typeof e.label==="string"&&[e.wallet,e.savings,e.investment].every(Number.isSafeInteger)))throw new Error("Invalid ledger.");
  if(!Array.isArray(life.songs)||!life.songs.every(s=>s&&typeof s.id==="string"&&typeof s.title==="string"&&nonnegative(s.quality)&&s.quality<=100&&["draft","released"].includes(s.status)&&nonnegative(s.audience)&&nonnegative(s.royaltiesCents)))throw new Error("Invalid song catalogue.");
  if(!Array.isArray(life.summaries)||!life.summaries.every(s=>s&&nonnegative(s.day)&&nonnegative(s.minutes)&&s.minutes<=1440&&nonnegative(s.wallet)))throw new Error("Invalid day summary.");
}
