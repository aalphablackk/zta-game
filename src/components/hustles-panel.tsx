"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { HUSTLE_PACKS } from "../content/packs/hustles";
import { buyCar, CAR_OPTIONS, getHustles, hustleProgress, practiceHustle, recoverHustle, runHustle, serviceCar } from "../engine/hustles";
import type { GameState } from "../engine/types";

type Props = { game: GameState; commit: (fn: (game: GameState) => GameState, note: string) => void };
const usd = (cents: number) => "$" + (cents / 100).toFixed(2);
export function HustlesPanel({ game, commit }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [choices, setChoices] = useState<number[]>([]);
  const h = getHustles(game);
  const current = selected ? hustleProgress(game, selected) : null;
  return <section className="zg-panel zg-section"><header className="zg-panel-head"><h2>Side challenges</h2><span>Always optional</span></header>
    <p>Compete in supervised activities, develop transferable skills, or choose free practice. Fees and payouts are fictional; rewards vary, and losses are possible.</p>
    {h.injuryDays > 0 && <p>Sports recovery: {h.injuryDays} day(s) until training resumes.</p>}
    <div className="zg-world-grid">{HUSTLE_PACKS.map(pack => {
      const {track} = hustleProgress(game, pack.id);
      return <button className="zg-world-card zg-panel" key={pack.id} aria-pressed={selected === pack.id} onClick={() => { setSelected(pack.id); setChoices([]); }}><img src={pack.art} alt=""/><div><strong>{pack.name}</strong><small>{track.stage}/{pack.stages.length} stages · {track.wins} wins</small></div></button>;
    })}</div>
    {current && <div>
      <h3>{current.pack.name}</h3><p>{current.pack.description}</p>
      <p>{current.pack.riskLabel}: {current.track.risk}% <progress max={100} value={current.track.risk} aria-label={current.pack.riskLabel}/></p>
      <p>{current.pack.skill} XP: {current.skill} · {current.track.sessions} attempts · {current.track.wins} qualifications</p>
      {current.track.result && <p role="status">{current.track.result}</p>}
      <ol>{current.pack.stages.map((stage, i) => <li key={stage.title}>{i < current.track.stage ? "✓ " : "○ "}{stage.title}</li>)}</ol>
      <p>{current.pack.alternative}</p>
      <button className="zg-secondary zg-wide" disabled={game.clock.remainingMinutes < current.pack.practice.minutes || game.health.energy < current.pack.practice.energy || (current.pack.id === "combat" && h.injuryDays > 0)} onClick={() => commit(g => practiceHustle(g, current.pack.id), "Practice completed.")}>{current.pack.practice.title} · {current.pack.practice.minutes}m</button>
      <button className="zg-secondary zg-wide" disabled={game.clock.remainingMinutes < 45} onClick={() => commit(g => recoverHustle(g, current.pack.id), "Recovery completed.")}>Recovery break · 45m</button>
      {current.pack.id === "racing" && <div><h3>Club garage</h3><p>{CAR_OPTIONS[h.carTier].label} · Service level {h.carUpgrade}</p>
        {h.carTier < 2 && <button className="zg-secondary zg-wide" disabled={game.moneyCents < CAR_OPTIONS[h.carTier + 1].cost || game.clock.remainingMinutes < 30} onClick={() => commit(g => buyCar(g, h.carTier + 1), "Car acquired.")}>Acquire {CAR_OPTIONS[h.carTier + 1].label} · {usd(CAR_OPTIONS[h.carTier + 1].cost)}</button>}
        <button className="zg-secondary zg-wide" disabled={h.carTier === 0 || h.carUpgrade >= h.carTier + 1 || game.moneyCents < 600 || game.clock.remainingMinutes < 45} onClick={() => commit(g => serviceCar(g), "Workshop service complete.")}>Workshop service · $6.00 · 45m</button>
      </div>}
      {current.track.stage < current.pack.stages.length && <div><h3>{current.stage.title}</h3><p>{current.stage.minutes} min · {current.stage.energy}% energy · entry {usd(current.stage.entry)} · potential payout {usd(current.stage.minReward)}–{usd(current.stage.maxReward)}</p>
        {current.blocked ? <p>{current.blocked}</p> : <>
          {choices.length < current.pack.challenge.length ? <>
            <p>{current.pack.challenge[choices.length].prompt}</p>
            {current.pack.challenge[choices.length].options.map((option, index) => <button key={option} className="zg-secondary zg-wide" onClick={() => setChoices(previous => [...previous, index])}>{option}</button>)}
          </> : <button className="zg-primary zg-wide" onClick={() => {commit(g => runHustle(g, current.pack.id, choices), "Session recorded.");setChoices([]);}}>Confirm session · {usd(current.stage.entry)}</button>}
        </>}
      </div>}
      <button className="zg-secondary zg-wide" onClick={() => { setSelected(null); setChoices([]); }}>Back · no time cost</button>
    </div>}
  </section>;
}
