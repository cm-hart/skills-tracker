import { createClient } from "@/lib/supabase/server";
import type { PracticeSession } from "@/lib/types";

/**
 * Fetches all of a user's sessions in one round trip. The dashboard derives
 * everything from this single array — recent list, featured skill, per-skill
 * progress, overall streak, and heatmap — rather than issuing a separate
 * query per widget. Capped well above realistic personal-tracker scale.
 */
export async function getAllSessions(limit = 2000): Promise<PracticeSession[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("sessions")
    .select("*")
    .order("date", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(error.message);
  }

  return data as PracticeSession[];
}
