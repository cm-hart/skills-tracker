import type { HeatmapDay } from "@/lib/heatmap";
import { formatDurationDisplay } from "@/lib/duration";

const INTENSITY_VAR = [
  "var(--color-heatmap-empty)",
  "var(--color-heatmap-light)",
  "var(--color-heatmap-medium)",
  "var(--color-heatmap-heavy)",
] as const;

interface HeatmapCellProps {
  day: HeatmapDay | null;
  /** Staggers the initial-load fade-in wave; omit to skip the entrance animation entirely. */
  animationDelayMs?: number;
}

export function HeatmapCell({ day, animationDelayMs }: HeatmapCellProps) {
  if (!day) {
    return <div className="h-[14.4px] w-[14.4px] rounded-sm" aria-hidden="true" />;
  }

  const label =
    day.minutes > 0
      ? `${day.date}: ${formatDurationDisplay(day.minutes)}`
      : `${day.date}: no practice`;

  return (
    <div
      role="img"
      aria-label={label}
      title={label}
      className="h-[14.4px] w-[14.4px] rounded-sm"
      style={{
        backgroundColor: INTENSITY_VAR[day.intensity],
        ...(animationDelayMs !== undefined && {
          animation: "heatmap-cell-in 0.35s ease-out backwards",
          animationDelay: `${animationDelayMs}ms`,
        }),
      }}
    />
  );
}
