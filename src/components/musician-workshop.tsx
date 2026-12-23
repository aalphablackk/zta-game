import type { GameState } from "../engine/types";
import { getLife } from "../engine/lifeState";
import { mentorAdvice, musicReadiness, polishSong, runWorkshopAction, WORKSHOP_ACTIONS, workshopBlocker } from "../engine/musicianWorkshop";

type Props = { game: GameState; commit: (fn: (current: GameState) => GameState, note: string) => void };
const dollars = (cents: number) => "$" + (cents / 100).toFixed(2);

export function MusicianWorkshop({ game, commit }: Props) {
  const life = getLife(game);
  const readiness = musicReadiness(game);
  return <section className="zg-panel zg-section">
    <header className="zg-panel-head"><h2>Musician workshop</h2><span>{Math.round(readiness.score * 100)}% ready</span></header>
    <progress max={1} value={readiness.score} aria-label="Music performance readiness"/>
    <p className="zg-note">{mentorAdvice(game)}</p>
    <details>
      <summary>Practice, gear and promotion</summary>
      {WORKSHOP_ACTIONS.map(action => {
        const blocked = workshopBlocker(game, action);
        return <div className="zg-release" key={action.id}>
          <div><strong>{action.title}</strong><small>{action.durationMinutes} min · {action.energyCost}% energy · +{action.skillXp} XP
            {action.moneyCostCents ? " · " + dollars(action.moneyCostCents) : ""}
            {action.moneyRewardCents ? " · earn " + dollars(action.moneyRewardCents) : ""}
            {action.audienceGain ? " · audience growth" : ""}
          </small></div>
          <button className="zg-secondary" disabled={!!blocked}
            onClick={() => commit(g => runWorkshopAction(g, action.id), action.title + " completed.")}>{blocked ?? "Start"}</button>
        </div>;
      })}
    </details>
    {life.songs.some(s => s.status === "draft") && <details>
      <summary>Polish your unreleased songs</summary>
      {life.songs.filter(s => s.status === "draft").map(song => <div className="zg-release" key={song.id}>
        <div><strong>{song.title}</strong><small>Quality {song.quality}/100 · 75 minutes per session</small></div>
        <div className="zg-money-actions">
          {(["co-write", "produce"] as const).map(method => {
            const count = life.counts["workshop:" + method + ":" + song.id] ?? 0;
            return <button className="zg-secondary" key={method} disabled={count >= 3 || song.quality >= 100 || game.clock.remainingMinutes < 75 || game.health.energy < 10 || (method === "produce" && game.flags["music:gear:microphone"] !== true && game.moneyCents < 500)}
              onClick={() => commit(g => polishSong(g, song.id, method), "Track quality improved.")}>
              {method === "co-write" ? "Co-write" : game.flags["music:gear:microphone"] === true ? "Produce" : "Produce · $5"} ({count}/3)
            </button>;
          })}
        </div>
      </div>)}
    </details>}
  </section>;
}
