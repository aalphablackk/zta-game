"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { HOUSING, INVESTMENTS, PEOPLE } from "../content/life-systems";
import { getLife } from "../engine/lifeState";
import { chooseHousing, connectPerson, getFinancialAssets, getLifeSystems, getWeeklyRecap, practiceWellness, relationshipDetails, relationshipOptions, relationshipStatus, setSavingsGoal, tradeInvestment, WELLNESS, type WellnessAction } from "../engine/lifeSystems";
import type { GameState } from "../engine/types";

type Props = { game: GameState; commit: (fn: (game: GameState) => GameState, note: string) => void };
const usd = (cents: number) => "$" + (cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function LifeSystemsPanel({ game, commit }: Props) {
  const systems = getLifeSystems(game);
  const recap = getWeeklyRecap(game);
  return <>
    <section className="zg-panel zg-section">
      <header className="zg-panel-head"><h2>People in your life</h2><span>One meaningful visit per day</span></header>
      {PEOPLE.map(person => {
        const bond = relationshipStatus(game, person.id);
        return <div className="zg-release" key={person.id}>
          <div><img src={person.portrait} alt="" width={56} height={56} style={{ objectFit: "contain" }}/><strong>{person.name} · {person.role}</strong><small>{bond.status} · {bond.affinity}/100 affinity · {bond.trust}/100 trust</small><progress max={100} value={bond.affinity} aria-label={person.name + " affinity"}/>{bond.memories.at(-1) && <p>{bond.memories.at(-1)}</p>}</div>
          <div className="zg-money-actions">{relationshipOptions(game, person.id).map(option => {
            const action = relationshipDetails[option];
            return <button className="zg-secondary" key={option} disabled={(bond.lastContactDay === game.clock.day && option !== "separate") || game.clock.remainingMinutes < action.minutes || game.health.energy < action.energy} onClick={() => commit(g => connectPerson(g, person.id, option), action.label + " complete.")}>{action.label} · {action.minutes}m</button>;
          })}</div>
        </div>;
      })}
    </section>
    <section className="zg-panel zg-section"><h2>Wellbeing choices</h2><p>Recovery is part of your journey, not a penalty. Rest and reflection are free.</p>
      {Object.entries(WELLNESS).map(([key, definition]) => <button key={key} className="zg-secondary zg-wide" disabled={game.clock.remainingMinutes < definition.minutes || game.moneyCents < definition.cost || game.health.energy < definition.energy} onClick={() => commit(g => practiceWellness(g, key as WellnessAction), definition.title + " complete.")}>{definition.title} · {definition.minutes}m · {usd(definition.cost)}</button>)}
    </section>
    <section className="zg-panel zg-section"><h2>Your home</h2><p>Prepay seven days to unlock recovery benefits. No automatic rent charges or eviction; unpaid terms lose the bonus until renewed.</p>
      <p>{game.home.tier.replaceAll("-", " ")} {systems.paidThroughDay > 0 ? "· paid through Day " + systems.paidThroughDay : "· free"}</p>
      {HOUSING.map(house => <div key={house.tier} className="zg-release"><div><img src={house.asset} alt={house.label} width={100} height={65} style={{ objectFit: "contain" }}/><strong>{house.label}</strong><small>{usd(house.weeklyCents)} per 7 days · +{house.energy} energy benefit per day</small></div><button className="zg-secondary" disabled={game.clock.remainingMinutes < 30 || game.moneyCents < house.weeklyCents || game.health.energy < 2 || (game.home.tier === house.tier && (house.tier === "starter-room" || systems.paidThroughDay >= game.clock.day))} onClick={() => commit(g => chooseHousing(g, house.tier), "Housing updated.")}>{game.home.tier === house.tier ? "Renew" : "Move"} · 30m</button></div>)}
    </section>
    <section className="zg-panel zg-section"><h2>Seven-day recap</h2><p>{recap.days} completed days · Earned {usd(recap.income)} · Spent {usd(recap.expenses)}</p><p>Confidence change: {recap.confidenceChange > 0 ? "+" : ""}{recap.confidenceChange}</p><ul>{Object.entries(recap.categories).map(([category, minutes]) => <li key={category}>{category}: {minutes} minutes</li>)}</ul><p>Relationship changes: {Object.entries(recap.relationshipChanges).map(([name, change]) => name + " " + (change > 0 ? "+" : "") + change).join(" · ")}</p><p>{recap.days ? "Plan time for both goals and recovery before the next day." : "Complete your first day for a recap."}</p></section>
  </>;
}

export function InvestmentPanel({ game, commit }: Props) {
  const [amount, setAmount] = useState("5");
  const [goal, setGoal] = useState("50");
  const systems = getLifeSystems(game);
  const l = getLife(game);
  const assets = getFinancialAssets(game);
  const cents = Math.round(Number(amount) * 100);
  const goalCents = Math.round(Number(goal) * 100);
  const validAmount = Number.isSafeInteger(cents) && cents > 0;
  return <section className="zg-panel zg-section">
    <header className="zg-panel-head"><h2>Financial goals &amp; portfolio</h2><span>Fictional economy</span></header>
    <p>Net worth: <strong>{usd(assets.total)}</strong> (cash, savings, market fund, portfolio and furniture resale value).</p>
    <label htmlFor="savings-goal">Savings goal ($)</label><input id="savings-goal" type="number" min="0" step=".01" value={goal} onChange={e => setGoal(e.target.value)}/>
    <button className="zg-secondary zg-wide" disabled={!Number.isSafeInteger(goalCents) || goalCents < 0} onClick={() => commit(g => setSavingsGoal(g, goalCents), "Savings goal updated.")}>Set goal</button>
    {systems.savingsGoal > 0 && <p>Saved {usd(l.savings)} of {usd(systems.savingsGoal)} <progress value={Math.min(l.savings, systems.savingsGoal)} max={systems.savingsGoal} aria-label="Savings goal"/></p>}
    <details><summary>Learn before investing</summary><p>Risk and returns vary. Diversification reduces concentration risk but cannot prevent losses. All products are fictional and use in-game dollars only. Keep cash for recurring bills. No fees, same-day liquidity; gains or losses settle only when you end your own day.</p></details>
    <label htmlFor="portfolio-amount">Trade amount ($)</label><input id="portfolio-amount" type="number" min=".01" step=".01" value={amount} onChange={e => setAmount(e.target.value)}/>
    {validAmount && game.moneyCents - cents < 1000 && <p role="status">Cash reserve warning: this contribution would leave less than $10 available.</p>}
    {INVESTMENTS.map(product => {
      const position = systems.positions[product.id] ?? { value: 0, contributed: 0, withdrawn: 0 };
      return <div key={product.id} className="zg-release"><div><strong>{product.name}</strong><small>{product.risk} risk · {product.horizon} · min {usd(product.minimumCents)} · daily ±{product.maxBasisPoints / 100}%</small><p>{product.description}</p><p>Value {usd(position.value)} · contributed {usd(position.contributed)} · withdrawn {usd(position.withdrawn)} · total change {usd(position.value + position.withdrawn - position.contributed)}</p></div><div className="zg-money-actions"><button className="zg-secondary" disabled={!validAmount || cents < product.minimumCents || cents > game.moneyCents} onClick={() => commit(g => tradeInvestment(g, product.id, "buy", cents), "Contribution recorded.")}>Buy</button><button className="zg-secondary" disabled={!validAmount || cents > position.value} onClick={() => commit(g => tradeInvestment(g, product.id, "sell", cents), "Sale recorded.")}>Sell</button></div></div>;
    })}
  </section>;
}
