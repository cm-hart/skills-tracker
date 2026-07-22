"use client";

import { useState, useTransition } from "react";
import { deleteSessionAction } from "@/lib/actions/sessions";
import { Sheet, Button } from "@/components/ui";

interface DeleteSessionConfirmProps {
  open: boolean;
  onClose: () => void;
  sessionId: string;
  /** Overrides the real Server Action — used by guest mode's in-memory store. */
  deleteAction?: (id: string) => Promise<void>;
}

export function DeleteSessionConfirm({
  open,
  onClose,
  sessionId,
  deleteAction = deleteSessionAction,
}: DeleteSessionConfirmProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleDelete() {
    startTransition(async () => {
      try {
        await deleteAction(sessionId);
        onClose();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  }

  return (
    <Sheet open={open} onClose={onClose} variant="modal" title="Delete session?">
      <p className="text-sm text-text-secondary">
        {"This permanently deletes this session. This can't be undone."}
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
          {isPending ? "Deleting…" : "Delete session"}
        </Button>
      </div>
    </Sheet>
  );
}
