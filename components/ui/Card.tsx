import { type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  interactive?: boolean;
  padding?: "md" | "sm";
};

const paddingClasses: Record<"md" | "sm", string> = {
  md: "p-6",
  sm: "p-4",
};

export function Card({ className, interactive, padding = "md", ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-surface shadow-sm",
        paddingClasses[padding],
        interactive &&
          "transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.99] cursor-pointer",
        className,
      )}
      {...rest}
    />
  );
}
