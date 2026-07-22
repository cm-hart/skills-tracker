import { Card, ProgressRing, Button } from "@/components/ui";
import { StreakBadge } from "./StreakBadge";
import type { Skill } from "@/lib/types";
import type { SkillProgress } from "@/lib/skill-progress";

interface FeaturedSkillCardProps {
  skill: Skill;
  progress: SkillProgress;
  atRisk: boolean;
  onEdit: () => void;
  onDelete: () => void;
  className?: string;
}

export function FeaturedSkillCard({
  skill,
  progress,
  atRisk,
  onEdit,
  onDelete,
  className,
}: FeaturedSkillCardProps) {
  const hours = (progress.totalMinutes / 60).toFixed(1);

  return (
    <Card className={`flex flex-col gap-6 ${className ?? ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className="h-3.5 w-3.5 rounded-full"
            style={{ backgroundColor: skill.color }}
          />
          <div>
            <span className="block text-xs uppercase tracking-wide text-text-tertiary font-body">
              Featured skill
            </span>
            <h3 className="font-heading text-2xl text-text-primary">
              {skill.name}
            </h3>
          </div>
        </div>
        <div className="flex gap-1">
          <Button size="sm" variant="ghost" onClick={onEdit}>
            Edit
          </Button>
          <Button size="sm" variant="ghost" onClick={onDelete}>
            Delete
          </Button>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center py-2">
        {progress.goalPercent !== null ? (
          <ProgressRing
            value={progress.goalPercent}
            size={140}
            color={skill.color}
            centerLabel={`${Math.round(progress.goalPercent)}%`}
            centerSubLabel={`${skill.goal_type} goal`}
          />
        ) : (
          <div className="flex flex-col items-center">
            <span className="font-mono text-4xl font-bold text-text-primary">
              {hours}h
            </span>
            <span className="text-sm text-text-tertiary font-body">
              total practiced
            </span>
          </div>
        )}
      </div>

      <StreakBadge streak={skill.current_streak} atRisk={atRisk} />
    </Card>
  );
}
