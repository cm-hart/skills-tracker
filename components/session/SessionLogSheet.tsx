"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  createSessionAction,
  updateSessionAction,
  type SessionFormState,
} from "@/lib/actions/sessions";
import type { SessionFormActionFn } from "@/lib/actions/types";
import { todayLocalDateString, addDays, formatDateDisplay } from "@/lib/dates";
import { Sheet, Button, Select } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { PracticeSession, Skill } from "@/lib/types";

interface SessionLogSheetProps {
  open: boolean;
  onClose: () => void;
  skills: Skill[];
  /** Skill to default to for a brand new entry (most recently logged). */
  defaultSkillId?: string;
  /** Present when editing an existing session; omitted when logging a new one. */
  session?: PracticeSession;
  /** Overrides the real Server Actions — used by guest mode's in-memory store. */
  createAction?: SessionFormActionFn;
  updateAction?: SessionFormActionFn;
}

const DURATION_PRESETS = [
  { label: "15m", minutes: 15 },
  { label: "30m", minutes: 30 },
  { label: "45m", minutes: 45 },
  { label: "1h", minutes: 60 },
];

const initialState: SessionFormState = { error: null };

export function SessionLogSheet({
  open,
  onClose,
  skills,
  defaultSkillId,
  session,
  createAction = createSessionAction,
  updateAction = updateSessionAction,
}: SessionLogSheetProps) {
  const isEditing = !!session;
  const action = isEditing ? updateAction : createAction;
  const [state, formAction, pending] = useActionState(action, initialState);
  const hasSubmitted = useRef(false);
  const [justSaved, setJustSaved] = useState(false);

  const [date, setDate] = useState(session?.date ?? todayLocalDateString());
  const [durationText, setDurationText] = useState(
    session ? String(session.duration_minutes) : "",
  );
  const [notesOpen, setNotesOpen] = useState(!!session?.notes);

  const today = todayLocalDateString();
  const initialSkillId = session?.skill_id ?? defaultSkillId ?? skills[0]?.id;

  useEffect(() => {
    if (hasSubmitted.current && !pending && state.error === null) {
      setJustSaved(true);
      const timeout = setTimeout(() => {
        setJustSaved(false);
        onClose();
      }, 1000);
      return () => clearTimeout(timeout);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, pending]);

  return (
    <Sheet
      open={open}
      onClose={onClose}
      variant="sheet"
      title={isEditing ? "Edit session" : "Log session"}
    >
      {justSaved ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col items-center gap-3 py-6 text-center"
        >
          {!isEditing && date === today && (
            <svg
              width={48}
              height={48}
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              style={{ animation: "sunburst-pulse 0.5s ease-out" }}
            >
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i * Math.PI) / 4;
                const x1 = 12 + Math.cos(angle) * 6;
                const y1 = 12 + Math.sin(angle) * 6;
                const x2 = 12 + Math.cos(angle) * 11;
                const y2 = 12 + Math.sin(angle) * 11;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="var(--color-streak)"
                    strokeWidth={2}
                    strokeLinecap="round"
                  />
                );
              })}
              <circle cx={12} cy={12} r={5} fill="var(--color-streak)" />
            </svg>
          )}
          <p className="font-heading text-lg text-success">Session logged!</p>
        </div>
      ) : (
        <form
          action={(formData) => {
            hasSubmitted.current = true;
            formAction(formData);
          }}
          className="flex flex-col gap-4"
        >
          {isEditing && <input type="hidden" name="id" value={session.id} />}

          <Select label="Skill" name="skill_id" defaultValue={initialSkillId} required>
            {skills.map((skill) => (
              <option key={skill.id} value={skill.id}>
                {skill.name}
              </option>
            ))}
          </Select>

          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-text-secondary font-body">
              Date
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous day"
                onClick={() => setDate((d) => addDays(d, -1))}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-text-secondary hover:bg-bg-tertiary"
              >
                ←
              </button>
              <input type="hidden" name="date" value={date} />
              <span className="flex-1 rounded-md border border-border bg-surface px-3 py-2 text-center text-text-primary font-body">
                {formatDateDisplay(date)}
              </span>
              <button
                type="button"
                aria-label="Next day"
                disabled={date >= today}
                onClick={() => setDate((d) => addDays(d, 1))}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-text-secondary hover:bg-bg-tertiary disabled:cursor-not-allowed disabled:opacity-40"
              >
                →
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-text-secondary font-body">
              Duration
            </span>
            <div className="flex flex-wrap gap-2">
              {DURATION_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setDurationText(String(preset.minutes))}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-sm font-body transition-colors",
                    durationText === String(preset.minutes)
                      ? "border-accent bg-accent-subtle text-accent-hover"
                      : "border-border text-text-secondary hover:bg-bg-tertiary",
                  )}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <input
              name="duration"
              value={durationText}
              onChange={(e) => setDurationText(e.target.value)}
              placeholder='e.g. "45", "1h 30m", or "1.5"'
              className="h-10 rounded-md border border-border bg-surface px-3 text-base text-text-primary font-body placeholder:text-text-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent"
              required
            />
          </div>

          {notesOpen ? (
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-text-secondary font-body">
                Notes
              </span>
              <textarea
                name="notes"
                rows={3}
                defaultValue={session?.notes ?? ""}
                className="rounded-md border border-border bg-surface px-3 py-2 text-base text-text-primary font-body focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent"
              />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setNotesOpen(true)}
              className="self-start text-sm text-accent hover:underline"
            >
              + Add notes
            </button>
          )}

          {state.warning && (
            <p className="text-sm text-warning">{state.warning}</p>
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
              {pending ? "Saving…" : isEditing ? "Save changes" : "Log session"}
            </Button>
          </div>
        </form>
      )}
    </Sheet>
  );
}
