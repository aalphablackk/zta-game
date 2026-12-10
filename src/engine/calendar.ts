import type { GameClock } from "./types";

export const MINUTES_PER_DAY = 1440;

export function formatGameTime(minuteOfDay: number): string {
  if (!Number.isInteger(minuteOfDay) || minuteOfDay < 0 || minuteOfDay > MINUTES_PER_DAY) {
    throw new Error("Minute must be within the current day.");
  }
  if (minuteOfDay === MINUTES_PER_DAY) return "24:00";
  return `${String(Math.floor(minuteOfDay / 60)).padStart(2, "0")}:${String(minuteOfDay % 60).padStart(2, "0")}`;
}

export function assertClock(clock: GameClock): void {
  if (
    !Number.isInteger(clock.day) ||
    !Number.isInteger(clock.minuteOfDay) ||
    !Number.isInteger(clock.remainingMinutes) ||
    clock.day < 1 ||
    clock.minuteOfDay < 0 ||
    clock.minuteOfDay > MINUTES_PER_DAY ||
    clock.remainingMinutes < 0 ||
    clock.remainingMinutes > MINUTES_PER_DAY ||
    clock.minuteOfDay + clock.remainingMinutes !== MINUTES_PER_DAY
  ) {
    throw new Error("Invalid game clock invariant.");
  }
}
