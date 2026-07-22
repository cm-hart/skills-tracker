export interface ParsedDuration {
  minutes: number | null;
  /** Set when the value is valid but unusually long (>8h) — a warning, not a rejection. */
  warning: string | null;
  error: string | null;
}

const HOURS_MINUTES_RE =
  /^(?:(\d+(?:\.\d+)?)\s*h(?:ours?|rs?)?)?\s*(?:(\d+(?:\.\d+)?)\s*m(?:in(?:ute)?s?)?)?$/i;
const PLAIN_NUMBER_RE = /^\d+(?:\.\d+)?$/;

/**
 * Accepts "45" (minutes), "1h 30m", or "1.5" (hours) — see
 * spec/core-requirements.md Session Logging acceptance criteria.
 */
export function parseDuration(input: string): ParsedDuration {
  const trimmed = input.trim();

  if (!trimmed) {
    return { minutes: null, warning: null, error: "Enter a duration." };
  }

  let minutes: number | null = null;

  const hm = trimmed.match(HOURS_MINUTES_RE);
  if (hm && (hm[1] || hm[2])) {
    const hours = hm[1] ? parseFloat(hm[1]) : 0;
    const mins = hm[2] ? parseFloat(hm[2]) : 0;
    minutes = Math.round(hours * 60 + mins);
  } else if (PLAIN_NUMBER_RE.test(trimmed)) {
    const value = parseFloat(trimmed);
    minutes = trimmed.includes(".") ? Math.round(value * 60) : Math.round(value);
  }

  if (minutes === null) {
    return {
      minutes: null,
      warning: null,
      error: 'Try a format like "45", "1h 30m", or "1.5".',
    };
  }

  if (minutes < 1) {
    return { minutes: null, warning: null, error: "Duration must be at least 1 minute." };
  }

  const warning =
    minutes > 8 * 60 ? "That's a long session — double check it looks right." : null;

  return { minutes, warning, error: null };
}

export function formatDurationDisplay(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}
