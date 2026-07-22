import type { GoalType } from "@/lib/types";

/** Shared by the real Server Actions and guest mode's in-memory actions, so validation never drifts between the two. */
export function parseGoalFields(formData: FormData) {
  const goalType = String(formData.get("goal_type") ?? "");
  const goalTargetHoursRaw = String(formData.get("goal_target_hours") ?? "");

  const goal_type: GoalType | null =
    goalType === "weekly" || goalType === "total" ? goalType : null;
  const goal_target_hours =
    goal_type && goalTargetHoursRaw ? Number(goalTargetHoursRaw) : null;

  return { goal_type, goal_target_hours };
}

export function extractSessionFields(formData: FormData) {
  const skill_id = String(formData.get("skill_id") ?? "");
  const durationRaw = String(formData.get("duration") ?? "");
  const date = String(formData.get("date") ?? "");
  const notes = String(formData.get("notes") ?? "").trim();

  return { skill_id, durationRaw, date, notes };
}
