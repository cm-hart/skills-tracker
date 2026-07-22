import { type ReactNode } from "react";
import { Card } from "@/components/ui";
import { cn } from "@/lib/cn";

interface StatCalloutProps {
  label: string;
  value: ReactNode;
  subLabel?: string;
  className?: string;
}

export function StatCallout({ label, value, subLabel, className }: StatCalloutProps) {
  return (
    <Card className={cn("flex flex-col justify-center gap-1", className)}>
      <span className="text-sm text-text-secondary font-body">{label}</span>
      <span className="font-mono text-3xl font-bold text-text-primary">
        {value}
      </span>
      {subLabel && (
        <span className="text-sm text-text-tertiary font-body">{subLabel}</span>
      )}
    </Card>
  );
}
