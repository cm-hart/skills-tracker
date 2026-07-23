import { Card, ProgressRing, Button, Badge } from "@/components/ui";
import { StreakBadge } from "./StreakBadge";
import { cn } from "@/lib/cn";
import type { Skill } from "@/lib/types";
import type { SkillProgress } from "@/lib/skill-progress";

interface SkillCardProps {
  skill: Skill;
  progress: SkillProgress;
  atRisk: boolean;
  /** Highlights this card as the current featured skill with a corner badge. */
  featured?: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

export function SkillCard({
  skill,
  progress,
  atRisk,
  featured,
  onEdit,
  onDelete,
}: SkillCardProps) {
  const hours = (progress.totalMinutes / 60).toFixed(1);

  return (
    <Card
      interactive
      padding="sm"
      className={cn(
        "relative flex h-full flex-col gap-2",
        featured && "border-accent ring-1 ring-accent/40",
      )}
    >
      {featured && (
        <Badge tone="accent" className="absolute -top-2.5 right-3 shadow-sm">
          Featured
        </Badge>
      )}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: skill.color }}
          />
          <h3
            className={cn(
              "truncate font-heading text-text-primary",
              featured ? "text-lg" : "text-base",
            )}
          >
            {skill.name}
          </h3>
        </div>
        {progress.goalPercent !== null ? (
          <ProgressRing
            value={progress.goalPercent}
            size={featured ? 44 : 36}
            strokeWidth={4}
            color={skill.color}
            className="shrink-0"
          />
        ) : (
          <span className="shrink-0 font-mono text-sm font-bold text-text-primary">
            {hours}h
          </span>
        )}
      </div>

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
