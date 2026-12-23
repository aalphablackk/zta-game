import type { PathNode } from "../../engine/pathLine";
import { pathCount } from "../../engine/pathLine";
import { getLife } from "../../engine/lifeState";
const count=(id:string,label:string,goal=1)=>({label,goal,value:(g:Parameters<typeof pathCount>[0])=>pathCount(g,id)});
export const LIFE_PATH: PathNode[] = [
 {id:"first-step",title:"First step",kind:"milestone",previous:[],requirements:[[{label:"Complete any activity",goal:1,value:g=>Object.values(getLife(g).counts).reduce((a,b)=>a+b,0)}]],story:"Your day, your choices.",mentor:"One small action is enough."},
 {id:"earn",title:"Earn your first money",kind:"milestone",previous:["first-step"],requirements:[[{label:"Income earned (cents)",goal:1,value:g=>getLife(g).ledger.filter(e=>e.wallet>0).reduce((a,e)=>a+e.wallet,0)}]],story:"Build a foothold.",mentor:"Every honest shift counts."},
 {id:"learn",title:"Learn something",kind:"milestone",previous:["earn"],requirements:[[{label:"Any skill XP",goal:5,value:g=>Object.values(g.skills).reduce((a,b)=>a+b,0)}]],story:"Try and learn.",mentor:"Practice is progress.",skill:"general-learning"},
 {id:"foundation",title:"A solid foundation",kind:"gate",previous:["learn"],requirements:[[{label:"Save $5 (cents)",goal:500,value:g=>getLife(g).savings},{label:"Complete two paid jobs",goal:2,value:g=>Object.entries(getLife(g).counts).filter(([k])=>k.startsWith("zero-job")).reduce((a,[,v])=>a+v,0)}]],story:"There is more than one way forward.",mentor:"Save or build reliability."},
 {id:"music-fork",title:"Choose music",kind:"fork",fork:"music",previous:["foundation"],requirements:[],story:"Explore creative work.",mentor:"Your path can be your own."},
 {id:"business-fork",title:"Choose business",kind:"fork",fork:"business",previous:["foundation"],requirements:[],story:"Build a small business.",mentor:"Choose how you make value."},
 {id:"creative",title:"Write your own song",kind:"milestone",fork:"music",previous:["music-fork"],requirements:[[count("write-song","Song draft")]],story:"Make something original.",mentor:"A draft is a real achievement.",skill:"songwriting"},
 {id:"stall",title:"Open your market stall",kind:"milestone",fork:"business",previous:["business-fork"],requirements:[[count("sell-stall","Stall shift")]],story:"Serve your first customers.",mentor:"Start small.",skill:"business"},
 {id:"rest",title:"Rest and reset",kind:"rest",previous:["first-step"],optional:true,requirements:[[{label:"Energy points",goal:80,value:g=>g.health.energy}]],story:"Make time for wellbeing.",mentor:"Rest is part of growth."},
 {id:"community",title:"Build a connection",kind:"side",previous:["first-step"],optional:true,requirements:[[{label:"Relationship strength",goal:10,value:g=>Math.max(0,...Object.values(getLife(g).relationships))}]],story:"Life is bigger than career.",mentor:"Relationships take care."}
];
