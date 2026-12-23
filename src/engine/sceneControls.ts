/** Family controls use integer values and explicit constraints; no UI-provided score is trusted. */
export type NumericControl={kind:"value"; min:number; max:number; targetMin:number; targetMax:number; label:string};
export type OrderControl={kind:"order"; items:readonly string[]; target:readonly number[]; memory?:boolean};
export type AllocationControl={kind:"allocation"; labels:readonly string[]; total:number; target:readonly number[]; tolerance:number};
export type SceneControl=NumericControl|OrderControl|AllocationControl;
export type ControlMove={value:number}|{ordering:readonly number[]}|{allocation:readonly number[]};

const controls: Record<string,SceneControl> = {
  "pattern-memory":{kind:"order",items:["Mix","Finish","Prepare"],target:[2,0,1],memory:true},
  "haggle":{kind:"value",min:0,max:100,targetMin:55,targetMax:65,label:"Fictional offer ($)"},
  "allocate-budget":{kind:"allocation",labels:["Essentials","Savings","Leisure"],total:100,target:[60,20,20],tolerance:5},
  "steady-trace":{kind:"order",items:["End","Middle","Start"],target:[2,1,0]},
  "stack-plan":{kind:"order",items:["Light parcel","Broad crate","Medium box"],target:[1,2,0]},
  "route-plan":{kind:"order",items:["Dropoff","Office","Pickup"],target:[2,0,1]},
  "mix-lab":{kind:"allocation",labels:["Lead","Accompaniment","Effects"],total:100,target:[50,30,20],tolerance:5},
  "pace-plan":{kind:"value",min:0,max:100,targetMin:40,targetMax:60,label:"Effort level"},
  "plate-spin":{kind:"allocation",labels:["Urgent tasks","Routine tasks","Recovery"],total:100,target:[50,30,20],tolerance:5},
};

export function sceneControl(id:string):SceneControl|undefined {return controls[id];}

export function scoreControl(control:SceneControl,move:ControlMove,assisted:boolean):number {
  if(control.kind==="value"&&"value" in move){
    if(!Number.isInteger(move.value)||move.value<control.min||move.value>control.max)throw new Error("Invalid value.");
    const margin=assisted?5:0;
    return move.value>=control.targetMin-margin&&move.value<=control.targetMax+margin?1:0;
  }
  if(control.kind==="order"&&"ordering" in move){
    if(move.ordering.length!==control.items.length||new Set(move.ordering).size!==move.ordering.length||
      move.ordering.some(i=>!Number.isInteger(i)||i<0||i>=control.items.length))throw new Error("Invalid ordering.");
    return move.ordering.filter((item,i)=>item===control.target[i]).length/control.target.length;
  }
  if(control.kind==="allocation"&&"allocation" in move){
    if(move.allocation.length!==control.target.length||move.allocation.some(n=>!Number.isInteger(n)||n<0||n>control.total)
      ||move.allocation.reduce((a,b)=>a+b,0)!==control.total)throw new Error("Allocate exactly the budget shown.");
    const tolerance=control.tolerance+(assisted?5:0);
    return move.allocation.filter((n,i)=>Math.abs(n-control.target[i])<=tolerance).length/control.target.length;
  }
  throw new Error("Use the matching challenge control.");
}
