import { Card, ProgressRing } from "@/components/ui";
import { StreakBadge } from "@/components/dashboard/StreakBadge";

const SWATCH_INTENSITIES = [
  0, 1, 2, 3, 1, 0, 2, 3, 3, 1, 0, 2, 1, 3, 2, 0, 1, 3, 2, 1, 0, 3, 2, 1, 3, 2,
  0, 1,
];

const INTENSITY_VAR = [
  "var(--color-heatmap-empty)",
  "var(--color-heatmap-light)",
  "var(--color-heatmap-medium)",
  "var(--color-heatmap-heavy)",
] as const;

/**
 * A decorative, static preview of the dashboard — not real data. Lets the
 * hero show off progress rings, streaks, and the heatmap within the first
 * two seconds, per README.md's "Key Design Moments" guidance, without
 * waiting on auth or a data fetch.
 */
export function HeroPreview() {
  return (
    <Card className="flex w-full max-w-sm flex-col gap-5" aria-hidden="true">
      <div className="flex items-center gap-2">
        <span
          className="h-3 w-3 rounded-full"
          style={{ backgroundColor: "var(--color-skill-terracotta)" }}
        />
        <span className="font-heading text-lg text-text-primary">Guitar</span>
      </div>

      <div className="flex items-center justify-center py-2">
        <ProgressRing
          value={68}
          size={110}
          centerLabel="68%"
          centerSubLabel="weekly goal"
        />
      </div>

      <StreakBadge streak={12} />

      <div className="flex flex-wrap gap-1 pt-1">
        {SWATCH_INTENSITIES.map((intensity, i) => (
          <span
            key={i}
            className="h-3 w-3 rounded-sm"
            style={{ backgroundColor: INTENSITY_VAR[intensity] }}
          />
        ))}
      </div>
    </Card>
  );
}
