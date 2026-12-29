import { assertClock } from "./calendar";
import { applySleep } from "./health";
import { housingEnergyBenefit } from "./lifeSystems";
import type { ActivityDefinition, GameState } from "./types";

const categories = [
  { id: "work", label: "Work" },
  { id: "learning", label: "Learning" },
  { id: "creative", label: "Creative" },
  { id: "social", label: "Social" },
  { id: "care", label: "Care" },
  { id: "rest", label: "Rest" },
] as const satisfies readonly { id: ActivityDefinition["category"]; label: string }[];

/** Preview personal time and sleep recovery without committing the day or revealing market results. */
export function reviewDay(game: GameState, requestedSleepMinutes: number) {
  assertClock(game.clock);
  const sleepMinutes = Math.min(
    game.clock.remainingMinutes,
    Math.max(0, Number.isFinite(requestedSleepMinutes) ? Math.trunc(requestedSleepMinutes) : 0),
  );
  const housingBonus = housingEnergyBenefit(game);
  const recoveryBase = { ...game, health: { ...game.health, energy: Math.max(0, Math.min(100, game.health.energy + housingBonus)) } };
  const afterSleep = applySleep(recoveryBase, sleepMinutes, 1).health;
  const activities = game.completedActivities;
  const time = categories.map(category => ({
    ...category,
    minutes: activities.filter(activity => activity.category === category.id)
      .reduce((total, activity) => total + activity.durationMinutes, 0),
  }));
  return {
    sleepMinutes,
    activeMinutes: game.clock.minuteOfDay,
    remainingMinutes: game.clock.remainingMinutes,
    unallocatedMinutes: game.clock.remainingMinutes - sleepMinutes,
    belowTargetMinutes: Math.max(0, 480 - sleepMinutes),
    activities: activities.length,
    earnedCents: activities.reduce((total, activity) => total + activity.moneyRewardCents, 0),
    spentCents: activities.reduce((total, activity) => total + activity.moneyCostCents, 0),
    time,
    housingBonus,
    afterSleep,
  };
}
