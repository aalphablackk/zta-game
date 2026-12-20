"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createInitialState } from "../engine/state";
import { formatGameTime } from "../engine/calendar";
import { HOME_OBJECTS, getHomeObject, interactWithHome } from "../engine/home";
import { loadGame, serializeGame } from "../engine/save";
import type { AvatarBase, GameState } from "../engine/types";
import { HOME_OBJECT_ASSET_BY_INSTANCE, HOME_SCENE_ASSETS, PLAYER_BASE_ASSETS } from "../content/assets";
import dynamic from "next/dynamic";
import { LifePanel } from "../components/life-panel";
import { endDay } from "../engine/dayTransition";
import { performActivity } from "../engine/activity";
import { getZeroJobs } from "../engine/zeroJobs";

const PixiHomeScene = dynamic(() => import("../components/scene/pixi-home-scene"), { ssr: false });

const SAVE_KEY = "zta.local-save.v2";
const OBJECT_ART: Record<string, string> = {
  "bed-01": "bed",
  "wardrobe-01": "wardrobe",
  "desk-01": "desk",
  "computer-01": "computer",
  "sofa-01": "sofa",
};

function Avatar({ base }: { base: AvatarBase }) {
  return (
    <img
      className="room-avatar"
      src={PLAYER_BASE_ASSETS[base]}
      alt={base === "male" ? "Your male character" : "Your female character"}
      loading="eager"
      draggable={false}
    />
  );
}

function ObjectIllustration({ id }: { id: string }) {
  const asset = HOME_OBJECT_ASSET_BY_INSTANCE[id as keyof typeof HOME_OBJECT_ASSET_BY_INSTANCE];
  if (asset) {
    return <img className={"object-sprite object-sprite-" + id} src={asset} alt="" aria-hidden="true" loading="eager" draggable={false} />;
  }
  return <div className={"object-art object-art-" + (OBJECT_ART[id] ?? "default")} aria-hidden="true">
    {id === "computer-01" && <><span className="monitor" /><span className="monitor-screen" /><span className="monitor-stand" /><span className="keyboard" /></>}
  </div>;
}

export default function GameClient() {
  const [game, setGame] = useState<GameState | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [displayName, setDisplayName] = useState("Alex");
  const [avatarBase, setAvatarBase] = useState<AvatarBase>("male");
  const [selectedId, setSelectedId] = useState("bed-01");
  const [selectedActionId, setSelectedActionId] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<"saved" | "error">("saved");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pixiReady, setPixiReady] = useState(false);
  const [view, setView] = useState<"home" | "day" | "career" | "more">("home");

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const saved = window.localStorage.getItem(SAVE_KEY);
        if (saved) setGame(loadGame(saved));
      } catch {
        setError("Your local save could not be loaded and has not been overwritten. Starting a new game will replace this saved data.");
      }
      setHydrated(true);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!hydrated || !game) return;
    try {
      window.localStorage.setItem(SAVE_KEY, serializeGame(game));
      queueMicrotask(() => setSaveStatus("saved"));
    } catch {
      queueMicrotask(() => {
        setSaveStatus("error");
        setError("Autosave is unavailable in this browser. Your current session is still playable, but progress may not survive a refresh.");
      });
    }
  }, [game, hydrated]);

  const sceneObjects = useMemo(() => game ? game.home.objects.map((object) => ({ id: object.id, name: HOME_OBJECTS[object.definitionId]?.name ?? "Object" })) : [], [game?.home.objects]);
  const handlePixiReady = useCallback((ready: boolean) => setPixiReady(ready), []);
  const handleSceneSelection = useCallback((id: string) => {
    setSelectedId(id);
    setSelectedActionId(null);
    setError("");
    setMessage("");
  }, []);

  const selected = useMemo(() => {
    if (!game) return null;
    try { return getHomeObject(game, selectedId); } catch { return null; }
  }, [game, selectedId]);

  function startNewGame(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const next = createInitialState({ displayName, avatarBase, seed: Math.floor(Math.random() * 2_147_483_647) });
      setGame(next);
      setView("home");
      setSelectedId("bed-01");
      setSelectedActionId(null);
      setError("");
      setMessage("Welcome home. Your day begins here.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not create your character.");
    }
  }

  function performAction(actionId: string) {
    if (!game) return;
    try {
      const next = interactWithHome(game, selectedId, actionId);
      setGame(next);
      setError("");
      const action = selected?.definition.actions.find((item) => item.id === actionId);
      setSelectedActionId(null);
      setMessage(action ? action.label + " completed." : "Action completed.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "That action could not be completed.");
      setMessage("");
    }
  }

  function finishDay(minutes: number) {
    if (!game) return;
    try {
      setGame(endDay(game, { transitionId: `day-${game.clock.day}`, sleepMinutes: minutes, sleepQuality: 1 }));
      setSelectedActionId(null); setError(""); setMessage("A new day begins.");
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to end the day."); }
  }
  function workJob(id: string) {
    if (!game) return;
    const job = getZeroJobs().find(item => item.id === id);
    if (!job) return;
    try { setGame(performActivity(game, job).state); setError(""); setMessage(job.title + " completed."); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to complete the job."); }
  }
  function exportSave() {
    if (!game) return;
    const url = URL.createObjectURL(new Blob([serializeGame(game)], {type:"application/json"}));
    const link = document.createElement("a"); link.href = url; link.download = "zta-save.json"; link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function navigate(next: typeof view) { setView(next); setError(""); setMessage(""); setSelectedActionId(null); }

  if (!hydrated) return <main className="game-loading" aria-live="polite"><span className="loading-mark">ZTA</span><p>Preparing your home…</p></main>;

  if (!game) return <main className="welcome-screen">
    <div className="welcome-brand">ZTA<span>.</span><small>ZERO TO ALPHA</small></div>
    <section className="welcome-copy"><p className="eyebrow">A LIFE THAT FEELS LIKE YOURS</p><h1>Start with a place<br/>to call <em>home.</em></h1><p>Your story begins in a small room, with a whole life ahead of you. Choose your character and step inside.</p></section>
    <form className="character-form" onSubmit={startNewGame}>
      <label htmlFor="player-name">What should we call you?</label>
      <input id="player-name" value={displayName} maxLength={24} onChange={(event) => setDisplayName(event.target.value)} required />
      <h2 className="identity-title">Create your character</h2><span className="form-label">Choose your character base</span>
      <div className="avatar-choices">
        <button type="button" className={avatarBase === "male" ? "avatar-choice active" : "avatar-choice"} onClick={() => setAvatarBase("male")} aria-pressed={avatarBase === "male"}><span className="choice-avatar male-choice"><img src="/assets/characters/portraits/character-portrait-male-average-short-v01.png" alt="" /></span><span>Male</span></button>
        <button type="button" className={avatarBase === "female" ? "avatar-choice active" : "avatar-choice"} onClick={() => setAvatarBase("female")} aria-pressed={avatarBase === "female"}><span className="choice-avatar female-choice"><img src="/assets/characters/portraits/character-portrait-female-average-bun-v01.png" alt="" /></span><span>Female</span></button>
      </div>
      <button className="primary-button" type="submit">Enter your home <span aria-hidden="true">↗</span></button>
      {error && <p className="error-message" role="alert">{error}</p>}
      <p className="privacy-note">Your game is saved on this device. No account or internet connection required.</p>
    </form>
  </main>;

  return <main className="game-shell zta-world-shell">
    <header className="game-topbar world-topbar">
      <div className="game-brand">ZTA<span>.</span><small>ZERO TO ALPHA</small></div>
      <div className="world-location"><span className="live-dot" /> {view === "home" ? "STARTER HOME / MAIN ROOM" : view === "day" ? "YOUR DAY" : view === "career" ? "LOCAL OPPORTUNITIES" : "YOUR PROFILE"}</div>
      <div className="topbar-player"><span className="player-initial"><img alt="" src={`/assets/characters/portraits/character-portrait-${game.identity.appearance.avatarBase === "male" ? "male-average-short" : "female-average-bun"}-v01.png`} /></span><span>{game.identity.displayName}</span></div>
    </header>

    <section className="world-hud" aria-label="Your life status">
      <div className="hud-day"><span className="hud-icon">☼</span><span><small>DAY</small><strong>{String(game.clock.day).padStart(2,"0")}</strong></span></div>
      <div className="hud-time"><span className="hud-icon">◷</span><span><small>LOCAL TIME</small><strong>{formatGameTime(game.clock.minuteOfDay)}</strong></span></div>
      <div className="hud-meter"><div><small>ENERGY</small><strong>{game.health.energy}%</strong></div><span className="meter"><i style={{ width: game.health.energy + "%" }} /></span></div>
      <div className="hud-meter fatigue-hud"><div><small>FATIGUE</small><strong>{game.health.fatigue}%</strong></div><span className="meter"><i style={{ width: game.health.fatigue + "%" }} /></span></div>
      <div className="hud-cash"><span className="hud-icon">$</span><span><small>WALLET</small><strong>${(game.moneyCents / 100).toFixed(2)}</strong></span></div>
    </section>

    <section className="world-intro">
      <div><p className="eyebrow">YOUR STORY STARTS HERE</p><h1>{view === "home" ? "Make yourself at home." : view === "day" ? "Make time for what matters." : view === "career" ? "Take your next step." : "A life of your own."}</h1><p>{view === "home" ? "A familiar space, and a life that is yours to shape." : "Your choices shape the days ahead."}</p></div>
      <div className="world-date-chip"><span className="date-spark">✦</span><span><strong>DAY {game.clock.day}</strong><small>{game.clock.remainingMinutes.toLocaleString()} minutes remaining</small></span></div>
    </section>

    <section className="life-hub-layout">
      <aside className="world-rail" aria-label="Main navigation">
        <div className="rail-avatar">{game.identity.displayName.slice(0,1).toUpperCase()}</div>
        <span className="rail-separator" />
        <button type="button" className={`rail-link ${view === "home" ? "active" : ""}`} aria-current={view === "home" ? "page" : undefined} onClick={() => navigate("home")}><span aria-hidden="true">⌂</span><small>HOME</small></button>
        <button type="button" className={`rail-link ${view === "day" ? "active" : ""}`} aria-current={view === "day" ? "page" : undefined} onClick={() => navigate("day")}><span aria-hidden="true">▦</span><small>DAY</small></button>
        <button type="button" className={`rail-link ${view === "career" ? "active" : ""}`} aria-current={view === "career" ? "page" : undefined} onClick={() => navigate("career")}><span aria-hidden="true">↗</span><small>CAREER</small></button>
        <button className="rail-link" disabled title="People and relationships are coming in a future gameplay update"><span>♡</span><small>PEOPLE</small></button>
        <button className="rail-link" disabled title="Inventory is coming in a future gameplay update"><span>▣</span><small>BAG</small></button>
        <span className="rail-spacer" />
        <button type="button" className={`rail-link ${view === "more" ? "active" : ""}`} aria-current={view === "more" ? "page" : undefined} onClick={() => navigate("more")}><span aria-hidden="true">⋯</span><small>MORE</small></button>
      </aside>

      <div className="life-hub-main" hidden={view !== "home"}>
        <div className="room-stage illustrated-room" aria-label="Your starter room" style={{ backgroundImage: `url(${HOME_SCENE_ASSETS.room})` }}>
          <div className={pixiReady ? "room-renderer ready" : "room-renderer"} aria-hidden="true">
          <PixiHomeScene
            objects={sceneObjects}
            avatarBase={game.identity.appearance.avatarBase}
            selectedId={selectedId}
            onSelectObject={handleSceneSelection}
            onReadyChange={handlePixiReady}
          />
          </div>
          <div className={pixiReady ? "scene-dom-fallback scene-dom-fallback-hidden" : "scene-dom-fallback"} aria-hidden={pixiReady}>
          <div className="scene-glow" />
          {/* The environment plate supplies the room architecture and decor.
              Keep only independently selectable furniture and the player layered above it. */}
          <div className="room-furniture">
            {game.home.objects.map((object) => {
              const definition = HOME_OBJECTS[object.definitionId];
              return <button key={object.id} className={"room-object " + object.id + " " + OBJECT_ART[object.id] + (selectedId === object.id ? " selected" : "")} onClick={() => { setSelectedId(object.id); setSelectedActionId(null); setError(""); setMessage(""); }} aria-pressed={selectedId === object.id} aria-label={"Select " + (definition?.name ?? "object")}>
                <ObjectIllustration id={object.id} /><span className="object-label">{definition?.name ?? "Object"}</span>
              </button>;
            })}
            <div className="avatar-placement"><Avatar base={game.identity.appearance.avatarBase}/></div>
          </div>
          <div className="scene-character-caption"><span className="caption-pulse" /> {game.identity.displayName.toUpperCase()}’S ROOM <span>·</span> STARTER HOME</div>
          <div className="scene-hint">SELECT AN OBJECT TO INTERACT</div>
          </div>
        </div>

        <aside className="interaction-panel world-interaction">
          <div className="room-day-summary"><span className="panel-kicker">TODAY’S PLAN · 24H</span><strong>{Math.floor(game.clock.remainingMinutes / 60)}h {game.clock.remainingMinutes % 60}m left</strong><progress max={1440} value={game.clock.minuteOfDay} aria-label="Daily time used" /><button type="button" onClick={() => navigate("day")}>View your day <span aria-hidden="true">↗</span></button></div>
          <div className="room-object-picker" role="group" aria-label="Select a room object">{sceneObjects.map(object => <button type="button" key={object.id} aria-pressed={selectedId === object.id} onClick={() => handleSceneSelection(object.id)}>{object.name}</button>)}</div>
          <div className="panel-heading"><div><span className="panel-kicker">YOUR SPACE</span><h2>What would you like to do?</h2></div><span className="panel-orbit">✦</span></div>
          {selected ? <><div className="selected-object-title"><span className="selected-object-icon"><ObjectIllustration id={selectedId}/></span><div><h3>{selected.definition.name}</h3><p>At home <span>·</span> Ready to use</p></div></div>
            <p className="panel-description">{selectedId === "bed-01" ? "Take a moment to rest, nap or get some proper sleep." : selectedId === "wardrobe-01" ? "Pick an outfit that feels like you. Your style, your choice." : selectedId === "desk-01" ? "Give your ideas some room. Learn, write and make plans." : selectedId === "computer-01" ? "Explore something new or spend time creating music." : "Slow down, get comfortable and enjoy a quiet moment."}</p>
            <div className="action-list">{selected.definition.actions.map((action) => <button key={action.id} type="button" className={"action-button" + (selectedActionId === action.id ? " action-selected" : "")} aria-pressed={selectedActionId === action.id} onClick={() => { setSelectedActionId(action.id); setError(""); setMessage(""); }}><span><strong>{action.label}</strong><small>{action.durationMinutes === 0 ? "Anytime · No time cost" : action.durationMinutes + " min"}{action.skillXp ? " · +" + action.skillXp + " XP" : ""}</small></span><span className="action-arrow">↗</span></button>)}</div>
            {selectedActionId && (() => { const action = selected.definition.actions.find((item) => item.id === selectedActionId); if (!action) return null; return <div className="action-preview"><span className="preview-title">ACTION PREVIEW</span><div><span>Time</span><strong>{action.durationMinutes === 0 ? "No time" : action.durationMinutes + " minutes"}</strong></div><div><span>Energy</span><strong>{(() => { const delta = Math.max(0, Math.min(100, game.health.energy - action.energyCost)) - game.health.energy; return (delta > 0 ? "+" : "") + delta + "%"; })()}</strong></div><div><span>Fatigue</span><strong>{(() => { const delta = Math.max(0, Math.min(100, game.health.fatigue + action.fatigueGain)) - game.health.fatigue; return (delta > 0 ? "+" : "") + delta + "%"; })()}</strong></div>{action.skillXp ? <div><span>Skill progress</span><strong>+{action.skillXp} XP · {action.skillId}</strong></div> : null}<button type="button" className="confirm-action" onClick={() => performAction(action.id)}>Do this <span>↗</span></button></div>; })()}
          </> : <p>Select an object in your room to see what you can do.</p>}
          {message && <p className="success-message" role="status">{message}</p>}
          {error && <p className="error-message" role="alert">{error}</p>}
          <div className="panel-footer"><span className={"save-indicator" + (saveStatus === "error" ? " save-error" : "")}><i /> {saveStatus === "saved" ? "SAVED ON THIS DEVICE" : "SAVE ERROR"}</span><span>DAY {game.clock.day}</span></div>
        </aside>
      </div>
      {view !== "home" && <LifePanel view={view} game={game} onEndDay={finishDay} onWork={workJob} onExport={exportSave} message={message} error={error} />}
    </section>

    <nav className="mobile-game-nav" aria-label="Main navigation">
      <button type="button" className={`mobile-nav-link ${view === "home" ? "active" : ""}`} aria-current={view === "home" ? "page" : undefined} onClick={() => navigate("home")}><span aria-hidden="true">⌂</span><small>Home</small></button>
      <button type="button" className={`mobile-nav-link ${view === "day" ? "active" : ""}`} aria-current={view === "day" ? "page" : undefined} onClick={() => navigate("day")}><span aria-hidden="true">▦</span><small>Day</small></button>
      <button type="button" className={`mobile-nav-link ${view === "career" ? "active" : ""}`} aria-current={view === "career" ? "page" : undefined} onClick={() => navigate("career")}><span aria-hidden="true">↗</span><small>Career</small></button>
      <button className="mobile-nav-link" disabled title="Coming in a future gameplay update"><span>♡</span><small>People</small></button>
      <button className="mobile-nav-link" disabled title="Coming in a future gameplay update"><span>▣</span><small>Bag</small></button>
      <button type="button" className={`mobile-nav-link ${view === "more" ? "active" : ""}`} aria-current={view === "more" ? "page" : undefined} onClick={() => navigate("more")}><span aria-hidden="true">⋯</span><small>More</small></button>
    </nav>
    <footer className="game-footer world-footer"><span>Every life begins somewhere.</span><button onClick={() => { if (window.confirm("Start a new life? This replaces the saved game on this device.")) { try { window.localStorage.removeItem(SAVE_KEY); setGame(null); setView("home"); setMessage(""); setError(""); setSaveStatus("saved"); } catch { setError("The browser would not let ZTA clear this local save. Your current game has not been reset."); } } }}>Reset local game</button></footer>
  </main>;
}
