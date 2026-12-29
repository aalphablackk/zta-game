import { reviewDay } from "../engine/dayReview";
import { getLife } from "../engine/lifeState";
import type { GameState } from "../engine/types";

export const dayDuration = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h}h${m ? " " + m + "m" : ""}` : `${m}m`;
};

const usd = (cents: number) => "$" + (cents / 100).toFixed(2);

export function DayReviewPanel({
  game, sleep, onSleep, onEnd, onKeepPlaying,
}: {
  game: GameState; sleep: number; onSleep: (minutes: number) => void;
  onEnd: () => void; onKeepPlaying: () => void;
}) {
  const review = reviewDay(game, sleep);
  const presets = [
    { label: "6h", minutes: 360 },
    { label: "8h", minutes: 480 },
    { label: "10h", minutes: 600 },
  ].filter(preset => preset.minutes <= review.remainingMinutes);
  const shortfall = review.belowTargetMinutes;
  return <section className="zg-panel zg-section zg-day-review" aria-labelledby="zg-day-review-heading">
    <header className="zg-panel-head">
      <h2 id="zg-day-review-heading">Rest for tomorrow</h2><span>Day {game.clock.day} · lights out</span>
    </header>
    <p>Settle in for the night. You have {dayDuration(review.remainingMinutes)} left in your day.</p>
    <details className="zg-game-details"><summary>Open today&apos;s journal</summary>
    <div className="zg-day-balance">
      <div><small>Used today</small><strong>{dayDuration(review.activeMinutes)}</strong></div>
      <div><small>Time left</small><strong>{dayDuration(review.remainingMinutes)}</strong></div>
      <div><small>Activity earnings</small><strong>{usd(review.earnedCents)}</strong></div>
      <div><small>Activity spending</small><strong>{usd(review.spentCents)}</strong></div>
    </div>
    <div className="zg-day-budget" role="img" aria-label={`24 hours: ${dayDuration(review.activeMinutes)} used, ${dayDuration(review.sleepMinutes)} sleep, ${dayDuration(review.unallocatedMinutes)} unused`}>
      <span style={{ width: `${review.activeMinutes / 1440 * 100}%` }} className="zg-day-budget-used"/>
      <span style={{ width: `${review.sleepMinutes / 1440 * 100}%` }} className="zg-day-budget-sleep"/>
      <span style={{ width: `${review.unallocatedMinutes / 1440 * 100}%` }} className="zg-day-budget-unused"/>
    </div>
    <div className="zg-day-legend"><span>● Used</span><span>● Sleep</span><span>● Unused</span></div>
    {review.activities > 0 && <ul className="zg-day-activity" aria-label="Time by activity type">
      {review.time.filter(category => category.minutes > 0).map(category =>
        <li key={category.id}><span>{category.label}</span><strong>{dayDuration(category.minutes)}</strong></li>)}
    </ul>}
    </details>
    <label htmlFor="zg-sleep">Sleep duration (minutes)</label>
    <div className="zg-day-presets" aria-label="Sleep presets">
      {presets.map(preset => <button key={preset.minutes} className="zg-secondary" type="button"
        aria-pressed={review.sleepMinutes === preset.minutes} onClick={() => onSleep(preset.minutes)}>{preset.label}</button>)}
      <button className="zg-secondary" type="button" aria-pressed={review.sleepMinutes === review.remainingMinutes}
        onClick={() => onSleep(review.remainingMinutes)}>All time left</button>
    </div>
    <input id="zg-sleep" type="number" min={0} max={review.remainingMinutes} step={1} value={review.sleepMinutes}
      onChange={event => onSleep(reviewDay(game, Number(event.target.value)).sleepMinutes)}/>
    <div aria-live="polite" className="zg-day-preview">
      <h3>After {dayDuration(review.sleepMinutes)} of sleep</h3>
      <div className="zg-day-balance">
        <div><small>Energy</small><strong>{review.afterSleep.energy}%</strong><small>Now {game.health.energy}%</small></div>
        <div><small>Fatigue</small><strong>{review.afterSleep.fatigue}%</strong><small>Now {game.health.fatigue}%</small></div>
        <div><small>Sleep debt</small><strong>{dayDuration(review.afterSleep.sleepDebtMinutes)}</strong><small>Now {dayDuration(game.health.sleepDebtMinutes)}</small></div>
        <div><small>Unused time</small><strong>{dayDuration(review.unallocatedMinutes)}</strong><small>Does not carry over</small></div>
      </div>
      {review.housingBonus > 0 && <p>Prepaid housing includes an overnight energy benefit of up to {review.housingBonus}%.</p>}
      {shortfall > 0 && <p className="zg-day-warning">You are {dayDuration(shortfall)} below your 8-hour sleep target. Ending now adds that time to your sleep debt. You may still choose to proceed.</p>}
      {review.remainingMinutes === 0 && <p>There is no time left today. End the day to begin a fresh 24-hour budget.</p>}
    </div>
    <p>Tomorrow waits for your choice. Sleeping restores your energy; any unused time stays behind.</p>
    <button className="zg-primary zg-wide" onClick={onEnd}>End day &amp; sleep →</button>
    <button className="zg-secondary zg-wide" onClick={onKeepPlaying}>Keep playing today</button>
  </section>;
}

export function YesterdayReview({ game }: { game: GameState }) {
  if (game.clock.minuteOfDay !== 0 || game.clock.day < 2) return null;
  const recent = getLife(game).summaries.at(-1);
  if (!recent || recent.day !== game.clock.day - 1) return null;
  return <div className="zg-yesterday" aria-label="Previous day recap">
    <strong>Yesterday · Day {recent.day}</strong>
    <p>{dayDuration(recent.minutes)} active · {usd(recent.wallet)} closing wallet before overnight settlement.</p>
    <small>A new 24-hour budget is ready. Energy: {game.health.energy}%.</small>
  </div>;
}
