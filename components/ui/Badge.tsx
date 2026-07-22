import { type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "accent" | "success" | "warning" | "error";

const toneClasses: Record<Tone, string> = {
  neutral: "bg-bg-tertiary text-text-secondary",
  accent: "bg-accent-subtle text-accent-hover",
  success: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning",
  error: "bg-error/15 text-error",
};

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: Tone;
};

export function Badge({ tone = "neutral", className, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium font-body",
        toneClasses[tone],
        className,
      )}
      {...rest}
    />
  );
}
