"use client";

import { useAnimatedNumber } from "@/lib/hooks/useAnimatedNumber";

interface ProgressRingProps {
  /** 0–100 */
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  centerLabel?: string;
  centerSubLabel?: string;
  className?: string;
}

/**
 * Styled like a record label: a thin outer ring with a bold number at
 * center. Animates from its previous value to the new one on change
 * (per the Animated Progress differentiator), respecting
 * prefers-reduced-motion by jumping straight to the final value.
 */
export function ProgressRing({
  value,
  size = 120,
  strokeWidth = 8,
  color = "var(--color-progress)",
  trackColor = "var(--color-bg-tertiary)",
  centerLabel,
  centerSubLabel,
  className,
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const displayValue = useAnimatedNumber(clamped);
  const offset = circumference * (1 - displayValue / 100);

  return (
    <div
      className={className}
      style={{ width: size, height: size, position: "relative" }}
      role="img"
      aria-label={`${Math.round(clamped)}% progress`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      {(centerLabel || centerSubLabel) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {centerLabel && (
            <span className="font-mono text-xl font-bold text-text-primary">
              {centerLabel}
            </span>
          )}
          {centerSubLabel && (
            <span className="text-xs text-text-tertiary">{centerSubLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}
