"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { parseDuration } from "@/lib/duration";
import { extractSessionFields } from "./parse-helpers";

export interface SessionFormState {
  error: string | null;
  warning?: string | null;
}

export async function createSessionAction(
  _prevState: SessionFormState,
  formData: FormData,
): Promise<SessionFormState> {
  const { skill_id, durationRaw, date, notes } = extractSessionFields(formData);

  if (!skill_id) {
    return { error: "Pick a skill." };
  }
  if (!date) {
    return { error: "Pick a date." };
  }

  const { minutes, warning, error } = parseDuration(durationRaw);
  if (error) {
    return { error };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be signed in." };
  }

  const { error: insertError } = await supabase.from("sessions").insert({
    user_id: user.id,
    skill_id,
    duration_minutes: minutes,
    date,
    notes: notes || null,
  });

  if (insertError) {
    return { error: insertError.message };
  }

  revalidatePath("/dashboard");
  return { error: null, warning };
}

export async function updateSessionAction(
  _prevState: SessionFormState,
  formData: FormData,
): Promise<SessionFormState> {
  const id = String(formData.get("id") ?? "");
  const { skill_id, durationRaw, date, notes } = extractSessionFields(formData);

  if (!id) {
    return { error: "Missing session id." };
  }
  if (!skill_id) {
    return { error: "Pick a skill." };
  }
  if (!date) {
    return { error: "Pick a date." };
  }

  const { minutes, warning, error } = parseDuration(durationRaw);
  if (error) {
    return { error };
  }

  const supabase = await createClient();
  const { error: updateError } = await supabase
    .from("sessions")
    .update({
      skill_id,
      duration_minutes: minutes,
      date,
      notes: notes || null,
    })
    .eq("id", id);

  if (updateError) {
    return { error: updateError.message };
  }

  revalidatePath("/dashboard");
  return { error: null, warning };
}

export async function deleteSessionAction(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("sessions").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
}
