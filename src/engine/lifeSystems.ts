import { furnitureValue } from "./furniture";
import { HOUSING, INVESTMENTS, PEOPLE, type InvestmentId, type PersonId } from "../content/life-systems";
import { performActivity } from "./activity";
import { addLedger, getLife } from "./lifeState";
import { randomInt } from "./rng";
import type { ActivityDefinition, GameState, HomeState } from "./types";

type Bond = { trust: number; lastContactDay: number; partner: boolean; memories: string[] };
type Position = { value: number; contributed: number; withdrawn: number };
type DayRecord = { day: number; categories: Record<string, number>; income: number; expenses: number; confidence: number; affinity: Record<string, number> };
export type LifeSystems = {
  bonds: Partial<Record<PersonId, Bond>>;
  positions: Partial<Record<InvestmentId, Position>>;
  savingsGoal: number;
  paidThroughDay: number;
  days: DayRecord[];
};

const bounded = (n: number) => Math.max(0, Math.min(100, n));
const fresh = (): LifeSystems => ({ bonds: {}, positions: {}, savingsGoal: 0, paidThroughDay: 0, days: [] });
export const getLifeSystems = (game: GameState): LifeSystems => game.lifeSystems ?? fresh();
const emptyBond = (): Bond => ({ trust: 0, lastContactDay: 0, partner: false, memories: [] });
const safeAmount = (n: number) => Number.isSafeInteger(n) && n >= 0;
const ensureMoney = (n: number) => { if (!safeAmount(n)) throw new Error("Invalid amount or account limit reached."); return n; };

function activity(game: GameState, id: string, title: string, minutes: number, energy: number, cost: number, category: ActivityDefinition["category"], skill?: string) {
  if (energy > game.health.energy) throw new Error("Rest before taking this activity.");
  return performActivity(game, {
    id, title, durationMinutes: minutes, energyCost: energy, fatigueGain: Math.floor(energy / 2),
    moneyCostCents: cost, moneyRewardCents: 0, category, skillId: skill, skillXp: skill ? 3 : undefined,
  }).state;
}

export type RelationshipAction = "chat" | "help" | "hangout" | "apologize" | "mentor" | "date" | "commit" | "separate";
const CONTACT = {
  chat: { minutes: 20, energy: 2, affinity: 4, trust: 3, label: "Check in" },
  help: { minutes: 60, energy: 8, affinity: 8, trust: 9, label: "Offer practical help" },
  hangout: { minutes: 60, energy: 5, affinity: 8, trust: 5, label: "Spend time together" },
  apologize: { minutes: 20, energy: 3, affinity: 3, trust: 6, label: "Make amends" },
  mentor: { minutes: 45, energy: 4, affinity: 5, trust: 5, label: "Ask for career feedback" },
  date: { minutes: 60, energy: 5, affinity: 8, trust: 6, label: "Invite on a date" },
  commit: { minutes: 30, energy: 3, affinity: 4, trust: 4, label: "Discuss mutual commitment" },
  separate: { minutes: 30, energy: 2, affinity: 0, trust: 0, label: "End partnership respectfully" },
} as const;

export function relationshipOptions(game: GameState, id: PersonId): RelationshipAction[] {
  const options: RelationshipAction[] = ["chat", "help", "hangout", "apologize"];
  const bond = getLifeSystems(game).bonds[id] ?? emptyBond();
  const affinity = getLife(game).relationships[id] ?? 0;
  if (id === "Zara" && affinity >= 20) options.push("mentor");
  if (id === "Jordan" && affinity >= 20 && bond.trust >= 15) options.push("date");
  if (id === "Jordan" && affinity >= 55 && bond.trust >= 45 && !bond.partner) options.push("commit");
  if (bond.partner) options.push("separate");
  return options;
}
export function relationshipStatus(game: GameState, id: PersonId) {
  const affinity = getLife(game).relationships[id] ?? 0;
  const bond = getLifeSystems(game).bonds[id] ?? emptyBond();
  const status = bond.partner ? "Partner" : affinity >= 65 ? "Close" : affinity >= 30 ? "Friend" : affinity >= 10 ? "Acquaintance" : "Stranger";
  return { ...bond, affinity, status };
}

export const relationshipDetails = CONTACT;
export function connectPerson(game: GameState, id: PersonId, action: RelationshipAction): GameState {
  if (!PEOPLE.some(p => p.id === id) || !relationshipOptions(game, id).includes(action)) throw new Error("This choice is not available.");
  const previous = relationshipStatus(game, id);
  if (previous.lastContactDay === game.clock.day && action !== "separate") throw new Error("Give this person space until tomorrow.");
  const choice = CONTACT[action];
  const next = activity(game, "relationship:" + id + ":" + action, choice.label + " · " + id, choice.minutes, choice.energy, 0, "social", action === "mentor" ? "performance" : "empathy");
  const life = getLife(next);
  const systems = getLifeSystems(next);
  const memory = "Day " + game.clock.day + ": " + choice.label;
  const affinity = bounded(previous.affinity + choice.affinity);
  const bond: Bond = {
    trust: bounded(previous.trust + choice.trust), lastContactDay: game.clock.day,
    partner: action === "commit" ? true : action === "separate" ? false : previous.partner,
    memories: [...previous.memories.slice(-19), memory],
  };
  return {
    ...next,
    health: { ...next.health, mentalWellbeing: bounded(next.health.mentalWellbeing + (action === "separate" ? 0 : 3)), stress: bounded(next.health.stress - 2) },
    stats: { ...next.stats, confidence: bounded(next.stats.confidence + (action === "mentor" ? 3 : 1)) },
    life: { ...life, relationships: { ...life.relationships, [id]: affinity } },
    lifeSystems: { ...systems, bonds: { ...systems.bonds, [id]: bond } },
  };
}

export const WELLNESS = {
  walk: { title: "Gentle walk", minutes: 30, energy: 2, cost: 0, physical: 3, mental: 5, stress: -6, burnout: -2 },
  meal: { title: "Prepare a nourishing meal", minutes: 30, energy: 0, cost: 250, physical: 5, mental: 2, stress: -2, burnout: -1 },
  reflect: { title: "Reflection and quiet time", minutes: 30, energy: -5, cost: 0, physical: 0, mental: 5, stress: -8, burnout: -4 },
  clinic: { title: "Visit the community clinic", minutes: 60, energy: 2, cost: 600, physical: 15, mental: 3, stress: -3, burnout: -1 },
} as const;
export type WellnessAction = keyof typeof WELLNESS;
export function practiceWellness(game: GameState, id: WellnessAction): GameState {
  const item = WELLNESS[id];
  if (!item) throw new Error("Unknown wellness activity.");
  const next = activity(game, "wellness:" + id, item.title, item.minutes, item.energy, item.cost, "care");
  return { ...next, health: {
    ...next.health, physical: bounded(next.health.physical + item.physical), mentalWellbeing: bounded(next.health.mentalWellbeing + item.mental),
    stress: bounded(next.health.stress + item.stress), burnout: bounded(next.health.burnout + item.burnout),
  } };
}

export function chooseHousing(game: GameState, tier: HomeState["tier"]): GameState {
  const housing = HOUSING.find(h => h.tier === tier);
  if (!housing) throw new Error("Housing unavailable.");
  const systems = getLifeSystems(game);
  if (game.home.tier === tier && (tier === "starter-room" || systems.paidThroughDay >= game.clock.day)) throw new Error("Already housed and paid for this period.");
  const next = activity(game, "housing:" + tier, "Housing · " + housing.label, 30, 2, housing.weeklyCents, "care");
  return { ...next, home: { ...next.home, tier, propertyId: tier + "-01" }, lifeSystems: {
    ...systems, paidThroughDay: housing.weeklyCents ? game.clock.day + 6 : 0,
  } };
}

export function setSavingsGoal(game: GameState, cents: number): GameState {
  ensureMoney(cents);
  return { ...game, lifeSystems: { ...getLifeSystems(game), savingsGoal: cents } };
}

export function tradeInvestment(game: GameState, id: InvestmentId, direction: "buy" | "sell", cents: number): GameState {
  const product = INVESTMENTS.find(p => p.id === id);
  if (!product || !safeAmount(cents) || cents <= 0 || !["buy", "sell"].includes(direction)) throw new Error("Enter a positive valid investment amount.");
  const systems = getLifeSystems(game);
  const position = systems.positions[id] ?? { value: 0, contributed: 0, withdrawn: 0 };
  const buying = direction === "buy";
  if (buying && cents < product.minimumCents) throw new Error("Contribution below the product minimum.");
  const delta = buying ? cents : -cents;
  const wallet = ensureMoney(game.moneyCents - delta);
  const value = ensureMoney(position.value + delta);
  const updated = { value, contributed: ensureMoney(position.contributed + (buying ? cents : 0)), withdrawn: ensureMoney(position.withdrawn + (buying ? 0 : cents)) };
  const life = addLedger(getLife(game), { day: game.clock.day, label: (buying ? "Buy " : "Sell ") + product.name, wallet: -delta, savings: 0, investment: delta });
  return { ...game, moneyCents: wallet, life, lifeSystems: { ...systems, positions: { ...systems.positions, [id]: updated } } };
}

export function getFinancialAssets(game: GameState) {
  const life = getLife(game);
  const portfolio = Object.values(getLifeSystems(game).positions).reduce((sum, p) => sum + p.value, 0);
  const furnishings = furnitureValue(game);
  return { portfolio, marketFund: life.investment, furnishings, total: game.moneyCents + life.savings + life.investment + portfolio + furnishings };
}

export function getWeeklyRecap(game: GameState) {
  const days = getLifeSystems(game).days.filter(d => d.day >= game.clock.day - 7);
  const categories: Record<string, number> = {};
  for (const day of days) for (const [category, minutes] of Object.entries(day.categories)) categories[category] = (categories[category] ?? 0) + minutes;
  const relationshipChanges = Object.fromEntries(PEOPLE.map(person => [person.id, (days.at(-1)?.affinity[person.id] ?? 0) - (days[0]?.affinity[person.id] ?? 0)]));
  return { days: days.length, categories, relationshipChanges, income: days.reduce((n, d) => n + d.income, 0), expenses: days.reduce((n, d) => n + d.expenses, 0), confidenceChange: (days.at(-1)?.confidence ?? 0) - (days[0]?.confidence ?? 0) };
}

/** Called only during validated, idempotent day transition, after legacy settlement. */
/** Fixed, known daily recovery from a currently prepaid property. */
export function housingEnergyBenefit(game: GameState): number {
  const housing = HOUSING.find(h => h.tier === game.home.tier);
  return getLifeSystems(game).paidThroughDay >= game.clock.day ? housing?.energy ?? 0 : 0;
}

export function settleLifeSystems(game: GameState): GameState {
  const systems = getLifeSystems(game);
  let life = getLife(game);
  const positions = { ...systems.positions };
  for (const [index, product] of INVESTMENTS.entries()) {
    const position = positions[product.id];
    if (!position?.value) continue;
    const movement = randomInt((game.seed + game.clock.day * 7919 + (index + 1) * 65537) >>> 0, -product.maxBasisPoints, product.maxBasisPoints).value;
    // Divide before multiplying near the safe-integer boundary.
    const change = Math.round(position.value / 10000 * movement);
    const value = ensureMoney(position.value + change);
    positions[product.id] = { ...position, value };
    if (change) life = addLedger(life, { day: game.clock.day, label: "Market valuation · " + product.name, wallet: 0, savings: 0, investment: change });
  }
  const bonds = { ...systems.bonds };
  for (const person of PEOPLE) {
    const bond = bonds[person.id];
    if (bond && game.clock.day - bond.lastContactDay >= 2) bonds[person.id] = { ...bond, trust: bounded(bond.trust - 1) };
  }
  const categories: Record<string, number> = {};
  for (const a of game.completedActivities) categories[a.category] = (categories[a.category] ?? 0) + a.durationMinutes;
  // Portfolio purchases and sales (and savings transfers) are not spending/income.
  const cashflow = life.ledger.filter(e => e.day === game.clock.day && e.wallet !== 0 && (e.label === "Daily market and royalties" || (e.savings === 0 && e.investment === 0)));
  const day: DayRecord = { day: game.clock.day, categories,
    income: cashflow.reduce((n, e) => n + Math.max(0, e.wallet), 0),
    expenses: cashflow.reduce((n, e) => n + Math.max(0, -e.wallet), 0),
    confidence: game.stats.confidence, affinity: { ...life.relationships },
  };
  const roomBenefit = housingEnergyBenefit(game);
  return { ...game, life, health: { ...game.health, energy: bounded(game.health.energy + roomBenefit) },
    lifeSystems: { ...systems, bonds, positions, days: [...systems.days.slice(-29), day] },
  };
}

export function validateLifeSystems(data: unknown): asserts data is LifeSystems {
  if (!data || typeof data !== "object") throw new Error("Invalid life systems.");
  const s = data as LifeSystems;
  const record = (value: unknown) => value !== null && typeof value === "object" && !Array.isArray(value);
  if (!safeAmount(s.savingsGoal) || !safeAmount(s.paidThroughDay) || !record(s.bonds) || !record(s.positions) || !Array.isArray(s.days) || s.days.length > 30) throw new Error("Invalid life systems.");
  for (const [id, bond] of Object.entries(s.bonds)) if (!PEOPLE.some(p => p.id === id) || !bond || !safeAmount(bond.trust) || bond.trust > 100 || !safeAmount(bond.lastContactDay) || typeof bond.partner !== "boolean" || (bond.partner && id !== "Jordan") || !Array.isArray(bond.memories) || bond.memories.length > 20 || bond.memories.some(m => typeof m !== "string")) throw new Error("Invalid relationship record.");
  for (const [id, p] of Object.entries(s.positions)) if (!INVESTMENTS.some(i => i.id === id) || !p || ![p.value, p.contributed, p.withdrawn].every(safeAmount)) throw new Error("Invalid investment position.");
  for (const d of s.days) if (!d || !safeAmount(d.day) || !safeAmount(d.income) || !safeAmount(d.expenses) || !safeAmount(d.confidence) || d.confidence > 100 || !record(d.categories) || !Object.values(d.categories).every(safeAmount) || Object.values(d.categories).reduce((sum, n) => sum + n, 0) > 1440 || !record(d.affinity) || !Object.values(d.affinity).every(n => safeAmount(n) && n <= 100)) throw new Error("Invalid daily recap.");
}
