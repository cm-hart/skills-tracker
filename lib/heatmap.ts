import { addDays } from "@/lib/dates";
import type { PracticeSession } from "@/lib/types";

export type HeatmapIntensity = 0 | 1 | 2 | 3;

export interface HeatmapDay {
  date: string;
  minutes: number;
  intensity: HeatmapIntensity;
}

/** Thresholds per PLAN.md section 2: <30min light, 30-60 medium, 60+ heavy. */
export function bucketIntensity(minutes: number): HeatmapIntensity {
  if (minutes <= 0) return 0;
  if (minutes < 30) return 1;
  if (minutes <= 60) return 2;
  return 3;
}

/**
 * Fills in every day in [startDate, endDate] (inclusive) so the calendar
 * grid renders continuously, including zero-activity days.
 */
export function buildHeatmapGrid(
  totalsByDate: Map<string, number>,
  startDate: string,
  endDate: string,
): HeatmapDay[] {
  const days: HeatmapDay[] = [];
  let cursor = startDate;

  while (cursor <= endDate) {
    const minutes = totalsByDate.get(cursor) ?? 0;
    days.push({ date: cursor, minutes, intensity: bucketIntensity(minutes) });
    cursor = addDays(cursor, 1);
  }

  return days;
}

/** Sums duration_minutes per date from an in-memory sessions array, optionally filtered to one skill. */
export function aggregateSessionsByDate(
  sessions: Pick<PracticeSession, "date" | "duration_minutes" | "skill_id">[],
  skillId?: string,
): Map<string, number> {
  const totals = new Map<string, number>();
  for (const s of sessions) {
    if (skillId && s.skill_id !== skillId) continue;
    totals.set(s.date, (totals.get(s.date) ?? 0) + s.duration_minutes);
  }
  return totals;
}
