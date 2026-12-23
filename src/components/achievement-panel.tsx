"use client";
import { useState } from "react";
import { achievements, personalScorecard } from "../engine/achievements";
import type { GameState } from "../engine/types";

export function AchievementPanel({ game }: { game: GameState }) {
  const [shareNotice,setShareNotice]=useState("");
  const items = achievements(game);
  const score = personalScorecard(game);
  return <section className="zg-panel zg-section">
    <header className="zg-panel-head"><h2>Achievements</h2><span>{score.milestonesUnlocked}/{items.length}</span></header>
    <p>Your personal milestones are calculated from this simulated life. They are not a public or verified leaderboard.</p>
    <div className="zg-balance-grid">
      <div><small>Days completed</small><strong>{score.completedDays}</strong></div>
      <div><small>Total skill XP</small><strong>{score.totalSkillXp}</strong></div>
      <div><small>Financial assets</small><strong>{(score.financialAssetsCents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" })}</strong></div>
    </div>
    {items.map(item => <div key={item.id} className="zg-gate-row">
      <div><strong>{item.unlocked ? "✓ " : ""}{item.title}</strong><small>{item.description}</small></div>
      <progress max={item.target} value={Math.min(item.current, item.target)} aria-label={item.title + " progress"}/>
    </div>)}
    <button className="zg-secondary zg-wide" onClick={async()=>{
      const text="My local ZTA progress: "+score.completedDays+" days, "+score.totalSkillXp+" skill XP, "+score.milestonesUnlocked+" achievements. Fictional, unverified scorecard.";
      try{if(navigator.share)await navigator.share({title:"Zero to Alpha",text});else if(navigator.clipboard)await navigator.clipboard.writeText(text);else throw new Error("Sharing unavailable");setShareNotice("Scorecard prepared.");}catch{setShareNotice("Sharing unavailable or cancelled. No score was published.");}
    }}>Share personal milestones</button><p role="status">{shareNotice}</p>
    <p className="zg-note">Online rankings and friend visits require verified server-side progression and are not enabled.</p>
  </section>;
}
