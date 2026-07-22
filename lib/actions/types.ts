import type { SkillFormState } from "./skills";
import type { SessionFormState } from "./sessions";

export type SkillFormActionFn = (
  prevState: SkillFormState,
  formData: FormData,
) => Promise<SkillFormState>;

export type SessionFormActionFn = (
  prevState: SessionFormState,
  formData: FormData,
) => Promise<SessionFormState>;

/**
 * Swappable CRUD implementation: real Server Actions hitting Supabase for
 * authenticated users, or in-memory mutators for guest mode. Components
 * default to the real actions when this isn't provided.
 */
export interface DataActions {
  createSkill: SkillFormActionFn;
  updateSkill: SkillFormActionFn;
  deleteSkill: (id: string) => Promise<void>;
  createSession: SessionFormActionFn;
  updateSession: SessionFormActionFn;
  deleteSession: (id: string) => Promise<void>;
}
