"use client";

import { useState } from "react";
import { Button, Card, AnimatedNumber } from "@/components/ui";
import { SkillFormModal } from "@/components/skills/SkillFormModal";
import { DeleteSkillConfirm } from "@/components/skills/DeleteSkillConfirm";
import { SessionsList } from "@/components/session/SessionsList";
import { FeaturedSkillCard } from "./FeaturedSkillCard";
import { SkillCard } from "./SkillCard";
import { StatCallout } from "./StatCallout";
import { HeatmapCalendar } from "./HeatmapCalendar";
import { computeSkillProgress, selectFeaturedSkill } from "@/lib/skill-progress";
import { computeStreakFromDates, isStreakAtRisk } from "@/lib/streaks";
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

  if (skills.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-3 py-10 text-center">
        <p className="text-text-secondary">
          No skills yet — add your first one to start logging sessions.
        </p>
        <Button onClick={openAddSkill}>Add skill</Button>
        <SkillFormModal
          key="new"
          open={formOpen}
          onClose={() => setFormOpen(false)}
          existingSkillCount={skills.length}
          createAction={actions?.createSkill}
        />
      </Card>
    );
  }

  const featured = selectFeaturedSkill(skills, sessions);
  const rest = skills.filter((s) => s.id !== featured?.id);
  const overallStreak = computeStreakFromDates(sessions.map((s) => s.date));
  const overallAtRisk = isStreakAtRisk(sessions[0]?.date ?? null);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl text-text-primary">Your skills</h2>
        <Button size="sm" onClick={openAddSkill}>
          Add skill
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {featured && (
          <FeaturedSkillCard
            className="lg:col-span-2"
            skill={featured}
            progress={computeSkillProgress(featured, sessions)}
            atRisk={isStreakAtRisk(lastPracticeDate(featured.id, sessions))}
            onEdit={() => {
              setEditingSkill(featured);
              setFormOpen(true);
            }}
            onDelete={() => setDeletingSkill(featured)}
          />
        )}
        <StatCallout
          label="Overall streak"
          value={<AnimatedNumber value={overallStreak.current} formatter={(v) => `${Math.round(v)}d`} />}
          subLabel={
            overallAtRisk
              ? "At risk — practice today!"
              : `Longest: ${overallStreak.longest}d`
          }
        />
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

      {rest.length > 0 && (
        <div className="flex flex-col gap-3">
          <h2 className="font-heading text-xl text-text-primary">
            More skills
          </h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((skill) => (
              <li key={skill.id}>
                <SkillCard
                  skill={skill}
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
      )}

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
