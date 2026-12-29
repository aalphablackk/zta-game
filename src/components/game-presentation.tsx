/* Scene-first presentation; all outcomes are derived from authoritative game state. */
import { useState } from "react";
import type { GameState } from "../engine/types";
import { dayGuide } from "../engine/livingDay";
import { dayDuration } from "./day-review-panel";

export type GameIconName = "home" | "day" | "career" | "world" | "style" | "more" | "bed" | "desk" | "music" | "sofa" | "bolt" | "wallet" | "meal" | "arrow" | "close";

const paths: Record<GameIconName, string> = {
  home: "M3 11l9-8 9 8M5 10v11h5v-6h4v6h5V10",
  day: "M5 5h14v16H5zM8 3v4M16 3v4M5 10h14M8 14h3m2 0h3M8 17h3",
  career: "M4 19h16M6 15v-4M12 15V7M18 15V3",
  world: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M2 12h20M12 2c-5 5-5 15 0 20m0-20c5 5 5 15 0 20",
  style: "M9 7a3 3 0 1 1 5.3 1.9L12 11v1l9 5-1 3H4l-1-3 9-5",
  more: "M5 12h.1M12 12h.1M19 12h.1",
  bed: "M3 19V7m0 7h18v5M5 11h5V7H5zM10 11h8a3 3 0 0 1 3 3M3 17h18",
  desk: "M4 20v-8h16v8M3 12h18M8 9l7-7 3 3-7 7",
  music: "M9 18V6l12-3v12M9 18c0 3-6 4-6 1s6-4 6-1m12-3c0 3-6 4-6 1s6-4 6-1",
  sofa: "M6 10V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3M4 20v-4m16 4v-4M4 16h16a2 2 0 0 0 2-2v-3a2 2 0 0 0-4 0v1H6v-1a2 2 0 0 0-4 0v3a2 2 0 0 0 2 2",
  bolt: "M13 2L4 14h7l-1 8 10-13h-8z",
  wallet: "M4 6h15v15H4a2 2 0 0 1-2-2V6l15-4v4m2 5h3v6h-7a3 3 0 0 1 0-6zM16 14h.1",
  meal: "M3 3v6a3 3 0 0 0 6 0V3M6 3v18M18 3c-3 3-4 6-4 10h4v8",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  close: "M6 6l12 12M18 6 6 18",
};

export function GameIcon({name}: {name: GameIconName}) {
  return <svg aria-hidden="true" className="zg-game-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={name === "more" ? 3 : 1.8} strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}

export type Outcome = { title: string; changes: string[] };

export function gameOutcome(before: GameState, after: GameState, title: string): Outcome {
  const changes: string[] = [];
  const money = after.moneyCents - before.moneyCents;
  const energy = after.health.energy - before.health.energy;
  const elapsed = after.clock.minuteOfDay - before.clock.minuteOfDay;
  if (after.clock.day > before.clock.day) changes.push("Day " + after.clock.day);
  else if (elapsed > 0) changes.push(dayDuration(elapsed) + " passed");
  if (money) changes.push((money > 0 ? "+" : "−") + "$" + (Math.abs(money) / 100).toFixed(2));
  if (energy) changes.push((energy > 0 ? "+" : "−") + Math.abs(energy) + "% energy");
  const xp = Object.entries(after.skills).reduce((sum, [skill, value]) => sum + Math.max(0, value - (before.skills[skill] ?? 0)), 0);
  if (xp) changes.push("+" + xp + " skill XP");
  const confidence = after.stats.confidence - before.stats.confidence;
  if (confidence) changes.push((confidence > 0 ? "+" : "−") + Math.abs(confidence) + " confidence");
  return {title, changes};
}

export function StoryPrompt({game}: {game: GameState}) {
  const guide = dayGuide(game);
  const person = game.identity.displayName;
  const story = game.health.energy < 20 ? person + " is running low on energy."
    : game.clock.remainingMinutes <= 480 ? "The day is winding down. Time to decide how to finish."
    : game.completedActivities.length === 0 && game.clock.day === 1 ? "A new life, an empty wallet, and a city full of possibility."
    : guide.done === 3 ? "You made time for work, care and people. What comes next is up to you."
    : guide.goals[0].done ? "You've made a start. There's more to life than earning."
    : "A fresh day awaits. Make it your own.";
  return <div className="zg-story-prompt">
    <div className="zg-story-copy"><small>CHAPTER · DAY {game.clock.day}</small><h2>{guide.chapter}</h2><p>{story}</p></div>
    <div className="zg-life-stars" aria-label={guide.done + " of 3 optional life moments"}>
      {guide.goals.map(goal => <span key={goal.id} className={goal.done ? "complete" : ""} title={goal.label}>{goal.done ? "✓" : "◇"}</span>)}
    </div>
  </div>;
}

export function GameToast({outcome, error, dismiss}: {outcome: Outcome | null; error: string; dismiss: () => void}) {
  if (!outcome && !error) return null;
  return <aside className={"zg-game-toast" + (error ? " zg-game-toast-error" : "")}>
    <div role={error ? "alert" : "status"}>
      <small>{error ? "Cannot do that yet" : "Your story continues"}</small>
      <strong>{error || outcome?.title}</strong>
      {!error && outcome?.changes.length ? <div className="zg-outcome-tags">{outcome.changes.map(change => <span key={change}>{change}</span>)}</div> : null}
    </div>
    <button type="button" aria-label="Dismiss feedback" onClick={dismiss}><GameIcon name="close"/></button>
  </aside>;
}

type ShiftStep = { prompt: string; choices: [string, string]; correct: number; result: string };
const shifts: Record<string, ShiftStep[]> = {
  "zero-job-errand": [
    {prompt:"Your first errand: someone needs a delivery before noon.",choices:["Check the address","Guess the destination"],correct:0,result:"You know where to go."},
    {prompt:"A busy crossing is ahead. How do you get there?",choices:["Rush through","Use the marked crossing"],correct:1,result:"You arrive safely."},
    {prompt:"The recipient is waiting. What do you do?",choices:["Confirm the delivery","Leave the package anywhere"],correct:0,result:"The errand is complete."},
  ],
  "zero-job-cleanup": [
    {prompt:"The area is busy. A teammate points out the first safe task.",choices:["Start where directed","Move heavy items alone"],correct:0,result:"You make a safe start."},
    {prompt:"A sharp item needs special handling.",choices:["Pick it up barehanded","Ask the supervisor"],correct:1,result:"The supervisor helps."},
    {prompt:"The area looks clear. What's next?",choices:["Check in with the team","Leave without checking"],correct:0,result:"The team finishes together."},
  ],
  "zero-job-helper": [
    {prompt:"Guests will arrive soon. The organiser asks for a clear layout.",choices:["Confirm the setup plan","Move chairs at random"],correct:0,result:"You know the plan."},
    {prompt:"The walkway is blocked.",choices:["Ignore it","Clear the walkway safely"],correct:1,result:"Guests can move freely."},
    {prompt:"The event is ready to begin.",choices:["Tell the organiser","Leave without a word"],correct:0,result:"The organiser appreciates the help."},
  ],
};

/** Optional playable scene; the authoritative job engine still resolves the same reward/time. */
export function ShiftMoment({jobId, label, ready, onComplete}: {jobId:string; label:string; ready:boolean; onComplete:()=>void}) {
  const steps=shifts[jobId] ?? [];
  const [step, setStep]=useState(0);
  const [reply, setReply]=useState("");
  const current=steps[step];
  if (!ready) return <p>Rest or choose another activity before taking this shift.</p>;
  return <div className="zg-shift-moment">
    {current ? <>
      <div className="zg-round-track"><strong>Task {step+1} / {steps.length}</strong><div>{steps.map((_,i)=><span key={i} className={i<step?"done":i===step?"active":""}/>)}</div></div>
      <h3>{current.prompt}</h3>
      <div className="zg-shift-choices">{current.choices.map((choice,index)=><button className="zg-secondary" key={choice} type="button" onClick={()=>{
        if(index!==current.correct){setReply("Try another approach.");return;}
        setReply(current.result);setStep(old=>old+1);
      }}>{choice}</button>)}</div>
      {reply && <p role="status">{reply}</p>}
      <button className="zg-secondary zg-wide" onClick={onComplete}>Complete shift directly · {label}</button>
    </> : <><h3>All done. Time to collect your pay.</h3>{reply&&<p role="status">{reply}</p>}<button className="zg-primary zg-wide" onClick={onComplete}>Complete shift · {label}</button></>}
    <small>Optional practice. Only completing the shift spends time and grants its listed reward.</small>
  </div>;
}
