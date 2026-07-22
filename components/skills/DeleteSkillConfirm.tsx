"use client";

import { useState, useTransition } from "react";
import { deleteSkillAction } from "@/lib/actions/skills";
import { Sheet, Button } from "@/components/ui";
import type { Skill } from "@/lib/types";

interface DeleteSkillConfirmProps {
  open: boolean;
  onClose: () => void;
  skill: Skill;
  /** Overrides the real Server Action — used by guest mode's in-memory store. */
  deleteAction?: (id: string) => Promise<void>;
}

export function DeleteSkillConfirm({
  open,
  onClose,
  skill,
  deleteAction = deleteSkillAction,
}: DeleteSkillConfirmProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleDelete() {
    startTransition(async () => {
      try {
        await deleteAction(skill.id);
        onClose();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  }

  return (
    <Sheet open={open} onClose={onClose} variant="modal" title="Delete skill?">
      <p className="text-sm text-text-secondary">
        This permanently deletes <strong>{skill.name}</strong>
        {" and all of its logged practice sessions. This can't be undone."}
      </p>

      {error && (
        <p role="alert" className="mt-3 text-sm text-error">
          {error}
        </p>
      )}

      <div className="mt-6 flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button
          type="button"
          variant="danger"
          onClick={handleDelete}
          disabled={isPending}
        >
          {isPending ? "Deleting…" : "Delete skill"}
        </Button>
      </div>
    </Sheet>
  );
}
