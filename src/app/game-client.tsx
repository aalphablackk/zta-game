"use client";

/* The game art uses transparent sprites; native image elements preserve their
   intrinsic proportions and avoid a canvas/accessibility fallback mismatch. */
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { createInitialState } from "../engine/state";
import { formatGameTime } from "../engine/calendar";
import { HOME_OBJECTS, getHomeObject, interactWithHome } from "../engine/home";
import { loadGame, serializeGame } from "../engine/save";
import { readLocalSave, writeLocalSave, clearLocalSave } from "../lib/local-save";
import { STARTER_TOPS, changeAvatarBase } from "../engine/character";
import type { AvatarBase, GameState, Pronouns } from "../engine/types";
import { endDay } from "../engine/dayTransition";
import { reviewDay } from "../engine/dayReview";
import { DayReviewPanel, YesterdayReview, dayDuration } from "../components/day-review-panel";
import { performActivity } from "../engine/activity";
import { getZeroJobs } from "../engine/zeroJobs";
import { PLAYER_BASE_ASSETS, HOME_SCENE_ASSETS } from "../content/assets";
import { HUB_ROOM, HUB_STUDIO, HUB_WORK, hubAvatar } from "../content/hub-art";
import { LifeSystemsPanel, InvestmentPanel } from "../components/life-systems-panel";
import { HustlesPanel } from "../components/hustles-panel";
import { DailyQuestsPanel, LegacyPanel } from "../components/legacy-panel";
import { CareerExpansion } from "../components/career-expansion";
import { AchievementPanel } from "../components/achievement-panel";
import { InstallAppPanel } from "../components/pwa-controls";
import { PathLine } from "../components/path-line";
import { SceneLibrary } from "../components/scene-library";
import { CareerProgress, MoneyPanel } from "../components/world-play";
import { getLife } from "../engine/lifeState";
import { getMusicProgress } from "../engine/musicCareer";
import { LivingDayPanel, TownPanel, FurnishingsPanel, HomeStatus } from "../components/living-day-panel";
import { CAREER_PACKS, packProgress } from "../engine/careerPacks";
import { HOUSING } from "../content/life-systems";
import "./life-game.css";


const NAV = [
  { id: "home", title: "Home", icon: "⌂" },
  { id: "day", title: "Day", icon: "▦" },
  { id: "career", title: "Career", icon: "↗" },
  { id: "world", title: "World", icon: "◎" },
  { id: "style", title: "Style", icon: "♧" },
  { id: "more", title: "More", icon: "⋯" },
] as const;
type View = (typeof NAV)[number]["id"];
const OBJECT_ICONS: Record<string, string> = { "bed-01": "☾", "wardrobe-01": "♧", "desk-01": "✎", "computer-01": "♫", "sofa-01": "☕" };
const HOTSPOTS: Record<string, { left: string; top: string }> = {
  "bed-01": { left: "12%", top: "59%" },
  "wardrobe-01": { left: "89%", top: "32%" },
  "desk-01": { left: "60%", top: "49%" },
  "computer-01": { left: "68%", top: "36%" },
  "sofa-01": { left: "87%", top: "65%" },
};

const currency = (cents: number) => "$" + (cents / 100).toFixed(2);
const duration = (minutes: number) => (minutes >= 60 ? Math.floor(minutes / 60) + "h " : "") + (minutes % 60) + "m";
const formatSkill = (id: string) => id.replaceAll("-", " ");
const clamp = (n: number) => Math.max(0, Math.min(100, n));

function Character({ base, top, className = "" }: { base: AvatarBase; top?: string; className?: string }) {
  return <img className={className} src={hubAvatar(base, top)} alt={base === "male" ? "Male character" : "Female character"} draggable={false}
    onError={event => { if (!event.currentTarget.src.endsWith(PLAYER_BASE_ASSETS[base])) event.currentTarget.src = PLAYER_BASE_ASSETS[base]; }} />;
}
function Brand() {
  return <div className="zg-brand"><strong>ZTA<span>.</span></strong><small>ZERO TO ALPHA</small></div>;
}
function Meter({ label, value, color }: { label: string; value: number; color: string }) {
  return <div className="zg-meter"><span>{label}</span><div className="zg-meter-track"><i style={{ width: clamp(value) + "%", background: color }} /></div><strong>{value}%</strong></div>;
}
function DayPlan({ game, open, label = "View day" }: { game: GameState; open: () => void; label?: string }) {
  const recent = game.completedActivities.slice(-4);
  return <section className="zg-panel zg-plan">
    <header className="zg-panel-head"><h2><span className="zg-gold">◷</span> Today&apos;s plan</h2><span>24h</span></header>
    <div className="zg-time"><strong>{duration(game.clock.remainingMinutes)}</strong><small>remaining</small></div>
    <div className="zg-meter-track"><i style={{ width: (game.clock.minuteOfDay / 1440 * 100) + "%", background: "var(--zg-gold)" }} /></div>
    <div className="zg-timeline">
      {recent.map((item, index) => <div key={item.id + index}><span>{formatGameTime(item.startedAtMinute)}</span><i className="zg-done">✓</i><strong>{item.title}</strong><small>{duration(item.durationMinutes)}</small></div>)}
      <div className="zg-now"><span>{formatGameTime(game.clock.minuteOfDay)}</span><i>•</i><strong>Choose your next move</strong></div>
    </div>
    <button className="zg-secondary zg-wide" onClick={open}>{label} <span>→</span></button>
  </section>;
}

export default function GameClient() {
  const [game, setGame] = useState<GameState | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [displayName, setDisplayName] = useState("Alex");
  const [pronouns, setPronouns] = useState<Pronouns | null>(null);
  const [avatarBase, setAvatarBase] = useState<AvatarBase>("male");
  const [view, setView] = useState<View>("home");
  const [worldMode, setWorldMode] = useState<"browse" | "town" | "scene">("browse");
  const [selectedId, setSelectedId] = useState("bed-01");
  const [selectedActionId, setSelectedActionId] = useState<string | null>(null);
  const [jobId, setJobId] = useState("");
  const [sleep, setSleep] = useState(480);
  const [musicScene, setMusicScene] = useState(false);
  const [beatIndex, setBeatIndex] = useState(0);
  const [beatHint, setBeatHint] = useState("");
  const [saveStatus, setSaveStatus] = useState<"saved" | "error">("saved");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const saved = readLocalSave(window.localStorage);
        if (saved.kind === "current" || saved.kind === "recovered") setGame(saved.game);
        if (saved.kind === "recovered") setMessage("Recovered your previous valid save. Review your progress before continuing.");
        if (saved.kind === "corrupt") setError("No valid local save could be recovered. Restore a downloaded backup, if you have one.");
      }
      catch { setError("Your previous save could not be loaded. Starting a new game will replace it."); }
      setHydrated(true);
    });
    return () => { active = false; };
  }, []);
  useEffect(() => {
    if (!hydrated || !game) return;
    try { writeLocalSave(window.localStorage, game); queueMicrotask(() => setSaveStatus("saved")); }
    catch { queueMicrotask(() => { setSaveStatus("error"); setError("Autosave is unavailable. Export a backup before leaving."); }); }
  }, [game, hydrated]);

  function clearFeedback() { setMessage(""); setError(""); setSelectedActionId(null); }
  function navigate(next: View) { setView(next); setWorldMode("browse"); setJobId(""); setMusicScene(false); if (next === "home" && selectedId === "wardrobe-01") setSelectedId("bed-01"); clearFeedback(); window.scrollTo(0, 0); if (window.location.hash.startsWith("#career-")) window.history.replaceState(null, "", window.location.pathname + window.location.search); }
  function selectObject(id: string) { setMusicScene(false); setSelectedId(id); clearFeedback(); if (id === "wardrobe-01") setView("style"); }
  function openMusic() { setSelectedId("computer-01"); setSelectedActionId("create-music"); setBeatIndex(0); setBeatHint(""); setMusicScene(true); setError(""); setMessage(""); }
  function closeMusic() { setMusicScene(false); clearFeedback(); }
  function chooseBeat(beat: string) {
    const pattern = ["Kick", "Snare", "Kick"];
    if (beat === pattern[beatIndex]) { setBeatIndex(index => index + 1); setBeatHint(""); }
    else { setBeatIndex(0); setBeatHint("Try the pattern again."); }
  }
  function startNewGame(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      setGame(createInitialState({ displayName, avatarBase, pronouns, seed: Math.floor(Math.random() * 2_147_483_647) }));
      setView("home"); setSelectedId("bed-01"); clearFeedback();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not create your character."); }
  }
  function performAction(actionId: string) {
    if (!game) return;
    try {
      const action = getHomeObject(game, selectedId).definition.actions.find(item => item.id === actionId);
      setGame(interactWithHome(game, selectedId, actionId));
      setMusicScene(false); clearFeedback(); setMessage((action?.label ?? "Activity") + " completed.");
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to complete this activity."); }
  }
  function workJob(id: string) {
    if (!game) return;
    const job = getZeroJobs().find(item => item.id === id);
    if (!job) return;
    try { setGame(performActivity(game, job).state); setJobId(""); clearFeedback(); setMessage(job.title + " completed. Earned " + currency(job.moneyRewardCents) + "."); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to complete the job."); }
  }
  function finishDay() {
    if (!game) return;
    const review = reviewDay(game, sleep);
    const minutes = review.sleepMinutes;
    const warning = review.belowTargetMinutes > 0 ? " This adds " + dayDuration(review.belowTargetMinutes) + " of sleep debt." : "";
    if (!window.confirm("End Day " + game.clock.day + " with " + dayDuration(minutes) + " of sleep? " + dayDuration(review.unallocatedMinutes) + " of unused time will be discarded." + warning)) return;
    try { setGame(endDay(game, { transitionId: `day-${game.clock.day}`, sleepMinutes: minutes, sleepQuality: 1 })); navigate("home"); setSleep(480); setMessage("Day " + (game.clock.day + 1) + " begins. You have a fresh 24-hour budget."); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to end the day."); }
  }
  function changeTop(top: (typeof STARTER_TOPS)[number]) {
    if (!game) return;
    setGame({ ...game, identity: { ...game.identity, appearance: { ...game.identity.appearance, equipped: { ...game.identity.appearance.equipped, tops: top } } } });
    setMessage("Look saved."); setError("");
  }
  function commitLife(fn:(current:GameState)=>GameState,note:string) {
    if(!game)return;
    try {setGame(fn(game));setMessage(note);setError("");}
    catch(reason){setError(reason instanceof Error?reason.message:"Unable to complete action.");setMessage("");}
  }
  async function importSave(file:File) {
    try {if(file.size>10_000_000)throw new Error("Save file is too large.");const next=loadGame(await file.text());if(!window.confirm("Replace the current local save with this backup?"))return;setGame(next);navigate("home");setMessage("Backup restored.");}
    catch(reason){setError(reason instanceof Error?reason.message:"Invalid backup.");}
  }
  function exportSave() {
    if (!game) return;
    const url = URL.createObjectURL(new Blob([serializeGame(game)], { type: "application/json" }));
    const link = document.createElement("a"); link.href = url; link.download = "zta-save.json"; link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function resetGame() {
    if (!window.confirm("Start a new life? This replaces the saved game on this device.")) return;
    try { clearLocalSave(window.localStorage); setGame(null); setView("home"); setSelectedId("bed-01"); clearFeedback(); setSaveStatus("saved"); }
    catch { setError("Could not clear the local save. Your current game has not been reset."); }
  }

  if (!hydrated) return <main className="zg-loading" aria-live="polite"><Brand/><p>Preparing your world…</p></main>;
  if (!game) return <main className="zg-create">
    <header><Brand/></header>
    <div className="zg-create-body">
      <section className="zg-create-art"><div className="zg-create-character"><Character base={avatarBase} top={avatarBase === "female" ? STARTER_TOPS[1] : STARTER_TOPS[0]}/></div><div><h1>Every life starts<br/>somewhere.</h1><p>Build yours.</p></div></section>
      <form className="zg-create-form zg-panel" onSubmit={startNewGame}>
        <h1>Create your character</h1><p>Start your journey from zero to alpha.</p>
        <div className="zg-avatar-choices">{(["male","female"] as const).map(base => <button key={base} type="button" aria-pressed={avatarBase === base} onClick={() => setAvatarBase(base)}><Character base={base} top={base === "female" ? STARTER_TOPS[1] : STARTER_TOPS[0]}/><strong>{base === "male" ? "Male" : "Female"}</strong></button>)}</div>
        <label htmlFor="zg-name">Your name</label><input id="zg-name" value={displayName} maxLength={24} required onChange={event => setDisplayName(event.target.value)} />
        <label htmlFor="zg-pronouns">Pronouns (optional)</label><select id="zg-pronouns" value={pronouns??""} onChange={e=>setPronouns((e.target.value||null) as Pronouns|null)}><option value="">Not specified</option><option>he/him</option><option>she/her</option><option>they/them</option></select>
        <button className="zg-primary zg-wide" type="submit">Begin your life <span>→</span></button>
        {error && <p role="alert" className="zg-error">{error}</p>}
        <label htmlFor="restore-start-save">Restore an existing backup</label>
        <input id="restore-start-save" type="file" accept=".json,application/json" onChange={e=>{const file=e.target.files?.[0];if(file)void importSave(file);e.currentTarget.value="";}}/>
      </form>
    </div>
  </main>;

  const base = game.identity.appearance.avatarBase;
  const object = game.home.objects.find(item => item.id === selectedId);
  const selected = object ? HOME_OBJECTS[object.definitionId] : undefined;
  const action = selected?.actions.find(item => item.id === selectedActionId);
  const job = getZeroJobs().find(item => item.id === jobId);
  const currentTop = game.identity.appearance.equipped.tops;
  const active = CAREER_PACKS.find(pack => game.flags.packActive === pack.id);
  const activeProgress = active ? packProgress(game, active.id) : null;
  const musicXp = active ? (game.skills[active.skill] ?? 0) : (game.skills["music-production"] ?? 0);
  const musicProgress=getMusicProgress(game);
  const life=getLife(game);
  const recent = game.completedActivities.slice().reverse();

  return <main className="zg-shell">
    <header className="zg-header">
      <Brand/>
      <div className="zg-hud" aria-label="Your life status">
        <div className="zg-chip zg-calendar"><span>▦</span><strong>Day {game.clock.day}</strong><small>{formatGameTime(game.clock.minuteOfDay)}</small></div>
        <div className="zg-chip zg-energy"><span>⚡</span><small>Energy</small><strong>{game.health.energy}%</strong></div>
        <div className="zg-chip zg-wallet"><span>$</span><strong>{currency(game.moneyCents)}</strong></div>
      </div>
      <button className="zg-profile" onClick={() => navigate("more")} aria-label="Open profile"><span><Character base={base} top={currentTop}/></span><strong>{game.identity.displayName}</strong></button>
    </header>

    {view === "home" && musicScene && <div className="zg-context">
      <section className="zg-context-art" style={{backgroundImage:`url(${HUB_STUDIO})`}}>
        <Character base={base} top={currentTop}/>
        <div className="zg-context-title"><span className="zg-gold">♫</span><div><h1>Music practice</h1><p>Studio session · +6 music XP</p></div></div>
      </section>
      <section className="zg-panel zg-context-controls"><h2>Build a beat</h2><p>Play the three beats in order.</p>
        <div className="zg-beat-pattern">{["Kick","Snare","Kick"].map((beat,index) => <div key={index} className={index < beatIndex ? "done" : index === beatIndex ? "current" : ""}><span>{index < beatIndex ? "✓" : index + 1}</span><strong>{beat}</strong></div>)}</div>
        <div className="zg-beat-choices">{["Kick","Snare","Hi-hat"].map(beat => <button key={beat} className="zg-secondary" disabled={beatIndex === 3} onClick={() => chooseBeat(beat)}>{beat}</button>)}</div>
        <p role="status">{beatIndex === 3 ? "Pattern complete. Finish your practice." : beatHint || "Select the next beat."}</p>
        <Meter label="Energy" value={game.health.energy} color="#49edbd"/>
        <p>60 minutes · 12% energy · +6 XP</p>
        <button className="zg-primary zg-wide" disabled={beatIndex < 3 || game.clock.remainingMinutes < 60} onClick={() => performAction("create-music")}>Finish practice →</button>
        <button className="zg-secondary zg-wide" onClick={closeMusic}>Step back · no time cost</button>
      </section>
    </div>}
    {view === "home" && !musicScene && <div className="zg-home">
      <section className="zg-scene" aria-label="Your home interaction area">
        <div className="zg-scene-image" style={{ backgroundImage: `url(${HUB_ROOM}), url(${HOME_SCENE_ASSETS.room})` }} />
        <div className="zg-scene-overlay"/>
        <div className="zg-location"><span className="zg-live"/> {HOUSING.find(h => h.tier === game.home.tier)?.label ?? "Your home"}</div>
        <Character base={base} top={currentTop} className="zg-hero-character" />
        <div className="zg-hotspots" aria-label="Interactive room objects">{game.home.objects.filter(item => HOTSPOTS[item.id]).map(item => <button key={item.id} style={HOTSPOTS[item.id]} aria-label={"Select " + (HOME_OBJECTS[item.definitionId]?.name ?? "object")} aria-pressed={selectedId === item.id} onClick={() => selectObject(item.id)}><span aria-hidden="true">{OBJECT_ICONS[item.id] ?? "•"}</span><small>{HOME_OBJECTS[item.definitionId]?.name ?? "Object"}</small></button>)}</div>
        <div className="zg-scene-name"><h1>{game.identity.displayName}</h1><p>Age {game.clock.ageYears} · Day {game.clock.day}</p></div>
        <div className="zg-scene-status"><Meter label="Energy" value={game.health.energy} color="#49edbd"/><Meter label="Fatigue" value={game.health.fatigue} color="#a88cff"/></div>
      </section>
      <div className="zg-home-side">
        <YesterdayReview game={game}/><LivingDayPanel game={game} commit={commitLife} navigate={navigate}/><DayPlan game={game} open={() => navigate("day")}/><HomeStatus game={game}/>
        <section className="zg-panel zg-path"><header className="zg-panel-head"><h2><span className="zg-gold">♫</span> My path</h2><span>{getLife(game).direction}</span></header><strong>{activeProgress ? activeProgress.pack.tiers[activeProgress.tier] : life.direction==="music"?musicProgress.title:life.direction==="business"?"Market entrepreneur":"Free roam"}</strong><div className="zg-path-progress"><span className="zg-path-node active">✓</span><i/><span className="zg-path-node">{musicXp}</span><i/><span className="zg-path-node">♬</span></div><div className="zg-path-label"><span>Getting started</span><span>{musicXp} XP earned</span><span>Keep practising</span></div>{active ? <button className="zg-secondary zg-wide" onClick={()=>navigate("career")}>Continue {active.title} <span>→</span></button> : <button className="zg-secondary zg-wide" onClick={openMusic}>Practise music <span>→</span></button>}<button className="zg-secondary zg-wide" onClick={()=>navigate("career")}>View path <span>→</span></button></section>
      </div>
      <section className="zg-panel zg-room-actions">
        <header className="zg-panel-head"><h2>At home</h2><span>Choose an activity</span></header>
        <div className="zg-object-tabs" aria-label="Room objects">{game.home.objects.map(item => <button key={item.id} type="button" aria-pressed={selectedId === item.id} onClick={() => selectObject(item.id)}><span>{OBJECT_ICONS[item.id] ?? "•"}</span><strong>{HOME_OBJECTS[item.definitionId]?.name ?? "Object"}</strong></button>)}</div>
        <div className="zg-actions">
          {selected?.actions.map(item => <button key={item.id} className="zg-action" aria-pressed={selectedActionId === item.id} onClick={() => { if (item.id === "change-outfit") navigate("style"); else if (item.id === "create-music") openMusic(); else { setSelectedActionId(item.id); setError(""); setMessage(""); } }}><strong>{item.label}</strong><small>{item.durationMinutes ? duration(item.durationMinutes) : "No time cost"}{item.skillXp ? " · +" + item.skillXp + " XP" : ""}</small><span>→</span></button>)}
        </div>
        {action && <div className="zg-confirm"><div><strong>{action.label}</strong><span>{duration(action.durationMinutes)} · Energy {clamp(game.health.energy - action.energyCost)}% · Fatigue {clamp(game.health.fatigue + action.fatigueGain)}%</span></div><button className="zg-primary" disabled={action.durationMinutes > game.clock.remainingMinutes} onClick={() => performAction(action.id)}>Start activity →</button></div>}
      </section>
      <button className="zg-opportunity zg-panel" onClick={() => navigate("world")}><div className="zg-opportunity-icon">↗</div><div><strong>Explore your city</strong><p>Meet people, perform, train and race.</p></div><span className="zg-opportunity-arrow">→</span></button>
    </div>}

    {view === "day" && <div className="zg-detail-grid">
      <section className="zg-detail-art" style={{ backgroundImage: `url(${HUB_ROOM}), url(${HOME_SCENE_ASSETS.room})` }}><Character base={base} top={currentTop}/><div><h1>Your day</h1><p>Day {game.clock.day} · {formatGameTime(game.clock.minuteOfDay)}</p></div></section>
      <div className="zg-detail-content"><DayPlan game={game} open={() => navigate("home")} label="Back home"/>
      <DayReviewPanel game={game} sleep={sleep} onSleep={setSleep} onEnd={finishDay} onKeepPlaying={() => navigate("home")}/>
      <section className="zg-panel zg-section"><h2>Activity history</h2>{recent.length ? <ul className="zg-history">{recent.map((item,index) => <li key={item.id + index}><span>{formatGameTime(item.startedAtMinute)}</span><strong>{item.title}</strong><small>{duration(item.durationMinutes)}</small></li>)}</ul> : <p>No completed activities yet.</p>}</section>
      <section className="zg-panel zg-section"><h2>Wellbeing</h2><Meter label="Physical health" value={game.health.physical} color="#54e9c4"/><Meter label="Mental wellbeing" value={game.health.mentalWellbeing} color="#a88cff"/><Meter label="Stress" value={game.health.stress} color="#fbb951"/><Meter label="Burnout" value={game.health.burnout} color="#fbb951"/><p>Sleep debt: {duration(game.health.sleepDebtMinutes)}</p></section>
      {life.summaries.length>0&&<section className="zg-panel zg-section"><h2>Recent days</h2><ul className="zg-history">{life.summaries.slice(-7).reverse().map(d=><li key={d.day}><span>Day {d.day}</span><strong>{duration(d.minutes)} active</strong><small>{currency(d.wallet)}</small></li>)}</ul><p>Review your time and earnings before planning tomorrow.</p></section>}
      <DailyQuestsPanel game={game} commit={commitLife}/><FurnishingsPanel game={game} commit={commitLife}/><LifeSystemsPanel game={game} commit={commitLife}/></div>
    </div>}

    {view === "career" && job && <div className="zg-context">
      <section className="zg-context-art" style={{backgroundImage:`url(${HUB_WORK})`}}>
        <Character base={base} top={currentTop}/>
        <div className="zg-context-title"><span className="zg-gold">↗</span><div><h1>{job.title}</h1><p>Local work · {duration(job.durationMinutes)}</p></div></div>
      </section>
      <section className="zg-panel zg-context-controls"><h2>Ready for your shift?</h2><div className="zg-wallet-card zg-panel"><span>Shift reward</span><strong>+{currency(job.moneyRewardCents)}</strong></div>
        <Meter label="Energy" value={game.health.energy} color="#49edbd"/><Meter label="Fatigue" value={game.health.fatigue} color="#a88cff"/>
        <p>{duration(job.durationMinutes)} · Energy cost {job.energyCost}% · Fatigue +{job.fatigueGain}% · +{job.skillXp ?? 0} XP</p>
        <button className="zg-primary zg-wide" disabled={job.durationMinutes > game.clock.remainingMinutes || job.energyCost > game.health.energy} onClick={() => workJob(job.id)}>Complete shift · +{currency(job.moneyRewardCents)}</button>
        {job.durationMinutes > game.clock.remainingMinutes && <p>Not enough time remains today.</p>}
        <button className="zg-secondary zg-wide" onClick={() => setJobId("")}>Step back · no time cost</button>
      </section>
    </div>}
    {view === "career" && !job && <div className="zg-detail-grid">
      <section className="zg-detail-art zg-career-art" style={{backgroundImage:`url(${HUB_WORK})`}}><Character base={base} top={currentTop}/><div><h1>Money &amp; career</h1><p>Build your future, one opportunity at a time.</p></div></section>
      <div className="zg-detail-content">
        <section className="zg-panel zg-wallet-card"><span>Wallet balance</span><strong>{currency(game.moneyCents)}</strong><small>Earned through your in-game activities</small></section>
        <section className="zg-panel zg-section"><header className="zg-panel-head"><h2>Local opportunities</h2><span>{getZeroJobs().length} available</span></header><div className="zg-jobs">{getZeroJobs().map(item => <button className="zg-job" key={item.id} aria-pressed={jobId === item.id} onClick={() => setJobId(item.id)}><span className="zg-job-icon">↗</span><strong>{item.title}<small>{duration(item.durationMinutes)} · {item.energyCost}% energy</small></strong><b>+{currency(item.moneyRewardCents)}</b></button>)}</div></section><nav className="zg-section-jumps" aria-label="Career sections"><a href="#career-path">Path</a><a href="#career-music">Music</a><a href="#career-packs">Careers</a><a href="#career-finances">Finances</a></nav><div id="career-path"><PathLine game={game} commit={commitLife}/></div><div id="career-music" className="zg-detail-content"><CareerProgress game={game} commit={commitLife}/></div><div id="career-packs"><CareerExpansion game={game} commit={commitLife}/></div><div id="career-finances" className="zg-detail-content"><MoneyPanel game={game} commit={commitLife}/><InvestmentPanel game={game} commit={commitLife}/></div>
      </div>
    </div>}

    {view === "world" && <>{worldMode !== "scene" && <TownPanel game={game} commit={commitLife} onOpen={open => setWorldMode(open ? "town" : "browse")}/>} {worldMode !== "town" && <SceneLibrary game={game} commit={commitLife} onOpen={open => setWorldMode(open ? "scene" : "browse")}/>} {worldMode === "browse" && <HustlesPanel game={game} commit={commitLife}/>}</>}
    {view === "style" && <div className="zg-detail-grid zg-style">
      <section className="zg-detail-art" style={{backgroundImage:`url(${HUB_ROOM}), url(${HOME_SCENE_ASSETS.room})`}}><Character base={base} top={currentTop}/><div><h1>Wardrobe</h1><p>Style · Self-expression</p></div></section>
      <div className="zg-detail-content"><section className="zg-panel zg-section"><h2>Starter wardrobe</h2><p>Your appearance never changes your ability or opportunities.</p><div className="zg-outfits">{STARTER_TOPS.map((top, index) => <button key={top} className="zg-outfit" aria-pressed={currentTop === top} onClick={() => changeTop(top)}><span className="zg-outfit-preview"><Character base={base} top={top}/></span><strong>{index === 0 ? "Charcoal & cream" : "Violet hoodie"}</strong><small>{currentTop === top ? "Equipped" : "Equip"}</small></button>)}</div><p className="zg-note">Your selected starter look is applied throughout the game.</p></section><section className="zg-panel zg-section"><h2>Current look</h2><div className="zg-object-tabs">{(["male","female"] as const).map(b=><button key={b} aria-pressed={base===b} onClick={()=>commitLife(g=>({...g,identity:changeAvatarBase(g.identity,b)}),"Character look updated.")}>{b}</button>)}</div><p>{currentTop === STARTER_TOPS[1] ? "Violet hoodie" : "Charcoal & cream"} · Cargo trousers · White sneakers</p><button className="zg-primary zg-wide" onClick={() => navigate("home")}>Back home →</button></section></div>
    </div>}

    {view === "more" && <div className="zg-detail-grid">
      <section className="zg-detail-art" style={{backgroundImage:`url(${HUB_ROOM}), url(${HOME_SCENE_ASSETS.room})`}}><Character base={base} top={currentTop}/><div><h1>{game.identity.displayName}</h1><p>Age {game.clock.ageYears} · Day {game.clock.day}</p></div></section>
      <div className="zg-detail-content"><AchievementPanel game={game}/><InstallAppPanel/><LegacyPanel game={game} commit={commitLife}/><section className="zg-panel zg-section"><h2>Your progress</h2><Meter label="Confidence" value={game.stats.confidence} color="#fbb951"/><Meter label="Discipline" value={game.stats.discipline} color="#54e9c4"/><Meter label="Wellbeing" value={game.health.mentalWellbeing} color="#a88cff"/><h3>Skills</h3>{Object.keys(game.skills).length ? <ul className="zg-history">{Object.entries(game.skills).map(([id,xp]) => <li key={id}><strong>{formatSkill(id)}</strong><small>{xp} XP</small></li>)}</ul> : <p>Develop skills by choosing activities.</p>}</section>{life.lessons.length>0&&<section className="zg-panel zg-section"><h2>Proof wall &amp; lessons</h2><p>{life.memories.length} completed encounters · {life.fans} fans</p><ul className="zg-history">{life.lessons.map(lesson=><li key={lesson}><strong>{lesson}</strong></li>)}</ul>{life.memories.slice(-4).map((memory,i)=><p key={i}>{memory}</p>)}</section>}<section className="zg-panel zg-section"><h2>Manage your save</h2><p>{saveStatus === "saved" ? "Saved locally on this device." : "Autosave failed; download a backup."}</p><button className="zg-primary zg-wide" onClick={exportSave}>Download save backup</button><label htmlFor="import-save">Restore backup</label><input id="import-save" type="file" accept=".json,application/json" onChange={e=>{const f=e.target.files?.[0];if(f)void importSave(f);e.currentTarget.value="";}}/><button className="zg-secondary zg-wide" onClick={resetGame}>Reset local game</button></section></div>
    </div>}

    {(message || error) && <div className={error ? "zg-feedback zg-error" : "zg-feedback"} role={error ? "alert" : "status"}>{error || message}</div>}
    <nav className="zg-nav" aria-label="Main navigation">{NAV.map(item => <button key={item.id} aria-current={view === item.id ? "page" : undefined} onClick={() => navigate(item.id)}><span aria-hidden="true">{item.icon}</span><strong>{item.title}</strong></button>)}</nav>
  </main>;
}
