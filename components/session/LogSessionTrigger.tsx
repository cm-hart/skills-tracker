"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { SessionLogSheet } from "./SessionLogSheet";
import type { PracticeSession, Skill } from "@/lib/types";
import type { DataActions } from "@/lib/actions/types";

interface LogSessionTriggerProps {
  skills: Skill[];
  /** Most recent session, used to default the sheet to the last-logged skill. */
  mostRecentSession?: PracticeSession;
  /** Overrides the real Server Action — used by guest mode's in-memory store. */
  actions?: Pick<DataActions, "createSession">;
}

export function LogSessionTrigger({
  skills,
  mostRecentSession,
  actions,
}: LogSessionTriggerProps) {
  const [open, setOpen] = useState(false);

  if (skills.length === 0) return null;

  return (
    <>
      <Button onClick={() => setOpen(true)}>Log session</Button>
      <SessionLogSheet
        open={open}
        onClose={() => setOpen(false)}
        skills={skills}
        defaultSkillId={mostRecentSession?.skill_id}
        createAction={actions?.createSession}
      />
    </>
  );
}
