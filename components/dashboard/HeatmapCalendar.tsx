"use client";

import { useMemo, useState } from "react";
import { Card, Select } from "@/components/ui";
import { addDays, formatDateDisplay, todayLocalDateString } from "@/lib/dates";
import { aggregateSessionsByDate, buildHeatmapGrid, type HeatmapDay } from "@/lib/heatmap";
import { HeatmapCell } from "./HeatmapCell";
import type { PracticeSession, Skill } from "@/lib/types";

interface HeatmapCalendarProps {
  sessions: Pick<PracticeSession, "date" | "duration_minutes" | "skill_id">[];
  skills: Skill[];
  days?: number;
  className?: string;
}

const MONTH_LABELS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function dayOfWeek(dateStr: string): number {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).getDay();
}

function monthOf(dateStr: string): number {
  return Number(dateStr.split("-")[1]) - 1;
}

export function HeatmapCalendar({
  sessions,
  skills,
  days = 365,
  className,
}: HeatmapCalendarProps) {
  const [skillId, setSkillId] = useState("");

  const weeks = useMemo(() => {
    const today = todayLocalDateString();
    const start = addDays(today, -(days - 1));
    const totals = aggregateSessionsByDate(sessions, skillId || undefined);
    const grid = buildHeatmapGrid(totals, start, today);

    const leadingPad = dayOfWeek(grid[0].date);
    const padded: (HeatmapDay | null)[] = [
      ...Array(leadingPad).fill(null),
      ...grid,
    ];

    const cols: (HeatmapDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      cols.push(padded.slice(i, i + 7));
    }
    return cols;
  }, [sessions, skillId, days]);

  const summary = useMemo(() => {
    const flat = weeks.flat().filter((d): d is HeatmapDay => d !== null);
    const activeDays = flat.filter((d) => d.minutes > 0).length;
    const start = flat[0]?.date;
    const end = flat[flat.length - 1]?.date;
    if (!start || !end) return "";
    return `Practice heatmap: ${activeDays} active day${activeDays === 1 ? "" : "s"} out of ${flat.length} from ${formatDateDisplay(start)} to ${formatDateDisplay(end)}.`;
  }, [weeks]);

  const monthLabels = useMemo(() => {
    let lastMonth = -1;
    return weeks.map((week) => {
      const firstRealDay = week.find((d) => d !== null);
      if (!firstRealDay) return "";
      const m = monthOf(firstRealDay.date);
      if (m !== lastMonth) {
        lastMonth = m;
        return MONTH_LABELS[m];
      }
      return "";
    });
  }, [weeks]);

  return (
    <Card className={className}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-heading text-lg text-text-primary">Consistency</h2>
        <Select
          value={skillId}
          onChange={(e) => setSkillId(e.target.value)}
          aria-label="Filter heatmap by skill"
        >
          <option value="">All skills combined</option>
          {skills.map((skill) => (
            <option key={skill.id} value={skill.id}>
              {skill.name}
            </option>
          ))}
        </Select>
      </div>

      <p className="sr-only">{summary}</p>

      <div className="overflow-x-auto">
        <div className="inline-flex flex-col gap-[4.8px]">
          <div className="flex gap-[4.8px]">
            {monthLabels.map((label, i) => (
              <span
                key={i}
                className="w-[14.4px] text-xs text-text-tertiary font-body"
              >
                {label}
              </span>
            ))}
          </div>
          <div className="flex gap-[4.8px]">
            {weeks.map((week, i) => (
              <div key={i} className="flex flex-col gap-[4.8px]">
                {week.map((day, j) => (
                  <HeatmapCell
                    key={j}
                    day={day}
                    animationDelayMs={Math.min(i * 4 + j * 2, 400)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1.5 text-xs text-text-tertiary font-body">
        <span>Less</span>
        {(["var(--color-heatmap-empty)", "var(--color-heatmap-light)", "var(--color-heatmap-medium)", "var(--color-heatmap-heavy)"] as const).map(
          (color) => (
            <span
              key={color}
              className="h-[14.4px] w-[14.4px] rounded-sm"
              style={{ backgroundColor: color }}
            />
          ),
        )}
        <span>More</span>
      </div>
    </Card>
  );
}
