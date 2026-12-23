import type { HomeState } from "../engine/types";

export const PEOPLE = [
  { id: "Maya", name: "Maya", role: "Friend", portrait: "/assets/characters/npc-portraits/npc-creative-partner-female-v01.png" },
  { id: "Jordan", name: "Jordan", role: "Potential partner", portrait: "/assets/characters/npc-portraits/npc-creator-musician-male-v01.png" },
  { id: "Miriam", name: "Miriam", role: "Family", portrait: "/assets/characters/npc-cast/npc-teacher-miriam.svg" },
  { id: "Zara", name: "Zara", role: "Music mentor", portrait: "/assets/characters/npc-cast/npc-musician-zara.svg" },
  { id: "Ife", name: "Ife", role: "Creative rival", portrait: "/assets/characters/npc-cast/npc-rival-ife.svg" },
] as const;
export type PersonId = (typeof PEOPLE)[number]["id"];

export const HOUSING: readonly { tier: HomeState["tier"]; label: string; weeklyCents: number; energy: number; asset: string }[] = [
  { tier: "starter-room", label: "Starter room", weeklyCents: 0, energy: 0, asset: "/assets/zta-hub/room.webp" },
  { tier: "shared-room", label: "Shared room", weeklyCents: 3500, energy: 3, asset: "/assets/home/rooms/progression-shells/housing-shared-room.svg" },
  { tier: "rented-room", label: "Rented room", weeklyCents: 7000, energy: 5, asset: "/assets/home/rooms/progression-shells/housing-rented-room.svg" },
  { tier: "apartment", label: "Apartment", weeklyCents: 14000, energy: 8, asset: "/assets/home/rooms/progression-shells/housing-starter-apartment.svg" },
  { tier: "house", label: "Family house", weeklyCents: 30000, energy: 12, asset: "/assets/home/rooms/progression-shells/housing-family-house.svg" },
];

export const INVESTMENTS = [
  { id: "bonds", name: "Civic bond basket", risk: "Lower", maxBasisPoints: 35, minimumCents: 100, horizon: "Several in-game weeks", description: "A fictional mix of bonds. Prices can fall; there is no guaranteed yield." },
  { id: "property", name: "Property fund", risk: "Medium", maxBasisPoints: 150, minimumCents: 500, horizon: "Several in-game months", description: "A fictional diversified property basket; vacancies and valuation drops may reduce its value." },
  { id: "enterprise", name: "Enterprise shares basket", risk: "Higher", maxBasisPoints: 350, minimumCents: 500, horizon: "Long-term", description: "A fictional diversified share basket. Drawdowns can be substantial; do not invest money needed for rent." },
] as const;
export type InvestmentId = (typeof INVESTMENTS)[number]["id"];
