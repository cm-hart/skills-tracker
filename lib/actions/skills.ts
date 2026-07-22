"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { parseGoalFields } from "./parse-helpers";

export interface SkillFormState {
  error: string | null;
}

export async function createSkillAction(
  _prevState: SkillFormState,
  formData: FormData,
): Promise<SkillFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const color = String(formData.get("color") ?? "").trim();

  if (!name) {
    return { error: "Give the skill a name." };
  }
  if (!color) {
    return { error: "Pick a color." };
  }

  const { goal_type, goal_target_hours } = parseGoalFields(formData);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be signed in." };
  }

  const { error } = await supabase.from("skills").insert({
    user_id: user.id,
    name,
    color,
    goal_type,
    goal_target_hours,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  return { error: null };
}

export async function updateSkillAction(
  _prevState: SkillFormState,
  formData: FormData,
): Promise<SkillFormState> {
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const color = String(formData.get("color") ?? "").trim();

  if (!id) {
    return { error: "Missing skill id." };
  }
  if (!name) {
    return { error: "Give the skill a name." };
  }

  const { goal_type, goal_target_hours } = parseGoalFields(formData);

  const supabase = await createClient();
  const { error } = await supabase
    .from("skills")
    .update({ name, color, goal_type, goal_target_hours })
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  return { error: null };
}

export async function deleteSkillAction(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("skills").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
}
