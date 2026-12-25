"use client";
import { useState } from "react";
import { claimDailyQuests, legacyPreview, questProgress, startSuccessor } from "../engine/legacy";
import type { AvatarBase, GameState } from "../engine/types";
type Props = { game: GameState; commit: (fn: (game: GameState) => GameState, note: string) => void };

export function DailyQuestsPanel({ game, commit }: Props) {
  const progress = questProgress(game);
  return <section className="zg-panel zg-section">
    <header className="zg-panel-head"><h2>Optional daily goals</h2><span>{progress.completedDays} days completed</span></header>
    <p>Choose goals at your own pace. Missing a day never costs progress.</p>
    {progress.quests.map(quest => <p key={quest.id}>{quest.done ? "✓ " : "○ "}{quest.title}</p>)}
    <p>Personal best: {progress.bestStreak} consecutive days</p>
    <button className="zg-secondary zg-wide" disabled={progress.claimedToday || !progress.quests.every(q => q.done)}
      onClick={() => commit(claimDailyQuests, "Daily goals recognised. +2 Insight XP.")}>
      {progress.claimedToday ? "Recognised today" : "Recognise today's goals · +2 Insight XP"}
    </button>
  </section>;
}

export function LegacyPanel({ game, commit }: Props) {
  const [name, setName] = useState("");
  const [base, setBase] = useState<AvatarBase>("male");
  const [confirm, setConfirm] = useState(false);
  const preview = legacyPreview(game);
  return <section className="zg-panel zg-section">
    <header className="zg-panel-head"><h2>Generational legacy</h2><span>Generation {preview.generation}</span></header>
    <p>{preview.completedDays} completed days · {Number(game.flags["legacy.points"] ?? 0)} legacy points</p>
    {game.flags["legacy.previousName"] && <p>Inherited from {String(game.flags["legacy.previousName"])}.</p>}
    <p>After 30 personal days you may voluntarily begin a successor&apos;s life. No automatic retirement, death, or loss is applied.</p>
    {preview.eligible && <form onSubmit={e => {
      e.preventDefault();
      commit(g => startSuccessor(g, { displayName: name, avatarBase: base, confirmed: confirm }), "A new generation begins.");
      setConfirm(false);
    }}>
      <h3>Plan a successor</h3>
      <p>Inherits {(preview.inheritedCents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" })}, {Object.keys(preview.skills).length} reduced skills, {Object.keys(preview.relationships).length} reduced connections, and {preview.earnedLegacyPoints} new legacy points.</p>
      <label htmlFor="successor-name">Successor name</label><input id="successor-name" required value={name} maxLength={24} onChange={e => setName(e.target.value)}/>
      <label htmlFor="successor-base">Avatar</label><select id="successor-base" value={base} onChange={e => setBase(e.target.value as AvatarBase)}><option value="male">Male</option><option value="female">Female</option></select>
      <p>Download a backup first if you want to keep playing this life later. This handoff starts a fresh personal calendar and calculates the previewed inheritance from current fictional holdings and furniture resale values.</p>
      <label><input type="checkbox" checked={confirm} onChange={e => setConfirm(e.target.checked)}/> I choose this new generation.</label>
      <button className="zg-primary zg-wide" disabled={!confirm || !name.trim()}>Begin successor&apos;s life</button>
    </form>}
  </section>;
}
