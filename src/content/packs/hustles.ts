export type HustlePack = {
  id: string; name: string; description: string; riskLabel: string; skill: string; art: string;
  practice: { title: string; minutes: number; energy: number; cost: number };
  stages: readonly { title: string; minSkill: number; minutes: number; energy: number; entry: number; minReward: number; maxReward: number; risk: number }[];
  challenge: { prompt: string; options: readonly string[]; best: number }[];
  alternative: string;
};

export const HUSTLE_PACKS = [
  {
    id: "racing", name: "Track racing", description: "Licensed, supervised circuit challenges. Upgrade your fictional car and build a record.", riskLabel: "Mechanical wear", skill: "driving", art: "/assets/zta-hub/race.webp",
    practice: { title: "Safety-first simulator training", minutes: 45, energy: 7, cost: 0 },
    stages: [
      { title: "Licensed novice track", minSkill: 5, minutes: 90, energy: 12, entry: 400, minReward: 0, maxReward: 1100, risk: 12 },
      { title: "Club circuit", minSkill: 15, minutes: 120, energy: 17, entry: 700, minReward: 100, maxReward: 2300, risk: 18 },
      { title: "Regional circuit final", minSkill: 25, minutes: 150, energy: 20, entry: 1100, minReward: 200, maxReward: 3900, risk: 23 },
    ],
    challenge: [
      { prompt: "A practice session is paused by the officials.", options: ["Wait for clearance", "Ignore the signal", "Rush ahead"], best: 0 },
      { prompt: "The simulated car reports a fault.", options: ["Continue anyway", "Call the crew for inspection", "Hide the warning"], best: 1 },
      { prompt: "Results are reviewed.", options: ["Demand a different result", "Blame other competitors", "Accept the result and review feedback"], best: 2 },
    ],
    alternative: "Free simulator training builds the same driving skill without entry fees or mechanical wear.",
  },
  {
    id: "combat", name: "Amateur combat sports", description: "Join regulated gym competitions and respect the coach and officials. Injuries are abstracted.", riskLabel: "Injury risk", skill: "fitness", art: "/assets/zta-hub/gym.webp",
    practice: { title: "Supervised low-impact conditioning", minutes: 45, energy: 9, cost: 0 },
    stages: [
      { title: "Amateur meet", minSkill: 5, minutes: 90, energy: 17, entry: 200, minReward: 0, maxReward: 850, risk: 12 },
      { title: "Regional meet", minSkill: 15, minutes: 120, energy: 23, entry: 350, minReward: 100, maxReward: 1900, risk: 20 },
      { title: "Championship meet", minSkill: 25, minutes: 150, energy: 28, entry: 600, minReward: 200, maxReward: 3100, risk: 26 },
    ],
    challenge: [
      { prompt: "The coach notices you are fatigued.", options: ["Hide it", "Request a recovery break", "Refuse assistance"], best: 1 },
      { prompt: "An official stops the session.", options: ["Respect the stop", "Carry on", "Argue"], best: 0 },
      { prompt: "Your opponent shakes hands.", options: ["Ignore them", "Mock them", "Show sportsmanship"], best: 2 },
    ],
    alternative: "Free supervised conditioning and recovery days instead of competing.",
  },
  {
    id: "resale", name: "Market flipping", description: "Buy fictional stock lots and resell them after checking demand and quality.", riskLabel: "Inventory exposure", skill: "business", art: "/assets/zta-hub/work.webp",
    practice: { title: "Research local market prices", minutes: 30, energy: 3, cost: 0 },
    stages: [
      { title: "Resell a starter lot", minSkill: 5, minutes: 75, energy: 8, entry: 700, minReward: 400, maxReward: 1100, risk: 7 },
      { title: "Trade a specialty lot", minSkill: 15, minutes: 90, energy: 10, entry: 1400, minReward: 850, maxReward: 2300, risk: 13 },
      { title: "Manage a larger market lot", minSkill: 25, minutes: 120, energy: 14, entry: 2500, minReward: 1600, maxReward: 4100, risk: 18 },
    ],
    challenge: [
      { prompt: "You find a stock lot with missing records.", options: ["Inspect and confirm its provenance", "Buy immediately", "Hide the defect"], best: 0 },
      { prompt: "Buyers have less demand this week.", options: ["Raise prices randomly", "Review comparable listings", "Promise unavailable items"], best: 1 },
      { prompt: "A buyer asks about condition.", options: ["Invent a feature", "Ignore the question", "Describe it accurately"], best: 2 },
    ],
    alternative: "Research markets with no cash stake; ordinary market stall work remains available in Career.",
  },
  {
    id: "gigs", name: "Flexible gig work", description: "Build punctuality and client reliability through optional short shifts.", riskLabel: "Workload strain", skill: "reliability", art: "/assets/zta-hub/work.webp",
    practice: { title: "Improve your service routine", minutes: 30, energy: 4, cost: 0 },
    stages: [
      { title: "Local errands", minSkill: 5, minutes: 60, energy: 9, entry: 0, minReward: 500, maxReward: 850, risk: 6 },
      { title: "Regular client shift", minSkill: 15, minutes: 120, energy: 16, entry: 0, minReward: 1100, maxReward: 1750, risk: 12 },
      { title: "Complex event support", minSkill: 25, minutes: 180, energy: 24, entry: 0, minReward: 1700, maxReward: 2850, risk: 18 },
    ],
    challenge: [
      { prompt: "A client changes the instructions.", options: ["Confirm scope before acting", "Guess the rest", "Ignore them"], best: 0 },
      { prompt: "Two tasks conflict.", options: ["Promise both immediately", "Agree on the priority", "Abandon both"], best: 1 },
      { prompt: "Your work is finished.", options: ["Leave with no handoff", "Claim extra work", "Confirm receipt and completion"], best: 2 },
    ],
    alternative: "Use the existing no-entry-fee Zero Jobs or spend time preparing instead.",
  },
] as const satisfies readonly HustlePack[];

export function validateHustlePacks(packs: readonly HustlePack[]): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const pack of packs) {
    if (!pack.id || ids.has(pack.id)) errors.push("Duplicate or missing hustle id: " + pack.id);
    ids.add(pack.id);
    if (!pack.name || !pack.riskLabel || !pack.skill || !pack.alternative || pack.stages.length < 1) errors.push("Incomplete hustle pack: " + pack.id);
    if (![pack.practice.minutes, pack.practice.cost, pack.practice.energy].every(v => Number.isSafeInteger(v) && v >= 0) || pack.practice.minutes <= 0) errors.push("Invalid practice: " + pack.id);
    for (const [i, stage] of pack.stages.entries()) if (
      ![stage.minSkill, stage.minutes, stage.energy, stage.entry, stage.minReward, stage.maxReward, stage.risk].every(v => Number.isSafeInteger(v) && v >= 0) ||
      stage.minutes <= 0 || stage.minutes > 1440 || stage.maxReward < stage.minReward || stage.risk > 100 ||
      (i > 0 && stage.minSkill <= pack.stages[i - 1].minSkill)
    ) errors.push("Invalid stage: " + pack.id);
    if (!pack.challenge.length || pack.challenge.some(c => !c.prompt || c.options.length < 2 || !Number.isInteger(c.best) || c.best < 0 || c.best >= c.options.length)) errors.push("Invalid challenge: " + pack.id);
  }
  return errors;
}
