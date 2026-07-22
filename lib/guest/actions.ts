"use client";

import { useMemo } from "react";
import { useGuestStore } from "./store";
import { parseGoalFields, extractSessionFields } from "@/lib/actions/parse-helpers";
import { parseDuration } from "@/lib/duration";
import { computeStreakFromDates } from "@/lib/streaks";
import type { DataActions } from "@/lib/actions/types";
import type { PracticeSession, Skill } from "@/lib/types";

function sortSessions(sessions: PracticeSession[]): PracticeSession[] {
  return [...sessions].sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return a.created_at < b.created_at ? 1 : -1;
  });
}

function withRecalculatedStreak(
  skills: Skill[],
  skillId: string,
  sessions: PracticeSession[],
): Skill[] {
  const dates = sessions.filter((s) => s.skill_id === skillId).map((s) => s.date);
  const { current, longest } = computeStreakFromDates(dates);
  return skills.map((s) =>
    s.id === skillId
      ? { ...s, current_streak: current, longest_streak: longest }
      : s,
  );
}

/**
 * Mirrors the real Server Actions in lib/actions/ exactly — same
 * validation, same shapes — but mutates the in-memory guest store instead
 * of Supabase, and recomputes cached skill streaks itself since there's no
 * DB trigger backing guest mode.
 */
export function useGuestActions(): DataActions {
  const { setSkills, setSessions } = useGuestStore();

  return useMemo(
    () => ({
      async createSkill(_prevState, formData) {
        const name = String(formData.get("name") ?? "").trim();
        const color = String(formData.get("color") ?? "").trim();
        if (!name) return { error: "Give the skill a name." };
        if (!color) return { error: "Pick a color." };

        const { goal_type, goal_target_hours } = parseGoalFields(formData);
        const newSkill: Skill = {
          id: crypto.randomUUID(),
          user_id: "guest",
          name,
          color,
          goal_type,
          goal_target_hours,
          current_streak: 0,
          longest_streak: 0,
          created_at: new Date().toISOString(),
        };
        setSkills((prev) => [...prev, newSkill]);
        return { error: null };
      },

      async updateSkill(_prevState, formData) {
        const id = String(formData.get("id") ?? "");
        const name = String(formData.get("name") ?? "").trim();
        const color = String(formData.get("color") ?? "").trim();
        if (!id) return { error: "Missing skill id." };
        if (!name) return { error: "Give the skill a name." };

        const { goal_type, goal_target_hours } = parseGoalFields(formData);
        setSkills((prev) =>
          prev.map((s) =>
            s.id === id ? { ...s, name, color, goal_type, goal_target_hours } : s,
          ),
        );
        return { error: null };
      },

      async deleteSkill(id) {
        setSkills((prev) => prev.filter((s) => s.id !== id));
        setSessions((prev) => prev.filter((s) => s.skill_id !== id));
      },

      async createSession(_prevState, formData) {
        const { skill_id, durationRaw, date, notes } = extractSessionFields(formData);
        if (!skill_id) return { error: "Pick a skill." };
        if (!date) return { error: "Pick a date." };

        const { minutes, warning, error } = parseDuration(durationRaw);
        if (error) return { error };

        const now = new Date().toISOString();
        const newSession: PracticeSession = {
          id: crypto.randomUUID(),
          user_id: "guest",
          skill_id,
          duration_minutes: minutes!,
          date,
          notes: notes || null,
          created_at: now,
          updated_at: now,
        };

        setSessions((prev) => {
          const sorted = sortSessions([...prev, newSession]);
          setSkills((prevSkills) =>
            withRecalculatedStreak(prevSkills, skill_id, sorted),
          );
          return sorted;
        });
        return { error: null, warning };
      },

      async updateSession(_prevState, formData) {
        const id = String(formData.get("id") ?? "");
        const { skill_id, durationRaw, date, notes } = extractSessionFields(formData);
        if (!id) return { error: "Missing session id." };
        if (!skill_id) return { error: "Pick a skill." };
        if (!date) return { error: "Pick a date." };

        const { minutes, warning, error } = parseDuration(durationRaw);
        if (error) return { error };

        let affectedSkillIds: string[] = [];
        setSessions((prev) => {
          const old = prev.find((s) => s.id === id);
          affectedSkillIds = old && old.skill_id !== skill_id
            ? [old.skill_id, skill_id]
            : [skill_id];

          const updated = prev.map((s) =>
            s.id === id
              ? {
                  ...s,
                  skill_id,
                  duration_minutes: minutes!,
                  date,
                  notes: notes || null,
                  updated_at: new Date().toISOString(),
                }
              : s,
          );
          const sorted = sortSessions(updated);

          setSkills((prevSkills) =>
            affectedSkillIds.reduce(
              (acc, sid) => withRecalculatedStreak(acc, sid, sorted),
              prevSkills,
            ),
          );

          return sorted;
        });

        return { error: null, warning };
      },

      async deleteSession(id) {
        setSessions((prev) => {
          const target = prev.find((s) => s.id === id);
          const remaining = prev.filter((s) => s.id !== id);
          if (target) {
            setSkills((prevSkills) =>
              withRecalculatedStreak(prevSkills, target.skill_id, remaining),
            );
          }
          return remaining;
        });
      },
    }),
    [setSkills, setSessions],
  );
}
