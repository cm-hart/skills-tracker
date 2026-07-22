export type GoalType = "weekly" | "total";

export interface Skill {
  id: string;
  user_id: string;
  name: string;
  color: string;
  goal_type: GoalType | null;
  goal_target_hours: number | null;
  current_streak: number;
  longest_streak: number;
  created_at: string;
}

export interface PracticeSession {
  id: string;
  user_id: string;
  skill_id: string;
  duration_minutes: number;
  date: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}
