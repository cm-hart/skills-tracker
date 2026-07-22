import { Card, ProgressRing, Button } from "@/components/ui";
import { StreakBadge } from "./StreakBadge";
import type { Skill } from "@/lib/types";
import type { SkillProgress } from "@/lib/skill-progress";

interface SkillCardProps {
  skill: Skill;
  progress: SkillProgress;
  atRisk: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

export function SkillCard({ skill, progress, atRisk, onEdit, onDelete }: SkillCardProps) {
  const hours = (progress.totalMinutes / 60).toFixed(1);

  return (
    <Card interactive className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: skill.color }}
          />
          <h3 className="font-heading text-base text-text-primary">{skill.name}</h3>
        </div>
        {progress.goalPercent !== null && (
          <ProgressRing
            value={progress.goalPercent}
            size={40}
            strokeWidth={4}
            color={skill.color}
          />
        )}
      </div>

      {progress.goalPercent === null && (
        <span className="font-mono text-lg font-bold text-text-primary">
          {hours}h total
        </span>
      )}

      <StreakBadge streak={skill.current_streak} atRisk={atRisk} size="sm" />

      <div className="mt-1 flex gap-1">
        <Button size="sm" variant="ghost" onClick={onEdit}>
          Edit
        </Button>
        <Button size="sm" variant="ghost" onClick={onDelete}>
          Delete
        </Button>
      </div>
    </Card>
  );
}
