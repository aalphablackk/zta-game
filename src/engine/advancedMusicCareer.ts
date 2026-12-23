import type { ActivityDefinition, GameState } from "./types";
import { performActivity } from "./activity";
import { getLife } from "./lifeState";
import { getMusicProgress } from "./musicCareer";
import { activeDeal, quoteDeal, releasedCount, type DealType, type DealPriority } from "./musicDeals";

export const SPECIALIZATIONS = ["Performer", "Songwriter", "Producer", "Band Leader"] as const;
export type Specialization = typeof SPECIALIZATIONS[number];
export const MUSIC_TIERS = ["Bedroom Dreamer","Busker","Local Act","Signed Artist","Star","Icon"] as const;
export type GateRequirement = { label: string; current: number; goal: number; currency?: boolean };
export function extendedMusicProgress(game: GameState) {
  const p = getMusicProgress(game);
  const life = getLife(game);
  const f = game.flags;
  const count = (id: string) => life.counts["career:" + id] ?? 0;
  const specialization = SPECIALIZATIONS.find(s => f["music:specialization"] === s);
  const financialAssets = game.moneyCents + life.savings + life.investment;
  const hasDeal = f["music:dealAccepted"] === true;
  const gates: GateRequirement[][] = [p.gate1, p.gate2,
    [{label:"Released single",current:releasedCount(game),goal:1},{label:"Build an audience",current:life.fans,goal:1000},{label:"Choose your music branch",current:specialization?1:0,goal:1},{label:"Choose a signed or independent path",current:hasDeal?1:0,goal:1}],
    [{label:"Release a three-track EP",current:releasedCount(game),goal:3},{label:"Complete your first tour leg",current:count("tour"),goal:1},{label:"Enter the local charts",current:count("chart"),goal:1},{label:"Handle a public crisis",current:count("crisis"),goal:1}],
    [{label:"Headline a major festival",current:count("festival"),goal:1},{label:"Win a music award",current:count("award"),goal:1},{label:"Mentor an emerging artist",current:count("mentor"),goal:1},{label:"Build financial independence",current:financialAssets,goal:500000,currency:true}],
  ];
  let tier = p.tier;
  while (tier >= 2 && tier < 5 && gates[tier].every(r => r.current >= r.goal)) tier++;
  const recordedTier = f["music:highestTier"];
  if (typeof recordedTier === "number" && Number.isInteger(recordedTier) && recordedTier >= 0 && recordedTier <= 5) tier = Math.max(tier, recordedTier);
  return {
    tier, title:tier===3&&f["music:dealType"]==="independent"?"Independent Artist":MUSIC_TIERS[tier],
    gates, nextGate:gates[tier] ?? [], specialization, financialAssets,
    career:f["career:activeRoad"] === "business" ? "business" : "music",
    capstone:typeof f["music:legacy"] === "string" ? f["music:legacy"] : null,
  };
}

function applyCareerActivity(game: GameState, id: string, title: string, minutes: number, energy: number,
  cost: number, reward: number, skill: string, xp: number): GameState {
  if (game.health.energy < energy) throw new Error("Rest before this activity.");
  const activity: ActivityDefinition = {
    id:"career:" + id, title:"Music: " + title, durationMinutes:minutes, energyCost:energy,
    fatigueGain:Math.ceil(energy / 2), moneyCostCents:cost, moneyRewardCents:reward,
    skillId:skill, skillXp:xp, category:"creative",
  };
  return performActivity(game, activity).state;
}
export function chooseSpecialization(game: GameState, specialization: Specialization): GameState {
  if (extendedMusicProgress(game).tier < 2 || !SPECIALIZATIONS.includes(specialization)) throw new Error("Reach Local Act and choose a valid specialization.");
  if (extendedMusicProgress(game).specialization) throw new Error("Your primary music branch has already been chosen.");
  return {...game,flags:{...game.flags,"music:specialization":specialization}};
}
export function acceptDeal(game: GameState, type: DealType, priority: DealPriority): GameState {
  const p = extendedMusicProgress(game);
  const terms = quoteDeal(game, type, priority);
  const life = getLife(game);
  if (p.tier < 2 || !p.specialization || life.fans < 1000 || releasedCount(game) < 1) throw new Error("Reach Local Act, release a single, choose a branch and build 1,000 fans first.");
  if (game.flags["music:dealAccepted"] === true) throw new Error("You have already chosen a deal.");
  if (type === "independent" && getMusicProgress(game).earned < 50000) throw new Error("Earn $500 from music before choosing independent distribution.");
  const next = applyCareerActivity(game,"deal","Choose " + terms.name,45,5,0,terms.advanceCents,"business",5);
  return {...next, flags:{
    ...next.flags, "music:dealAccepted":true, "music:dealType":type, "music:dealName":terms.name,
    "music:dealEnded":type==="independent", "music:royaltyPercent":terms.royaltyPercent,
    "music:creativeControl":terms.creativeControl,"music:dealUntilRelease":releasedCount(game)+terms.releaseTerm,
    "music:buyoutCents":terms.buyoutCents,"music:exclusive":terms.exclusive,
  }, life:{...getLife(next),fans:life.fans+terms.marketingFans}};
}
export function buyOutDeal(game: GameState): GameState {
  if (!activeDeal(game)) throw new Error("There is no active deal to buy out.");
  const cost = game.flags["music:buyoutCents"];
  if (typeof cost!=="number"||!Number.isSafeInteger(cost)||cost<0) throw new Error("Invalid buyout terms.");
  const next = applyCareerActivity(game,"buyout","Contract buyout",60,5,cost,0,"business",4);
  return {...next, flags:{...next.flags,"music:dealEnded":true}};
}

type CareerAction = {
  id: string; title: string; minimumTier: number; minutes: number; energy: number;
  cost: number; reward: number; skill: string; xp: number; fans: number; oneTime?: boolean;
  specialization?: Specialization; requirement?: (g:GameState)=>boolean; requirementText?: string;
};
const careerAction = (id:string,title:string,min:number,minutes:number,energy:number,cost:number,reward:number,skill:string,xp:number,fans:number,options:Partial<CareerAction>={}):CareerAction =>
  ({id,title,minimumTier:min,minutes,energy,cost,reward,skill,xp,fans,...options});
export const CAREER_ACTIONS: readonly CareerAction[] = [
  careerAction("artist-collab","Produce for an NPC artist",2,90,12,0,7500,"music-production",12,60,{requirement:g=>(g.skills["music-production"]??0)>=20,requirementText:"20 production XP"}),
  careerAction("songwriting","Write a commissioned chorus",2,75,10,0,7000,"songwriting",10,45,{specialization:"Songwriter"}),
  careerAction("showcase","Headline a local showcase",2,120,18,1500,20000,"performance",12,100,{specialization:"Performer"}),
  careerAction("band","Coordinate a band rehearsal",2,75,10,500,4500,"teamwork",12,80,{specialization:"Band Leader"}),
  careerAction("studio","Produce a studio session",2,120,14,1000,16000,"music-production",14,90,{specialization:"Producer"}),
  careerAction("tour","Complete a regional tour leg",3,300,30,15000,120000,"performance",15,600),
  careerAction("campaign","Run a release campaign",3,90,12,5000,0,"marketing",10,300),
  careerAction("chart","Submit the EP for chart consideration",3,60,8,0,10000,"marketing",8,250,{oneTime:true,requirement:g=>releasedCount(g)>=3&&getLife(g).fans>=2500,requirementText:"3 releases and 2,500 fans"}),
  careerAction("festival","Headline a major festival",4,360,35,10000,250000,"performance",15,1000,{oneTime:true}),
  careerAction("award","Attend a music award showcase",4,120,12,0,50000,"networking",8,500,{oneTime:true,requirement:g=>getLife(g).fans>=5000,requirementText:"5,000 fans"}),
  careerAction("mentor","Mentor an emerging artist",4,90,8,0,0,"teamwork",10,100,{oneTime:true}),
];
export function careerActionBlocker(game:GameState, action:CareerAction):string|null {
  const p=extendedMusicProgress(game);
  if(p.tier<action.minimumTier)return "Reach "+MUSIC_TIERS[action.minimumTier];
  if(action.specialization&&p.specialization!==action.specialization)return action.specialization+" branch";
  if(action.oneTime&&getLife(game).counts["career:"+action.id])return "Completed";
  if(action.requirement&&!action.requirement(game))return action.requirementText??"Requirements not met";
  if(game.health.energy<action.energy)return "Rest first";
  if(game.clock.remainingMinutes<action.minutes)return "Not enough time";
  if(game.moneyCents<action.cost)return "Not enough cash";
  return null;
}
export function runCareerAction(game:GameState,id:string):GameState {
  const action=CAREER_ACTIONS.find(a=>a.id===id);
  if(!action)throw new Error("Unknown music career event.");
  const blocked=careerActionBlocker(game,action);
  if(blocked)throw new Error(blocked);
  const specialist=action.specialization!==undefined;
  const next=applyCareerActivity(game,action.id,action.title,action.minutes,action.energy,action.cost,
    action.reward,action.skill,action.xp+(specialist?4:0));
  const life=getLife(next);
  return {...next,life:{...life,fans:life.fans+action.fans,memories:action.oneTime?[...life.memories,action.title]:life.memories}};
}
export function handleMusicCrisis(game:GameState,choice:"apologize"|"clarify"|"withdraw"):GameState {
  if(extendedMusicProgress(game).tier<3||getLife(game).counts["career:crisis"])throw new Error("No new crisis to resolve.");
  if(!["apologize","clarify","withdraw"].includes(choice))throw new Error("Choose a crisis response.");
  const details = {
    apologize:{title:"Apologize and make amends",cost:3000,fans:0,confidence:3,lesson:"Take responsibility and make repairs."},
    clarify:{title:"Clarify the cancelled performance",cost:0,fans:30,confidence:2,lesson:"Honest communication builds trust."},
    withdraw:{title:"Take a quiet break from publicity",cost:0,fans:-100,confidence:5,lesson:"Health matters more than publicity."},
  }[choice];
  const next=applyCareerActivity(game,"crisis",details.title,60,3,details.cost,0,"business",5);
  const life=getLife(next);
  return {...next,stats:{...next.stats,confidence:Math.min(100,next.stats.confidence+details.confidence)},
    life:{...life,fans:Math.max(0,life.fans+details.fans),lessons:[...life.lessons,details.lesson],memories:[...life.memories,details.title]}};
}
export function pivotCareer(game:GameState,target:"music"|"business"):GameState {
  const p=extendedMusicProgress(game);
  const life=getLife(game);
  if(target!== "music"&&target!=="business")throw new Error("Unknown career direction.");
  if(target===p.career)throw new Error("You are already on this career path.");
  if(p.tier<1)throw new Error("Reach your first pivot point at Busker.");
  const last=game.flags["career:lastPivot"];
  if(typeof last==="number"&&game.clock.day-last<7)throw new Error("Fresh Start is available seven in-game days after the last pivot.");
  const next=applyCareerActivity(game,"pivot","Retraining for "+target,120,8,1000,0,"business",4);
  const firstBusiness=target==="business"&&game.flags["career:businessStarted"]!==true;
  const transfer=firstBusiness?Math.floor(Math.min(50,(game.skills.networking??0)+(game.skills.marketing??0))/2):0;
  return {...next,skills:{...next.skills,business:(next.skills.business??0)+transfer},
    flags:{...next.flags,"career:activeRoad":target,"career:lastPivot":game.clock.day,
      "career:businessStarted":target==="business"||game.flags["career:businessStarted"]===true},
    life:{...getLife(next),direction:target,memories:[...life.memories,"Pivoted to "+target+"; music repertoire and progress remain available."]}};
}
export const LEGACY_PROJECTS = ["Iconic album","Independent label","Charity concert"] as const;
export function finishLegacyProject(game:GameState,project:typeof LEGACY_PROJECTS[number]):GameState {
  if(extendedMusicProgress(game).tier<5||extendedMusicProgress(game).capstone||!LEGACY_PROJECTS.includes(project))throw new Error("Complete Icon and choose one legacy project.");
  const cost=project==="Charity concert"?50000:100000;
  const next=applyCareerActivity(game,"legacy",project,240,20,cost,0,"teamwork",15);
  return {...next,flags:{...next.flags,"music:legacy":project,"music:highestTier":5},life:{...getLife(next),memories:[...getLife(next).memories,"Legacy: "+project]}};
}
