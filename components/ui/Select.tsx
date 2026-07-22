"use client";

import { type SelectHTMLAttributes, useId } from "react";
import { cn } from "@/lib/cn";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
};

export function Select({ label, id, className, children, ...rest }: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="text-sm font-medium text-text-secondary font-body"
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={cn(
          "h-10 rounded-md border border-border bg-surface px-3 text-base text-text-primary font-body",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent",
          className,
        )}
        {...rest}
      >
        {children}
      </select>
    </div>
  );
}
