"use client";

import { useEffect, useMemo, useState } from "react";
import { createInitialState } from "../engine/state";
import { formatGameTime } from "../engine/calendar";
import { HOME_OBJECTS, getHomeObject, interactWithHome } from "../engine/home";
import { loadGame, serializeGame } from "../engine/save";
import type { AvatarBase, GameState } from "../engine/types";

const SAVE_KEY = "zta.local-save.v2";
const OBJECT_ART: Record<string, string> = {
  "bed-01": "bed",
  "wardrobe-01": "wardrobe",
  "desk-01": "desk",
  "computer-01": "computer",
  "sofa-01": "sofa",
};

function Avatar({ base, outfit }: { base: AvatarBase; outfit: string }) {
  const violet = outfit.includes("violet");
  return (
    <svg className="room-avatar" viewBox="0 0 180 270" role="img" aria-label={base === "male" ? "Your male character" : "Your female character"}>
      <ellipse cx="90" cy="254" rx="52" ry="9" fill="#080b11" opacity=".35" />
      <path d="M55 76 Q42 104 39 148 L28 229 Q27 244 42 246 L68 243 L76 154 L104 154 L112 243 L140 246 Q153 243 151 229 L141 148 Q138 104 125 76Z" fill={violet ? "#7252a8" : "#394454"} stroke="#202733" strokeWidth="3"/>
      <path d="M63 78 Q90 100 117 78 L130 105 Q110 122 90 119 Q69 122 50 105Z" fill={violet ? "#8c6bc2" : "#536174"} />
      <path d="M61 38 Q59 9 90 9 Q122 9 120 42 L115 70 Q109 91 90 92 Q70 91 64 69Z" fill="#713f2d"/>
      <path d="M59 39 Q49 8 82 4 Q112 -1 124 24 L119 44 Q108 28 92 29 Q74 30 59 48Z" fill="#17191d"/>
      {base === "female" && <path d="M58 36 Q37 51 47 119 L58 145 L66 83Z M121 37 Q143 52 133 119 L123 145 L115 83Z" fill="#17191d"/>}
      <path d="M73 51 Q80 47 85 51 M96 51 Q103 47 109 51" fill="none" stroke="#261b18" strokeWidth="3" strokeLinecap="round"/>
      <path d="M84 68 Q91 74 99 68" fill="none" stroke="#3f211c" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M76 88 Q90 108 104 88" fill="none" stroke="#d49b76" strokeWidth="3"/>
      <path d="M75 115 L90 130 L105 115" fill="none" stroke="#d5d9df" strokeWidth="3" opacity=".65"/>
      <path d="M67 243 L65 261 L85 261 L88 244 M112 244 L115 261 L135 261 L137 244" fill="#202631"/>
      <path d="M65 261 L86 261 L88 268 L59 268Z M115 261 L136 261 L145 268 L115 268Z" fill="#e6e8ec"/>
    </svg>
  );
}

function ObjectIllustration({ id }: { id: string }) {
  return <div className={"object-art object-art-" + (OBJECT_ART[id] ?? "default")} aria-hidden="true">
    {id === "bed-01" && <><span className="bed-head" /><span className="bed-mattress" /><span className="bed-pillow" /><span className="bed-leg" /></>}
    {id === "wardrobe-01" && <><span className="wardrobe-door" /><span className="wardrobe-handle" /></>}
    {id === "desk-01" && <><span className="desk-top" /><span className="desk-leg left" /><span className="desk-leg right" /></>}
    {id === "computer-01" && <><span className="monitor" /><span className="monitor-screen" /><span className="monitor-stand" /><span className="keyboard" /></>}
    {id === "sofa-01" && <><span className="sofa-back" /><span className="sofa-seat" /><span className="sofa-arm left" /><span className="sofa-arm right" /></>}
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

  const selected = useMemo(() => {
    if (!game) return null;
    try { return getHomeObject(game, selectedId); } catch { return null; }
  }, [game, selectedId]);

  function startNewGame(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const next = createInitialState({ displayName, avatarBase, seed: Math.floor(Math.random() * 2_147_483_647) });
      setGame(next);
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

  if (!hydrated) return <main className="game-loading" aria-live="polite"><span className="loading-mark">ZTA</span><p>Preparing your home…</p></main>;

  if (!game) return <main className="welcome-screen">
    <div className="welcome-brand">ZTA<span>.</span><small>ZERO TO ALPHA</small></div>
    <section className="welcome-copy"><p className="eyebrow">A LIFE THAT FEELS LIKE YOURS</p><h1>Start with a place<br/>to call <em>home.</em></h1><p>Your story begins in a small room, with a whole life ahead of you. Choose your character and step inside.</p></section>
    <form className="character-form" onSubmit={startNewGame}>
      <label htmlFor="player-name">What should we call you?</label>
      <input id="player-name" value={displayName} maxLength={24} onChange={(event) => setDisplayName(event.target.value)} required />
      <span className="form-label">Choose your character</span>
      <div className="avatar-choices">
        <button type="button" className={avatarBase === "male" ? "avatar-choice active" : "avatar-choice"} onClick={() => setAvatarBase("male")} aria-pressed={avatarBase === "male"}><span className="choice-avatar male-choice">M</span><span>Male</span></button>
        <button type="button" className={avatarBase === "female" ? "avatar-choice active" : "avatar-choice"} onClick={() => setAvatarBase("female")} aria-pressed={avatarBase === "female"}><span className="choice-avatar female-choice">F</span><span>Female</span></button>
      </div>
      <button className="primary-button" type="submit">Enter your home <span aria-hidden="true">↗</span></button>
      {error && <p className="error-message" role="alert">{error}</p>}
      <p className="privacy-note">Your game is saved on this device. No account or internet connection required.</p>
    </form>
  </main>;

  return <main className="game-shell zta-world-shell">
    <header className="game-topbar world-topbar">
      <div className="game-brand">ZTA<span>.</span><small>ZERO TO ALPHA</small></div>
      <div className="world-location"><span className="live-dot" /> STARTER HOME <span className="location-divider">/</span> MAIN ROOM</div>
      <div className="topbar-player"><span className="player-initial">{game.identity.displayName.slice(0,1).toUpperCase()}</span><span>{game.identity.displayName}</span></div>
    </header>

    <section className="world-hud" aria-label="Your life status">
      <div className="hud-day"><span className="hud-icon">☼</span><span><small>DAY</small><strong>{String(game.clock.day).padStart(2,"0")}</strong></span></div>
      <div className="hud-time"><span className="hud-icon">◷</span><span><small>LOCAL TIME</small><strong>{formatGameTime(game.clock.minuteOfDay)}</strong></span></div>
      <div className="hud-meter"><div><small>ENERGY</small><strong>{game.health.energy}%</strong></div><span className="meter"><i style={{ width: game.health.energy + "%" }} /></span></div>
      <div className="hud-meter fatigue-hud"><div><small>FATIGUE</small><strong>{game.health.fatigue}%</strong></div><span className="meter"><i style={{ width: game.health.fatigue + "%" }} /></span></div>
      <div className="hud-cash"><span className="hud-icon">$</span><span><small>WALLET</small><strong>${(game.moneyCents / 100).toFixed(2)}</strong></span></div>
    </section>

    <section className="world-intro">
      <div><p className="eyebrow">YOUR STORY STARTS HERE</p><h1>Make yourself at home.</h1><p>A new day, a familiar space, and a life that's yours to shape.</p></div>
      <div className="world-date-chip"><span className="date-spark">✦</span><span><strong>YOUR FIRST DAY</strong><small>{game.clock.remainingMinutes.toLocaleString()} minutes remaining</small></span></div>
    </section>

    <section className="life-hub-layout">
      <aside className="world-rail" aria-label="Main navigation">
        <div className="rail-avatar">{game.identity.displayName.slice(0,1).toUpperCase()}</div>
        <span className="rail-separator" />
        <button className="rail-link active" aria-current="page" aria-label="Home"><span>⌂</span><small>HOME</small></button>
        <button className="rail-link" disabled title="Day planner is coming in a future gameplay update"><span>▦</span><small>DAY</small></button>
        <button className="rail-link" disabled title="Career gameplay is coming in a future gameplay update"><span>↗</span><small>CAREER</small></button>
        <button className="rail-link" disabled title="People and relationships are coming in a future gameplay update"><span>♡</span><small>PEOPLE</small></button>
        <button className="rail-link" disabled title="Inventory is coming in a future gameplay update"><span>▣</span><small>BAG</small></button>
        <span className="rail-spacer" />
        <button className="rail-link" disabled title="More features are coming in a future gameplay update"><span>⋯</span><small>MORE</small></button>
      </aside>

      <div className="life-hub-main">
        <div className="room-stage illustrated-room" aria-label="Your starter room">
          <div className="scene-glow" />
          <div className="scene-window"><span className="window-sky" /><span className="window-sun" /><span className="window-city" /><span className="window-frame" /></div>
          <div className="scene-poster poster-one"><span>MAKE<br/>IT<br/>HAPPEN</span></div>
          <div className="scene-poster poster-two"><span>✦</span></div>
          <div className="scene-shelf"><i /><i /><i /><b /></div>
          <div className="scene-plant plant-left"><i /><i /><i /><b /></div>
          <div className="scene-plant plant-right"><i /><i /><i /><b /></div>
          <div className="scene-floor-lamp"><i /><b /></div>
          <div className="room-rug" />
          <div className="room-floor" />
          <div className="room-furniture">
            {game.home.objects.map((object) => {
              const definition = HOME_OBJECTS[object.definitionId];
              return <button key={object.id} className={"room-object " + object.id + " " + OBJECT_ART[object.id] + (selectedId === object.id ? " selected" : "")} onClick={() => { setSelectedId(object.id); setSelectedActionId(null); setError(""); setMessage(""); }} aria-pressed={selectedId === object.id} aria-label={"Select " + (definition?.name ?? "object")}>
                <ObjectIllustration id={object.id} /><span className="object-label">{definition?.name ?? "Object"}</span>
              </button>;
            })}
            <div className="avatar-placement"><Avatar base={game.identity.appearance.avatarBase} outfit={game.identity.appearance.equipped.tops ?? ""}/></div>
          </div>
          <div className="scene-character-caption"><span className="caption-pulse" /> {game.identity.displayName.toUpperCase()}’S ROOM <span>·</span> STARTER HOME</div>
          <div className="scene-hint">SELECT AN OBJECT TO INTERACT</div>
        </div>

        <aside className="interaction-panel world-interaction">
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
    </section>

    <nav className="mobile-game-nav" aria-label="Main navigation">
      <button className="mobile-nav-link active" aria-current="page"><span>⌂</span><small>Home</small></button>
      <button className="mobile-nav-link" disabled title="Coming in a future gameplay update"><span>▦</span><small>Day</small></button>
      <button className="mobile-nav-link" disabled title="Coming in a future gameplay update"><span>↗</span><small>Career</small></button>
      <button className="mobile-nav-link" disabled title="Coming in a future gameplay update"><span>♡</span><small>People</small></button>
      <button className="mobile-nav-link" disabled title="Coming in a future gameplay update"><span>▣</span><small>Bag</small></button>
      <button className="mobile-nav-link" disabled title="Coming in a future gameplay update"><span>⋯</span><small>More</small></button>
    </nav>
    <footer className="game-footer world-footer"><span>Every life begins somewhere.</span><button onClick={() => { if (window.confirm("Start a new life? This replaces the saved game on this device.")) { try { window.localStorage.removeItem(SAVE_KEY); setGame(null); setMessage(""); setError(""); setSaveStatus("saved"); } catch { setError("The browser would not let ZTA clear this local save. Your current game has not been reset."); } } }}>Reset local game</button></footer>
  </main>;
}
