/**
 * Local-date helpers. Sessions store `date` as a plain SQL date — the
 * calendar day the session happened on on the user's own clock — never a
 * timestamptz derived from server time, which would drift across
 * timezones. Always build/compare dates from local Date components
 * (getFullYear/getMonth/getDate), never toISOString() (UTC-based).
 */

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function toLocalDateString(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function todayLocalDateString(): string {
  return toLocalDateString(new Date());
}

function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(dateStr: string, delta: number): string {
  const d = parseLocalDate(dateStr);
  d.setDate(d.getDate() + delta);
  return toLocalDateString(d);
}

/** Whole days from `a` to `b` (positive when `b` is later). */
export function daysBetween(a: string, b: string): number {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((parseLocalDate(b).getTime() - parseLocalDate(a).getTime()) / msPerDay);
}

export function formatDateDisplay(dateStr: string): string {
  const today = todayLocalDateString();
  const yesterday = addDays(today, -1);

  if (dateStr === today) return "Today";
  if (dateStr === yesterday) return "Yesterday";

  const d = parseLocalDate(dateStr);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
