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
  const hoodie = violet ? "#7954ad" : "#34465e";
  const hoodieLight = violet ? "#a17bd0" : "#526b88";
  return (
    <svg className="room-avatar" viewBox="0 0 220 360" role="img" aria-label={base === "male" ? "Your male character" : "Your female character"}>
      <defs>
        <linearGradient id="skinTone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a96548"/><stop offset=".55" stopColor="#87472f"/><stop offset="1" stopColor="#603326"/></linearGradient>
        <linearGradient id="hoodieShade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={hoodieLight}/><stop offset=".55" stopColor={hoodie}/><stop offset="1" stopColor="#202b40"/></linearGradient>
        <linearGradient id="trouserShade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#343d51"/><stop offset="1" stopColor="#171f31"/></linearGradient>
        <linearGradient id="shoeShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff"/><stop offset="1" stopColor="#b9c4d4"/></linearGradient>
      </defs>
      <ellipse cx="111" cy="343" rx="66" ry="11" fill="#090d1b" opacity=".4"/>
      {base === "female" && <g fill="none" stroke="#17151d" strokeWidth="13" strokeLinecap="round">
        <path d="M76 42 Q45 60 54 126 Q56 154 48 188"/><path d="M88 36 Q56 61 66 130 Q67 158 60 183"/>
        <path d="M142 41 Q174 61 165 126 Q163 154 172 188"/><path d="M131 36 Q162 61 153 130 Q151 158 160 183"/>
      </g>}
      <path d="M79 236 L72 319 Q70 328 80 330 L104 330 L111 258 L119 330 L143 330 Q153 327 150 317 L143 236Z" fill="url(#trouserShade)" stroke="#151d2d" strokeWidth="3"/>
      <path d="M81 312 L103 312 L102 335 L72 337 Q65 337 68 329Z M119 312 L142 312 L154 330 Q157 338 147 338 L117 336Z" fill="url(#shoeShade)" stroke="#8e9aab" strokeWidth="2"/>
      <path d="M80 329 L102 329 M120 329 L147 329" stroke="#6d7c91" strokeWidth="3"/>
      <path d="M75 108 Q59 115 53 146 L42 226 Q39 244 54 249 L78 247 L88 177 L132 177 L143 247 L166 249 Q181 243 176 225 L165 146 Q159 115 144 108Z" fill="url(#hoodieShade)" stroke="#202b40" strokeWidth="4"/>
      <path d="M78 111 Q110 140 142 111 L158 132 Q139 156 110 156 Q80 156 62 132Z" fill={hoodieLight} opacity=".8"/>
      <path d="M77 119 Q54 142 59 188 L75 232" fill="none" stroke="#b9c7dd" strokeOpacity=".2" strokeWidth="5"/>
      <path d="M143 119 Q166 142 160 188 L145 232" fill="none" stroke="#0e1729" strokeOpacity=".35" strokeWidth="6"/>
      <path d="M89 111 Q110 132 131 111 L125 149 L110 166 L95 149Z" fill="#182237" opacity=".55"/>
      <path d="M96 145 L110 158 L124 145" fill="none" stroke="#d5dbea" strokeWidth="3" opacity=".75"/>
      <path d="M109 158 L109 175" stroke="#d5dbea" strokeWidth="2" opacity=".5"/>
      <path d="M86 168 Q110 179 134 168 L132 195 Q110 207 88 195Z" fill={hoodie} opacity=".55"/>
      <path d="M73 184 Q62 204 70 223" stroke="#d49a76" strokeWidth="10" strokeLinecap="round"/>
      <path d="M147 184 Q158 204 150 223" stroke="#d49a76" strokeWidth="10" strokeLinecap="round"/>
      <path d="M69 221 Q63 235 74 239 Q84 239 82 226 M151 221 Q157 235 146 239 Q136 239 138 226" fill="url(#skinTone)"/>
      <path d="M91 81 L91 112 Q110 127 129 112 L129 81Z" fill="url(#skinTone)"/>
      <ellipse cx="110" cy="67" rx="39" ry="48" fill="url(#skinTone)"/>
      <path d="M72 62 Q64 21 102 16 Q145 9 151 47 Q147 61 140 68 Q137 43 116 42 Q94 47 78 69Z" fill="#17151b"/>
      {base === "male" ? <g fill="#17151b">
        <circle cx="77" cy="35" r="13"/><circle cx="91" cy="21" r="13"/><circle cx="108" cy="17" r="13"/><circle cx="126" cy="22" r="13"/><circle cx="143" cy="37" r="13"/><circle cx="70" cy="49" r="10"/><circle cx="149" cy="51" r="10"/>
      </g> : <g fill="none" stroke="#17151b" strokeWidth="8" strokeLinecap="round">
        <path d="M74 41 Q62 56 70 75 Q75 88 67 102"/><path d="M83 31 Q70 52 80 72 Q85 86 77 102"/>
        <path d="M137 34 Q151 54 141 74 Q136 88 145 104"/><path d="M146 44 Q160 62 151 83 Q148 94 156 108"/>
      </g>}
      <path d="M83 64 Q91 60 98 64 M122 64 Q130 60 137 64" fill="none" stroke="#321f1b" strokeWidth="3" strokeLinecap="round"/>
      <ellipse cx="92" cy="70" rx="3.2" ry="2.5" fill="#17151b"/><ellipse cx="129" cy="70" rx="3.2" ry="2.5" fill="#17151b"/>
      <path d="M109 70 L105 84 Q110 88 115 84" fill="none" stroke="#63372b" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M99 96 Q110 103 122 95" fill="none" stroke="#4c2524" strokeWidth="3" strokeLinecap="round"/>
      <path d="M100 99 Q110 104 120 98" fill="none" stroke="#d98c79" strokeWidth="2" strokeLinecap="round"/>
      <ellipse cx="80" cy="83" rx="6" ry="3" fill="#d68b70" opacity=".25"/><ellipse cx="139" cy="83" rx="6" ry="3" fill="#d68b70" opacity=".25"/>
      <path d="M77 110 Q110 128 143 110" fill="none" stroke="#d9dff0" strokeOpacity=".15" strokeWidth="3"/>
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
      <div><p className="eyebrow">YOUR STORY STARTS HERE</p><h1>Make yourself at home.</h1><p>A new day, a familiar space, and a life that&rsquo;s yours to shape.</p></div>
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
