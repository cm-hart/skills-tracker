"use client";

import { useState } from "react";
import { Card, Button } from "@/components/ui";
import { formatDateDisplay } from "@/lib/dates";
import { formatDurationDisplay } from "@/lib/duration";
import { SessionLogSheet } from "./SessionLogSheet";
import { DeleteSessionConfirm } from "./DeleteSessionConfirm";
import type { PracticeSession, Skill } from "@/lib/types";
import type { DataActions } from "@/lib/actions/types";

interface SessionsListProps {
  sessions: PracticeSession[];
  skills: Skill[];
  /** Sessions shown before the "View all" expansion. */
  initialCount?: number;
  /** Overrides the real Server Actions — used by guest mode's in-memory store. */
  actions?: Pick<DataActions, "updateSession" | "deleteSession">;
}

export function SessionsList({
  sessions,
  skills,
  initialCount = 5,
  actions,
}: SessionsListProps) {
  const [editingSession, setEditingSession] = useState<PracticeSession | undefined>();
  const [deletingId, setDeletingId] = useState<string | undefined>();
  const [expanded, setExpanded] = useState(false);

  const skillById = new Map(skills.map((s) => [s.id, s]));

  if (sessions.length === 0) {
    return (
      <Card>
        <p className="text-text-secondary">
          No sessions logged yet — log your first one above.
        </p>
      </Card>
    );
  }

  const visible = expanded ? sessions : sessions.slice(0, initialCount);

  return (
    <div className="flex flex-col gap-2">
      <ul className="flex flex-col gap-2">
      {visible.map((session) => {
        const skill = skillById.get(session.skill_id);
        return (
          <li key={session.id}>
            <Card className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: skill?.color ?? "var(--color-border)" }}
                />
                <div>
                  <p className="text-text-primary font-body">
                    <strong>{skill?.name ?? "Unknown skill"}</strong>
                    {" — "}
                    {formatDurationDisplay(session.duration_minutes)}
                    {" · "}
                    {formatDateDisplay(session.date)}
                  </p>
                  {session.notes && (
                    <p className="text-sm text-text-tertiary">{session.notes}</p>
                  )}
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setEditingSession(session)}
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setDeletingId(session.id)}
                >
                  Delete
                </Button>
              </div>
            </Card>
          </li>
        );
      })}
      </ul>

      {!expanded && sessions.length > initialCount && (
        <Button
          variant="secondary"
          size="sm"
          className="self-start"
          onClick={() => setExpanded(true)}
        >
          View all {sessions.length} sessions
        </Button>
      )}

      {editingSession && (
        <SessionLogSheet
          key={editingSession.id}
          open={!!editingSession}
          onClose={() => setEditingSession(undefined)}
          skills={skills}
          session={editingSession}
          updateAction={actions?.updateSession}
        />
      )}

      {deletingId && (
        <DeleteSessionConfirm
          open={!!deletingId}
          onClose={() => setDeletingId(undefined)}
          sessionId={deletingId}
          deleteAction={actions?.deleteSession}
        />
      )}
    </div>
  );
}
