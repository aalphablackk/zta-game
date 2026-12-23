import { TYPE_REPRESENTATIVES } from "./scene-type-representatives";
import { EXPANDED_SCENES } from "./scene-expansion";
import { LIFE_EVENTS, type ChoiceStep, type LifeEvent } from "./life-events";

export type MiniGameFamily = "timing" | "motion" | "reaction" | "conversation" | "puzzle" | "management" | "restore";
const families: Record<MiniGameFamily, number[]> = {
  timing: [2, 3, 10, 23, 25],
  motion: [1, 6, 22],
  reaction: [7],
  conversation: [5, 12, 13, 15],
  puzzle: [4, 9, 11, 14, 16, 17, 18, 19, 20, 21],
  management: [8, 24],
  restore: [26],
};
export const MINI_GAME_FAMILIES = Object.fromEntries(Object.entries(families).flatMap(([family, types]) =>
  types.map(id => ["MG-" + String(id).padStart(2, "0"), family as MiniGameFamily])
)) as Readonly<Record<string, MiniGameFamily>>;

const cue = (prompt: string, choices: string[], best: number): ChoiceStep => ({prompt, choices, best});
const moreEvents: readonly LifeEvent[] = [
  {id:"commute",source:"CM-02",title:"Missed the bus",minigame:"MG-01",art:"work",duration:30,energy:5,skill:"planning",lesson:"Leave a buffer and choose a safe route.",reward:0,fans:0,steps:[cue("The usual path is closed. Choose a route.",["Crowded path","Marked detour","Blocked path"],1),cue("The next marked crossing is ready.",["Use crossing","Rush across","Turn back blindly"],0),cue("A bus is about to depart.",["Wait safely","Chase into traffic","Block the road"],0)]},
  {id:"dinner-rush",source:"JB-01",title:"Dinner rush",minigame:"MG-08",art:"work",duration:90,energy:14,skill:"reliability",lesson:"Confirm urgent orders and communicate delays.",reward:1500,fans:0,steps:[cue("A hot order is ready and a fresh order arrives.",["Deliver the ready order","Ignore the ready order","Start all tasks"],0),cue("A customer flags an allergy.",["Guess ingredients","Check with the kitchen","Promise anything"],1),cue("The queue is growing.",["Leave without telling anyone","Rush unchecked","Ask a teammate for help"],2)]},
  {id:"stage-fright",source:"PF-01",title:"Stage fright",minigame:"MG-10",art:"rap",duration:30,energy:3,skill:"performance",lesson:"A calm warm-up can make the first note easier.",reward:0,fans:2,steps:[cue("Start with a comfortable breath.",["Rush","Take a pause","Push beyond comfort"],1),cue("Focus on the first beat.",["One cue at a time","Everything at once","Skip the cue"],0),cue("Ready to begin?",["Start calmly","Force speed","Hold your breath"],0)]},
  {id:"contract-talk",source:"RV-04",title:"Mentor's honest critique",minigame:"MG-13",art:"people",duration:45,energy:5,skill:"empathy",person:"Maya",lesson:"Useful feedback is specific, not personal.",reward:0,fans:0,steps:[cue("Your mentor suggests a narrower focus.",["Ask for an example","Dismiss it","Agree without listening"],0),cue("One point is unclear.",["Pretend you understand","Ask a question","Blame the mentor"],1),cue("Choose a next step.",["Give up","Make every change immediately","Try one improvement"],2)]},
  {id:"studio-failure",source:"PF-04",title:"Equipment glitch at rehearsal",minigame:"MG-09",art:"studio",duration:45,energy:8,skill:"music-production",lesson:"Use a safe fallback and ask qualified help.",reward:0,fans:2,steps:[cue("A fictional mixer indicator turns off.",["Open unknown live equipment","Stop and check the display","Ignore it"],1),cue("The signal diagram highlights a missing link.",["Choose the marked input","Choose random port","Force the connection"],0),cue("The safe reset is unavailable.",["Keep trying forever","Ask the sound technician","Continue without checking"],1)]},
  {id:"exam",source:"ST-01",title:"Study quiz",minigame:"MG-14",art:"room",duration:45,energy:5,skill:"general-learning",lesson:"Practice recall and explain your reasoning.",reward:0,fans:0,steps:[cue("A dozen means how many?",["10","12","20"],1),cue("Which is a renewable energy source?",["Coal","Solar","Petrol"],1),cue("Two groups of six make…",["8","12","36"],1)]},
  {id:"wallet",source:"MR-01",title:"Found a wallet",minigame:"MG-12",art:"people",duration:20,energy:2,skill:"empathy",lesson:"Protect privacy and seek appropriate help.",reward:0,fans:0,steps:[cue("A wallet lies on a café floor.",["Hand it to staff","Keep it","Post its contents"],0),cue("Someone claims it without identifying details.",["Ask staff to verify","Give it immediately","Share private details"],0),cue("Staff will log the item.",["Let staff manage it","Take the wallet back","Demand a reward"],0)]},
  {id:"calm-reset",source:"HL-01",title:"Quiet reset",minigame:"MG-26",art:"room",duration:20,energy:0,skill:"wellness",lesson:"Taking a break is part of progress.",reward:0,fans:0,steps:[cue("Take a comfortable seated pause.",["Ready"],0),cue("Notice how you feel without judging.",["Continue"],0),cue("Choose one gentle next step.",["Finish reset"],0)]},
  ...TYPE_REPRESENTATIVES
];
export const SCENE_LIBRARY: readonly LifeEvent[] = [...LIFE_EVENTS, ...moreEvents, ...EXPANDED_SCENES];
export function getScene(id: string): LifeEvent {
  const scene = SCENE_LIBRARY.find(event => event.id === id);
  if (!scene) throw new Error("Unknown scene.");
  return scene;
}
