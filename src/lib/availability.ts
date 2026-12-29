import type { Preferences } from "@/lib/types/preferences";

export type BookingSchedule = Pick<
  Preferences,
  | "season_start_month"
  | "season_start_day"
  | "season_end_month"
  | "season_end_day"
  | "available_days"
>;

/**
 * Whether a date falls inside the season and on one of the weekly course days,
 * ignoring any override for that specific date.
 */
export function isDateInSchedule(date: Date, schedule: BookingSchedule): boolean {
  // Comparable month/day values (month * 100 + day)
  const dateVal = (date.getMonth() + 1) * 100 + date.getDate();
  const startVal = schedule.season_start_month * 100 + schedule.season_start_day;
  const endVal = schedule.season_end_month * 100 + schedule.season_end_day;
  if (dateVal < startVal || dateVal > endVal) return false;

  return schedule.available_days.includes(date.getDay());
}

/**
 * Whether a date is open for booking. An override always wins over the
 * schedule: 0 spots closes the date, anything else opens it, even when the
 * schedule has it closed.
 */
export function isDateOpen(
  date: Date,
  schedule: BookingSchedule,
  override: { available_spots: number | null } | undefined
): boolean {
  if (override) return override.available_spots !== 0;
  return isDateInSchedule(date, schedule);
}
