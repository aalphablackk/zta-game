import type { LifeEvent } from "./life-events";

const scene=(id:string,title:string,source:string,minigame:string,art:string,skill:string,lesson:string,prompt:string,choices:string[],best:number):LifeEvent =>
  ({id,title,source,minigame,art,skill,lesson,duration:30,energy:4,reward:0,fans:0,steps:[{prompt,choices,best}]});

/** A representative scene for every documented type not already present in the original fifteen. */
export const TYPE_REPRESENTATIVES: readonly LifeEvent[] = [
  scene("sweet-spot", "Studio sweet spot", "PF-10","MG-03","studio","music-production","Stop at a calibrated level.","Choose the marked green zone.",["Before target","Inside target","After target"],1),
  scene("pattern-memory","Recipe memory","HM-02","MG-04","room","cooking","A checklist helps recall.","Recall the sequence: prepare, mix, finish.",["Prepare, mix, finish","Mix, prepare, finish","Finish, mix, prepare"],0),
  scene("spot-warning","Spot the suspicious message","HM-13","MG-11","room","digital-literacy","Verify unexpected requests independently.","Which message is suspicious?",["A calendar reminder you set","An unsolicited message asking for a password","A receipt for a purchase you made"],1),
  scene("haggle","Fictional supplier negotiation","BZ-02","MG-15","work","business","Keep the offer within a realistic margin.","The seller asks $80; your target is $55–65.",["$30","$60","$90"],1),
  scene("allocate-budget","Balance a grocery plan","HM-12","MG-16","room","budgeting","Reserve essentials and avoid overspending.","Allocate a $100 fictional budget: essentials $60, savings $20, leisure $20.",["60 / 20 / 20","20 / 60 / 20","80 / 30 / 20"],0),
  scene("steady-trace","Trace a design","PF-22","MG-17","studio","focus","Slow and steady work reduces errors.","Follow the marked path from start to finish.",["Start → middle → end","End → start → middle","Middle → end → start"],0),
  scene("stack-plan","Pack the stall","BZ-01","MG-18","work","planning","Place stable items at the base.","Stack broad crate, medium box, light parcel.",["Parcel, box, crate","Crate, box, parcel","Box, parcel, crate"],1),
  scene("route-plan","Plan a delivery","JB-02","MG-19","work","planning","Order stops around commitments.","Collect the parcel before dropoff; the office opens last.",["Office, dropoff, pickup","Pickup, dropoff, office","Dropoff, office, pickup"],1),
  scene("mix-lab","Mix a demo","PF-08","MG-20","studio","music-production","Balance parts to meet the intended mix.","Target levels: 50% lead, 30% accompaniment, 20% effects.",["50 / 30 / 20","100 / 100 / 100","30 / 20 / 50"],0),
  scene("clue-board","Review a surprising result","ST-04","MG-21","room","analysis","Check evidence before drawing conclusions.","A repeat measurement differs; the notes show a changed setting.",["Conclude without evidence","Verify the changed setting","Discard all notes"],1),
  scene("pace-plan","Plan a sustainable training pace","SP-03","MG-22","gym","fitness","Keep effort within a manageable range.","Choose a sustainable fictional effort of 40–60 out of 100.",["10","50","100"],1),
  scene("aim-practice","Practice target shots","SP-02","MG-23","gym","fitness","Aim calmly and use a controlled release.","Release within the marked target zone.",["Too early","In the zone","Too late"],1),
  scene("plate-spin","Plan a busy event","BZ-10","MG-24","work","planning","Keep urgent tasks and capacity balanced.","Allocate fictional effort: urgent 50, routine 30, rest 20.",["50 / 30 / 20","100 / 0 / 0","0 / 0 / 100"],0),
  scene("tune-dial","Tune rehearsal signal","PF-11","MG-25","studio","music-production","Lock onto the displayed stable signal.","Choose the marked signal band.",["Below signal","On signal","Above signal"],1),
];
