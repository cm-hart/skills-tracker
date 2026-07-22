import { addDays, todayLocalDateString } from "@/lib/dates";

export interface StreakResult {
  current: number;
  longest: number;
}

/**
 * Computes current/longest streak from a list of distinct practice dates.
 * Mirrors the logic in supabase/schema.sql's recalc_skill_streak() — kept
 * here too so the overall (cross-skill) streak, which isn't cached in the
 * DB, can be computed the same way on read.
 */
export function computeStreakFromDates(dates: string[]): StreakResult {
  const sorted = Array.from(new Set(dates)).sort();

  let run = 0;
  let longest = 0;
  let prev: string | null = null;
  let latest: string | null = null;

  for (const date of sorted) {
    run = prev !== null && date === addDays(prev, 1) ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = date;
    latest = date;
  }

  const today = todayLocalDateString();
  const yesterday = addDays(today, -1);
  const current = latest !== null && latest >= yesterday ? run : 0;

  return { current, longest };
}

/**
 * A streak is "at risk" once the day isn't over yet but today hasn't been
 * logged — i.e. last practice was yesterday. If today is already logged,
 * or the streak is already broken/inactive, it isn't "at risk".
 */
export function isStreakAtRisk(lastPracticeDate: string | null): boolean {
  if (!lastPracticeDate) return false;
  const today = todayLocalDateString();
  const yesterday = addDays(today, -1);
  return lastPracticeDate === yesterday;
}
