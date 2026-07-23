"use client";

import { useState } from "react";
import { Button, Card, AnimatedNumber } from "@/components/ui";
import { SkillFormModal } from "@/components/skills/SkillFormModal";
import { DeleteSkillConfirm } from "@/components/skills/DeleteSkillConfirm";
import { SessionsList } from "@/components/session/SessionsList";
import { SkillCard } from "./SkillCard";
import { QuickAddMenu } from "./QuickAddMenu";
import { HeatmapCalendar } from "./HeatmapCalendar";
import { computeSkillProgress, selectFeaturedSkill } from "@/lib/skill-progress";
import { computeStreakFromDates, isStreakAtRisk } from "@/lib/streaks";
import { cn } from "@/lib/cn";
import type { PracticeSession, Skill } from "@/lib/types";
import type { DataActions } from "@/lib/actions/types";

interface DashboardBentoProps {
  skills: Skill[];
  sessions: PracticeSession[];
  /** Overrides the real Server Actions — used by guest mode's in-memory store. */
  actions?: DataActions;
}

function lastPracticeDate(skillId: string, sessions: PracticeSession[]): string | null {
  return sessions.find((s) => s.skill_id === skillId)?.date ?? null;
}

export function DashboardBento({ skills, sessions, actions }: DashboardBentoProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | undefined>();
  const [deletingSkill, setDeletingSkill] = useState<Skill | undefined>();

  function openAddSkill() {
    setEditingSkill(undefined);
    setFormOpen(true);
  }

  const overallStreak = computeStreakFromDates(sessions.map((s) => s.date));
  const overallAtRisk = isStreakAtRisk(sessions[0]?.date ?? null);

  const skillsHeaderRow = (
    <div className="flex items-center justify-between gap-4">
      <h2 className="font-heading text-xl text-text-primary">Your skills</h2>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <span className="block text-xs text-text-tertiary font-body">
            Overall streak
          </span>
          <span
            className={cn(
              "font-mono text-lg font-bold",
              overallAtRisk ? "text-warning" : "text-text-primary",
            )}
          >
            <AnimatedNumber
              value={overallStreak.current}
              formatter={(v) => `${Math.round(v)}d`}
            />
          </span>
        </div>
        <QuickAddMenu
          skills={skills}
          mostRecentSession={sessions[0]}
          actions={actions}
          onAddSkill={openAddSkill}
        />
      </div>
    </div>
  );

  if (skills.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        <h1 className="font-heading text-2xl text-text-primary">Dashboard</h1>
        {skillsHeaderRow}
        <Card className="flex flex-col items-center gap-3 py-10 text-center">
          <p className="text-text-secondary">
            No skills yet — add your first one to start logging sessions.
          </p>
          <Button onClick={openAddSkill}>Add skill</Button>
        </Card>
        <SkillFormModal
          key="new"
          open={formOpen}
          onClose={() => setFormOpen(false)}
          existingSkillCount={skills.length}
          createAction={actions?.createSkill}
        />
      </div>
    );
  }

  const featured = selectFeaturedSkill(skills, sessions);
  const orderedSkills = featured
    ? [featured, ...skills.filter((s) => s.id !== featured.id)]
    : skills;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-heading text-2xl text-text-primary">Dashboard</h1>

      <div className="flex flex-col gap-3">
        {skillsHeaderRow}
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {orderedSkills.map((skill) => (
            <li key={skill.id}>
              <SkillCard
                skill={skill}
                featured={skill.id === featured?.id}
                progress={computeSkillProgress(skill, sessions)}
                atRisk={isStreakAtRisk(lastPracticeDate(skill.id, sessions))}
                onEdit={() => {
                  setEditingSkill(skill);
                  setFormOpen(true);
                }}
                onDelete={() => setDeletingSkill(skill)}
              />
            </li>
          ))}
        </ul>
      </div>

      <HeatmapCalendar sessions={sessions} skills={skills} />

      <div className="flex flex-col gap-3">
        <h2 className="font-heading text-xl text-text-primary">
          Recent sessions
        </h2>
        <SessionsList
          sessions={sessions}
          skills={skills}
          initialCount={5}
          actions={actions}
        />
      </div>

      <SkillFormModal
        key={editingSkill?.id ?? "new"}
        open={formOpen}
        onClose={() => setFormOpen(false)}
        skill={editingSkill}
        existingSkillCount={skills.length}
        createAction={actions?.createSkill}
        updateAction={actions?.updateSkill}
      />

      {deletingSkill && (
        <DeleteSkillConfirm
          open={!!deletingSkill}
          onClose={() => setDeletingSkill(undefined)}
          skill={deletingSkill}
          deleteAction={actions?.deleteSkill}
        />
      )}
    </div>
  );
}
