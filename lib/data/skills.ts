import { createClient } from "@/lib/supabase/server";
import type { Skill } from "@/lib/types";

export async function getSkills(): Promise<Skill[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("skills")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data as Skill[];
}
