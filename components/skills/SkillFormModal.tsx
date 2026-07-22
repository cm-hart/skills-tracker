"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  createSkillAction,
  updateSkillAction,
  type SkillFormState,
} from "@/lib/actions/skills";
import type { SkillFormActionFn } from "@/lib/actions/types";
import { SKILL_COLORS, defaultSkillColor } from "@/lib/skill-colors";
import { Sheet, Button, Input, Select } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Skill } from "@/lib/types";

interface SkillFormModalProps {
  open: boolean;
  onClose: () => void;
  /** Present when editing an existing skill; omitted when creating one. */
  skill?: Skill;
  /** Used to round-robin a sensible default color for a new skill. */
  existingSkillCount?: number;
  /** Overrides the real Server Actions — used by guest mode's in-memory store. */
  createAction?: SkillFormActionFn;
  updateAction?: SkillFormActionFn;
}

const initialState: SkillFormState = { error: null };

export function SkillFormModal({
  open,
  onClose,
  skill,
  existingSkillCount = 0,
  createAction = createSkillAction,
  updateAction = updateSkillAction,
}: SkillFormModalProps) {
  const isEditing = !!skill;
  const action = isEditing ? updateAction : createAction;
  const [state, formAction, pending] = useActionState(action, initialState);
  const hasSubmitted = useRef(false);

  // Parent should pass `key={skill?.id ?? "new"}` so this component remounts
  // (resetting this local state) when switching between add and edit.
  const [selectedColor, setSelectedColor] = useState(
    skill?.color ?? defaultSkillColor(existingSkillCount),
  );
  const [goalType, setGoalType] = useState(skill?.goal_type ?? "");

  useEffect(() => {
    if (hasSubmitted.current && !pending && state.error === null) {
      onClose();
    }
  }, [state, pending, onClose]);

  return (
    <Sheet
      open={open}
      onClose={onClose}
      variant="modal"
      title={isEditing ? "Edit skill" : "Add a skill"}
    >
      <form
        action={(formData) => {
          hasSubmitted.current = true;
          formAction(formData);
        }}
        className="flex flex-col gap-4"
      >
        {isEditing && <input type="hidden" name="id" value={skill.id} />}
        <input type="hidden" name="color" value={selectedColor} />

        <Input
          label="Skill name"
          name="name"
          defaultValue={skill?.name}
          placeholder="Guitar"
          required
        />

        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-text-secondary font-body">
            Color
          </span>
          <div className="flex flex-wrap gap-2">
            {SKILL_COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                aria-label={c.name}
                aria-pressed={selectedColor === c.value}
                onClick={() => setSelectedColor(c.value)}
                className={cn(
                  "h-8 w-8 rounded-full border-2 transition-transform",
                  selectedColor === c.value
                    ? "border-text-primary scale-110"
                    : "border-transparent",
                )}
                style={{ backgroundColor: c.value }}
              />
            ))}
          </div>
        </div>

        <Select
          label="Goal (optional)"
          name="goal_type"
          value={goalType}
          onChange={(e) => setGoalType(e.target.value)}
        >
          <option value="">No goal</option>
          <option value="weekly">Weekly hours</option>
          <option value="total">Total hours</option>
        </Select>

        {goalType && (
          <Input
            label="Target hours"
            name="goal_target_hours"
            type="number"
            min={0.5}
            step={0.5}
            defaultValue={skill?.goal_target_hours ?? undefined}
            required
          />
        )}

        {state.error && (
          <p role="alert" className="text-sm text-error">
            {state.error}
          </p>
        )}

        <div className="mt-2 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={pending}>
            {pending ? "Saving…" : isEditing ? "Save changes" : "Add skill"}
          </Button>
        </div>
      </form>
    </Sheet>
  );
}
