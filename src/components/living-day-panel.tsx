"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { hubAvatar } from "../content/hub-art";
import { HOUSING } from "../content/life-systems";
import { formatGameTime } from "../engine/calendar";
import { FURNITURE, tradeFurniture, furnitureValue } from "../engine/furniture";
import { dayGuide, DISTRICTS, districtInfo, freeMeal, visitResident, type DistrictId } from "../engine/livingDay";
import { relationshipDetails, getLifeSystems } from "../engine/lifeSystems";
import type { GameState } from "../engine/types";

type Props = { game: GameState; commit: (fn: (game: GameState) => GameState, note: string) => void };
const usd = (cents: number) => "$" + (cents / 100).toFixed(2);
const communityArt = "/assets/environments/city/environment-residential-street-v01.webp";
const districtArt = (id: DistrictId, art: string) => id === "square" ? communityArt : art;

export function LivingDayPanel({game, commit, navigate}: Props & {navigate: (view: "career" | "world" | "day" | "more") => void}) {
  const plan = dayGuide(game);
  return <section className="zg-panel zg-section zg-living-guide">
    <header className="zg-panel-head"><h2>{plan.chapter}</h2><span>{plan.done}/3 suggested activities</span></header>
    <p>{plan.tip}</p>
    <ul className="zg-guide-checks">{plan.goals.map(goal => <li key={goal.id}><span>{goal.done ? "✓" : "○"}</span>{goal.label}</li>)}</ul>
    <p>Time to reserve for sleep: {plan.sleepReserve}m</p>
    <div className="zg-guide-actions">
      <button className="zg-secondary" onClick={() => navigate("career")}>Find work</button>
      <button className="zg-secondary" onClick={() => navigate("world")}>Go into town</button>
      <button className="zg-secondary" onClick={() => navigate("day")}>Review day &amp; rest</button>
      <button className="zg-secondary" disabled={game.flags["day:community-meal"] === game.clock.day || game.clock.remainingMinutes < 25} onClick={() => commit(freeMeal, "Community meal collected.")}>Free meal · 25m</button>
      {game.clock.day >= 31 && <button className="zg-secondary" onClick={() => navigate("more")}>Explore your legacy</button>}
    </div>
  </section>;
}

export function TownPanel({game, commit, onOpen}: Props & {onOpen?: (open: boolean) => void}) {
  const [selected, setSelected] = useState<DistrictId | null>(null);
  const info = selected ? districtInfo(game, selected) : null;
  return <section className={"zg-town zg-town-game" + (info ? " zg-town-encounter" : "")}>
    {!info && <header className="zg-town-hero"><div><small>OUT IN THE CITY</small><h2>Life around town</h2><p>{DISTRICTS.filter(d => game.flags["town:discovered:" + d.id]).length} of 5 places discovered · Where will you go?</p></div></header>}
    {info ? <>
      <div className="zg-town-scene" style={{backgroundImage: "url(" + districtArt(info.district.id, info.district.art) + ")"}}>
        <img className="zg-town-avatar" alt="Your character" src={hubAvatar(game.identity.appearance.avatarBase, game.identity.appearance.equipped.tops)}/>
        <img className="zg-town-npc" alt={info.person.name} src={info.person.portrait}/>
        <div className="zg-town-location">{info.district.title}</div>
        <div className="zg-dialogue"><strong>{info.person.name}</strong><p>{info.bond.lastContactDay===game.clock.day && typeof game.flags["town:lastVisit"]==="string" && game.flags["town:lastVisit"].startsWith(info.person.name + ": ") ? game.flags["town:lastVisit"].slice(info.person.name.length + 2) : info.greeting}</p></div>
      </div>
      <div className="zg-encounter-choices"><h3>What will you say to {info.person.name}?</h3>
      <p>{info.bond.status} · {info.bond.affinity}/100 affinity · {info.bond.trust}/100 trust</p>
      <p>Visit window {formatGameTime(info.district.hours[0])}–{formatGameTime(info.district.hours[1])} · Round trip {info.district.minutes}m · {usd(info.district.cost)}</p>
      {info.blocked && <p role="status">{info.blocked}</p>}
      {info.actions.map(action => { const choice = relationshipDetails[action]; return <button className="zg-secondary zg-wide" key={action} disabled={!!info.blocked || game.clock.remainingMinutes < info.district.minutes + choice.minutes || game.health.energy < choice.energy + 2} onClick={() => commit(g => visitResident(g, info.district.id, action), choice.label + " complete.")}>{choice.label} · {choice.minutes + info.district.minutes}m{action === info.preferred ? " · preferred" : ""}</button>; })}
      <button className="zg-secondary zg-wide" onClick={() => {setSelected(null); onOpen?.(false);}}>Back to town · no time cost</button></div>
    </> : <><p className="zg-town-caption">Familiar faces are waiting. Explore a place, then choose how to spend your time.</p>
      <div className="zg-town-directory">{DISTRICTS.map(d => { const place = districtInfo(game, d.id); return <button key={d.id} className="zg-secondary zg-town-place" onClick={() => {setSelected(d.id); onOpen?.(true);}}><img alt="" src={districtArt(d.id,d.art)}/><div><strong>{d.title}</strong><small>{place.person.name} · {place.open ? "Around now" : "Elsewhere"}</small><small>{usd(d.cost)} round trip</small></div></button>; })}</div></>}
  </section>;
}

export function FurnishingsPanel({game, commit}: Props) {
  return <section className="zg-panel zg-section">
    <header className="zg-panel-head"><h2>Furnish your home</h2><span>{usd(furnitureValue(game))} resale value</span></header>
    <p>Each fixed-slot improvement changes an actual activity. Sell to restore your basic furniture at half the purchase price.</p>
    {FURNITURE.map(item => { const installed = game.home.objects.some(o => o.id === item.id && o.definitionId === item.upgrade); return <div key={item.id} className="zg-release">
      <div><img src={item.image} alt={item.name} width={100} height={65} style={{objectFit:"contain"}}/><strong>{item.name}</strong><small>{item.benefit}</small><small>{installed ? "Installed · resale " + usd(Math.floor(item.cost / 2)) : "Price " + usd(item.cost)}</small></div>
      <button className="zg-secondary" disabled={game.clock.remainingMinutes < 20 || game.health.energy < 2 || (!installed && game.moneyCents < item.cost)} onClick={() => commit(g => tradeFurniture(g, item.id, installed ? "sell" : "buy"), item.name + (installed ? " sold." : " installed."))}>{installed ? "Sell" : "Buy"} · 20m</button>
    </div>; })}
  </section>;
}

export function HomeStatus({game}: {game: GameState}) {
  const housing = HOUSING.find(h => h.tier === game.home.tier);
  const paid = getLifeSystems(game).paidThroughDay;
  const items = FURNITURE.filter(item => game.home.objects.some(o => o.id === item.id && o.definitionId === item.upgrade));
  return <section className="zg-panel zg-section">
    <header className="zg-panel-head"><h2>{housing?.label ?? "Your home"}</h2><span>{paid ? (paid >= game.clock.day ? "Paid to day " + paid : "Renew to restore benefit") : "Free"}</span></header>
    {housing && game.home.tier !== "starter-room" && <img className="zg-home-shell-preview" src={housing.asset} alt={housing.label}/>}
    {items.length ? <div className="zg-home-furnishings">{items.map(item => <div key={item.id}><img src={item.image} alt=""/><small>{item.name}</small></div>)}</div> : <p>Basic furnishings. Upgrade them when you can afford it.</p>}
  </section>;
}
