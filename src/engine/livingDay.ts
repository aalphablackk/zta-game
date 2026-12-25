// A deterministic local-first layer over the existing time, wallet and NPC engines.
// A town visit is an atomic round trip, not a second clock.
import { PEOPLE, type PersonId } from "../content/life-systems";
import { performActivity } from "./activity";
import { getLife } from "./lifeState";
import { connectPerson, relationshipOptions, relationshipStatus, type RelationshipAction } from "./lifeSystems";
import type { GameState } from "./types";

export const DISTRICTS = [
  { id: "square", title: "Community square", description: "Meet neighbours and help around the community.", art: "/assets/environments/locations/environment-city-center.svg", minutes: 20, cost: 0, resident: "Maya", hours: [0, 480] },
  { id: "cafe", title: "Corner café", description: "Share a conversation after the morning rush.", art: "/assets/environments/interiors/environment-interior-cafe-v01.svg", minutes: 30, cost: 150, resident: "Jordan", hours: [240, 960] },
  { id: "library", title: "Public library", description: "Find a quiet place to study and reconnect with family.", art: "/assets/environments/venues/environment-public-library-v01.webp", minutes: 25, cost: 0, resident: "Miriam", hours: [0, 900] },
  { id: "studio", title: "Music studio", description: "Ask for specific feedback on the work you are building.", art: "/assets/environments/venues/environment-music-studio-v01.webp", minutes: 35, cost: 100, resident: "Zara", hours: [360, 1200] },
  { id: "market", title: "Market district", description: "Make peace with a rival or find a new perspective.", art: "/assets/environments/locations/environment-market-district.svg", minutes: 30, cost: 0, resident: "Ife", hours: [120, 1080] },
] as const;
export type DistrictId = typeof DISTRICTS[number]["id"];

const speech: Record<PersonId, { opening: string; preferred: RelationshipAction; response: string; support: string }> = {
  Maya: { opening: "I've been busy helping the neighbours. How are things with you?", preferred: "help", response: "I appreciate that you showed up when I needed help.", support: "Maya reminds you that asking for help is part of growing." },
  Jordan: { opening: "I finally have time to sit down. How has your week been?", preferred: "hangout", response: "I'm glad we made time to talk, without rushing.", support: "Jordan notices your consistency and encourages your next step." },
  Miriam: { opening: "Tell me what you're learning lately. Have you eaten?", preferred: "chat", response: "It means a lot to hear from you.", support: "Miriam shares an encouraging word about looking after yourself." },
  Zara: { opening: "What have you been practising? There's always something to improve.", preferred: "mentor", response: "Bring your next draft and we'll work through it together.", support: "Zara shares advice that gives your creative practice a little direction." },
  Ife: { opening: "You're still showing up. Maybe we can learn from each other.", preferred: "apologize", response: "I respect that. Let's put the disagreement behind us.", support: "Ife sees you as a peer, not just competition." },
};

export function districtInfo(game: GameState, id: DistrictId) {
  const district = DISTRICTS.find(place => place.id === id);
  if (!district) throw new Error("Unknown district.");
  const [start, end] = district.hours;
  const bond = relationshipStatus(game, district.resident);
  const profile = speech[district.resident];
  const arrival = game.clock.minuteOfDay + Math.ceil(district.minutes / 2);
  const open = arrival >= start && arrival < end;
  return {
    district, person: PEOPLE.find(person => person.id === district.resident)!, bond, open,
    greeting: bond.memories.length > 0 ? "Good to see you again. " + profile.opening : profile.opening,
    preferred: profile.preferred,
    actions: relationshipOptions(game, district.resident),
    blocked: !open ? "They are elsewhere right now. Return during their visit window."
      : bond.lastContactDay === game.clock.day ? "You've already spent time together today."
      : game.clock.remainingMinutes < district.minutes + 20 ? "Not enough time for a return trip and conversation."
      : game.moneyCents < district.cost ? "Not enough cash for this trip."
      : game.health.energy < 4 ? "Rest before going out." : null,
  };
}

export function visitResident(game: GameState, id: DistrictId, action: RelationshipAction): GameState {
  const info = districtInfo(game, id);
  if (info.blocked) throw new Error(info.blocked);
  if (!info.actions.includes(action)) throw new Error("This conversation is not available.");
  const { district, person, bond } = info;
  const travel = performActivity(game, {
    id: "visit:" + id, title: "Round trip · " + district.title,
    durationMinutes: district.minutes, energyCost: 2, fatigueGain: 1,
    moneyCostCents: district.cost, moneyRewardCents: 0, category: "care",
  }).state;
  const next = connectPerson(travel, person.id, action);
  const profile = speech[person.id];
  const response = action === profile.preferred ? profile.response
    : action === "date" ? "I'm happy we've made time for each other."
    : action === "commit" ? "Let's choose this together, one day at a time."
    : action === "separate" ? "I respect your decision and wish you well."
    : "Thanks for spending a little time with me today.";
  const result = bond.trust >= 30 && action !== "separate" ? response + " " + profile.support : response;
  const life = getLife(next);
  return { ...next, life: { ...life, memories: [...life.memories, person.name + " at " + district.title + ": " + result] },
    flags: { ...next.flags, "town:lastVisit": person.name + ": " + result, ["town:discovered:" + id]: true },
    stats: { ...next.stats, confidence: Math.min(100, next.stats.confidence + (bond.trust >= 30 && action !== "separate" ? 2 : 0)) },
  };
}

export function freeMeal(game: GameState): GameState {
  const key = "day:community-meal";
  if (game.flags[key] === game.clock.day) throw new Error("Today's community meal has already been collected.");
  const next = performActivity(game, {
    id: "community-meal", title: "Collect a community meal",
    durationMinutes: 25, energyCost: -6, fatigueGain: -2,
    moneyCostCents: 0, moneyRewardCents: 0, category: "care",
  }).state;
  return { ...next, health: { ...next.health, physical: Math.min(100, next.health.physical + 3) },
    flags: { ...next.flags, [key]: game.clock.day } };
}

export function dayGuide(game: GameState) {
  const history = game.completedActivities;
  const goals = [
    { id: "earn", label: "Earn or develop a skill", done: history.some(a => ["work", "learning", "creative"].includes(a.category)) },
    { id: "care", label: "Take care of yourself", done: history.some(a => a.category === "rest" || a.category === "care") },
    { id: "people", label: "Connect with someone", done: history.some(a => a.category === "social") },
  ];
  const done = goals.filter(g => g.done).length;
  const rest = game.health.energy < 20;
  const chapter = game.clock.day >= 31 ? "Your legacy" : game.clock.day >= 15 ? "Build independence" : game.clock.day >= 8 ? "Find your direction" : game.clock.day >= 2 ? "Build a routine" : "A new beginning";
  return { goals, done, chapter, rest, sleepReserve: Math.min(480, game.clock.remainingMinutes),
    tip: rest ? "You're running low on energy. Rest or take a free community meal."
      : game.clock.remainingMinutes <= 480 ? "Your day is nearly full. Save time for sleep."
      : !goals[0].done ? "Work a local shift or practise a skill. You choose what success means."
      : !goals[1].done ? "Take a break, have a meal or enjoy your home."
      : !goals[2].done ? "Meet someone in town, or check in with a friend."
      : "You made time for several parts of life. Keep exploring, or rest for tomorrow." };
}
