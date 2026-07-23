"use client";

import { useState } from "react";
import { Dropdown } from "@/components/ui";
import { SessionLogSheet } from "@/components/session/SessionLogSheet";
import type { PracticeSession, Skill } from "@/lib/types";
import type { DataActions } from "@/lib/actions/types";

interface QuickAddMenuProps {
  skills: Skill[];
  /** Most recent session, used to default the sheet to the last-logged skill. */
  mostRecentSession?: PracticeSession;
  /** Overrides the real Server Action — used by guest mode's in-memory store. */
  actions?: Pick<DataActions, "createSession">;
  onAddSkill: () => void;
}

export function QuickAddMenu({
  skills,
  mostRecentSession,
  actions,
  onAddSkill,
}: QuickAddMenuProps) {
  const [sessionOpen, setSessionOpen] = useState(false);

  const items = [
    ...(skills.length > 0
      ? [{ label: "Log session", onSelect: () => setSessionOpen(true) }]
      : []),
    { label: "Add skill", onSelect: onAddSkill },
  ];

  return (
    <>
      <Dropdown
        ariaLabel="Quick add"
        align="right"
        trigger={<span aria-hidden="true">+</span>}
        items={items}
      />
      {skills.length > 0 && (
        <SessionLogSheet
          open={sessionOpen}
          onClose={() => setSessionOpen(false)}
          skills={skills}
          defaultSkillId={mostRecentSession?.skill_id}
          createAction={actions?.createSession}
        />
      )}
    </>
  );
}
