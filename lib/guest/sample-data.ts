import rawData from "@/data/sample-skills.json";
import { SKILL_COLORS } from "@/lib/skill-colors";
import { addDays, daysBetween, todayLocalDateString } from "@/lib/dates";
import { computeStreakFromDates } from "@/lib/streaks";
import type { GoalType, PracticeSession, Skill } from "@/lib/types";

const GUEST_USER_ID = "guest";

interface RawSkill {
  id: string;
  name: string;
  color: string;
  goal: { type: GoalType; targetHours: number } | null;
  createdAt: string;
}

interface RawSession {
  id: string;
  skillId: string;
  durationMinutes: number;
  date: string;
  notes: string | null;
  createdAt: string;
}

interface RawData {
  skills: RawSkill[];
  sessions: RawSession[];
}

export interface GuestData {
  skills: Skill[];
  sessions: PracticeSession[];
}

/**
 * Loads the sample dataset for guest mode: no Supabase calls. Colors are
 * remapped to our 70s-earthy skill palette (the source data uses the
 * original emerald brand kit's hex values), and every date is shifted
 * forward so the most recent sample session lands on "today" — keeping
 * streaks alive for the demo per data/README.md's guidance, while
 * preserving all the relative gaps and clustering in the data.
 */
export function loadGuestData(): GuestData {
  const data = rawData as RawData;

  const latestSampleDate = data.sessions.reduce(
    (max, s) => (s.date > max ? s.date : max),
    data.sessions[0].date,
  );
  const shift = daysBetween(latestSampleDate, todayLocalDateString());

  const sessions: PracticeSession[] = data.sessions.map((s) => ({
    id: s.id,
    user_id: GUEST_USER_ID,
    skill_id: s.skillId,
    duration_minutes: s.durationMinutes,
    date: addDays(s.date, shift),
    notes: s.notes,
    created_at: s.createdAt,
    updated_at: s.createdAt,
  }));

  const skills: Skill[] = data.skills.map((s, i) => {
    const skillDates = sessions
      .filter((session) => session.skill_id === s.id)
      .map((session) => session.date);
    const { current, longest } = computeStreakFromDates(skillDates);

    return {
      id: s.id,
      user_id: GUEST_USER_ID,
      name: s.name,
      color: SKILL_COLORS[i % SKILL_COLORS.length].value,
      goal_type: s.goal?.type ?? null,
      goal_target_hours: s.goal?.targetHours ?? null,
      current_streak: current,
      longest_streak: longest,
      created_at: s.createdAt,
    };
  });

  return { skills, sessions };
}
