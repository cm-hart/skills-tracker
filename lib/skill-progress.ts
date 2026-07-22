import { addDays, todayLocalDateString } from "@/lib/dates";
import type { PracticeSession, Skill } from "@/lib/types";

export interface SkillProgress {
  totalMinutes: number;
  weeklyMinutes: number;
  /** null when the skill has no goal — dashboard shows total hours instead of a ring. */
  goalPercent: number | null;
}

/** Trailing 7 days including today — not a calendar-week boundary. */
export function computeSkillProgress(
  skill: Skill,
  sessions: PracticeSession[],
): SkillProgress {
  const weekStart = addDays(todayLocalDateString(), -6);
  let totalMinutes = 0;
  let weeklyMinutes = 0;

  for (const s of sessions) {
    if (s.skill_id !== skill.id) continue;
    totalMinutes += s.duration_minutes;
    if (s.date >= weekStart) weeklyMinutes += s.duration_minutes;
  }

  let goalPercent: number | null = null;
  if (skill.goal_type && skill.goal_target_hours) {
    const relevantMinutes =
      skill.goal_type === "weekly" ? weeklyMinutes : totalMinutes;
    goalPercent = Math.min(
      100,
      (relevantMinutes / (skill.goal_target_hours * 60)) * 100,
    );
  }

  return { totalMinutes, weeklyMinutes, goalPercent };
}

/** Most recently practiced skill, falling back to the first-created skill for new users with no sessions yet. */
export function selectFeaturedSkill(
  skills: Skill[],
  sessions: PracticeSession[],
): Skill | undefined {
  if (sessions.length > 0) {
    const featured = skills.find((s) => s.id === sessions[0].skill_id);
    if (featured) return featured;
  }
  return skills[0];
}
