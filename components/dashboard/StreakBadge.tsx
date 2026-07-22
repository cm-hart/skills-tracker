import { cn } from "@/lib/cn";
import { AnimatedNumber } from "@/components/ui";

interface StreakBadgeProps {
  streak: number;
  atRisk?: boolean;
  size?: "sm" | "md";
  className?: string;
}

/** Sunburst/rays motif per PLAN.md section 2 — deliberately not a flame emoji. */
export function StreakBadge({
  streak,
  atRisk = false,
  size = "md",
  className,
}: StreakBadgeProps) {
  const color =
    streak === 0
      ? "var(--color-text-tertiary)"
      : atRisk
        ? "var(--color-warning)"
        : "var(--color-streak)";

  const iconSize = size === "sm" ? 16 : 20;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-body",
        size === "sm" ? "text-sm" : "text-base",
        className,
      )}
      title={
        atRisk
          ? "Streak at risk — practice today to keep it alive"
          : `${streak} day streak`
      }
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * Math.PI) / 4;
          const x1 = 12 + Math.cos(angle) * 6;
          const y1 = 12 + Math.sin(angle) * 6;
          const x2 = 12 + Math.cos(angle) * 10;
          const y2 = 12 + Math.sin(angle) * 10;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={color}
              strokeWidth={1.75}
              strokeLinecap="round"
            />
          );
        })}
        <circle cx={12} cy={12} r={5} fill={color} />
      </svg>
      <span style={{ color }} className="font-medium">
        <AnimatedNumber value={streak} />d streak
      </span>
    </span>
  );
}
