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

  return <main className="game-shell">
    <header className="game-topbar">
      <div className="game-brand">ZTA<span>.</span><small>YOUR LIFE, YOUR WAY</small></div>
      <div className="topbar-location"><span className="live-dot" /> STARTER HOME <small>· MAIN ROOM</small></div>
      <div className="topbar-player"><span className="player-initial">{game.identity.displayName.slice(0,1).toUpperCase()}</span><span>{game.identity.displayName}</span></div>
    </header>
    <section className="life-strip" aria-label="Your current status">
      <div><span className="strip-label">DAY</span><strong>{game.clock.day}</strong></div>
      <div><span className="strip-label">LOCAL TIME</span><strong>{formatGameTime(game.clock.minuteOfDay)}</strong></div>
      <div className="meter-block"><span className="strip-label">ENERGY <b>{game.health.energy}%</b></span><span className="meter"><i style={{ width: game.health.energy + "%" }} /></span></div>
      <div className="meter-block"><span className="strip-label">FATIGUE <b>{game.health.fatigue}%</b></span><span className="meter fatigue-meter"><i style={{ width: game.health.fatigue + "%" }} /></span></div>
      <div><span className="strip-label">CASH</span><strong>${(game.moneyCents / 100).toFixed(2)}</strong></div>
    </section>
    <section className="room-heading"><div><p className="eyebrow">A QUIET PLACE TO BEGIN</p><h1>Your room, your rhythm.</h1><p>Take a breath. Look around. Decide how to spend today.</p></div><span className="room-weather">✦ &nbsp; A new day is yours</span></section>
    <section className="game-layout">
      <div className="room-stage" aria-label="Your starter room">
        <div className="room-window"><span className="window-sky" /><span className="window-sun" /><span className="window-city" /></div>
        <div className="room-wall-art"><span /><span /></div>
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
        <div className="room-caption"><span>01</span> MAIN ROOM <i /> YOUR FIRST SPACE</div>
      </div>
      <aside className="interaction-panel">
        <div className="panel-kicker">INTERACTION</div>
        {selected ? <><div className="selected-object-title"><span className="selected-object-icon"><ObjectIllustration id={selectedId}/></span><div><h2>{selected.definition.name}</h2><p>At home · Available now</p></div></div>
          <p className="panel-description">{selectedId === "bed-01" ? "Rest and recover before taking on more of the day." : selectedId === "wardrobe-01" ? "Choose how you want to show up today." : selectedId === "desk-01" ? "Make space for learning, planning and creative work." : selectedId === "computer-01" ? "Build useful skills or spend time making music." : "Slow down and give yourself a moment."}</p>
          <div className="action-list">{selected.definition.actions.map((action) => <button key={action.id} type="button" className={"action-button" + (selectedActionId === action.id ? " action-selected" : "")} aria-pressed={selectedActionId === action.id} onClick={() => { setSelectedActionId(action.id); setError(""); setMessage(""); }}><span><strong>{action.label}</strong><small>{action.durationMinutes === 0 ? "No time cost" : action.durationMinutes + " min"}{action.skillXp ? " · +" + action.skillXp + " skill XP" : ""}</small></span><span className="action-arrow">›</span></button>)}</div>
          {selectedActionId && (() => { const action = selected.definition.actions.find((item) => item.id === selectedActionId); if (!action) return null; return <div className="action-preview"><span className="preview-title">BEFORE YOU BEGIN</span><div><span>Time</span><strong>{action.durationMinutes === 0 ? "No time" : action.durationMinutes + " minutes"}</strong></div><div><span>Energy</span><strong>{(() => { const delta = Math.max(0, Math.min(100, game.health.energy - action.energyCost)) - game.health.energy; return (delta > 0 ? "+" : "") + delta + "%"; })()}</strong></div><div><span>Fatigue</span><strong>{(() => { const delta = Math.max(0, Math.min(100, game.health.fatigue + action.fatigueGain)) - game.health.fatigue; return (delta > 0 ? "+" : "") + delta + "%"; })()}</strong></div>{action.skillXp ? <div><span>Skill progress</span><strong>+{action.skillXp} XP · {action.skillId}</strong></div> : null}<button type="button" className="confirm-action" onClick={() => performAction(action.id)}>Confirm action <span>↗</span></button></div>; })()}
        </> : <p>Select an object in your room to see what you can do.</p>}
        {message && <p className="success-message" role="status">{message}</p>}
        {error && <p className="error-message" role="alert">{error}</p>}
        <div className="panel-footer"><span className={"save-indicator" + (saveStatus === "error" ? " save-error" : "")}><i /> {saveStatus === "saved" ? "SAVED ON THIS DEVICE" : "SAVE ERROR"}</span><span>DAY {game.clock.day} · {game.clock.remainingMinutes} MIN LEFT</span></div>
      </aside>
    </section>
    <footer className="game-footer"><span>Every life begins somewhere.</span><button onClick={() => { if (window.confirm("Start a new life? This replaces the saved game on this device.")) { try { window.localStorage.removeItem(SAVE_KEY); setGame(null); setMessage(""); setError(""); setSaveStatus("saved"); } catch { setError("The browser would not let ZTA clear this local save. Your current game has not been reset."); } } }}>Reset local game</button></footer>
  </main>;
}
