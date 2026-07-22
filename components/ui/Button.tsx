import { type ButtonHTMLAttributes, type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-accent text-bg-primary hover:bg-accent-hover active:bg-accent-hover disabled:bg-bg-tertiary disabled:text-text-tertiary",
  secondary:
    "bg-surface text-text-primary border border-border hover:bg-bg-tertiary disabled:text-text-tertiary",
  ghost:
    "bg-transparent text-text-primary hover:bg-bg-tertiary disabled:text-text-tertiary",
  danger:
    "bg-error text-surface hover:brightness-90 disabled:bg-bg-tertiary disabled:text-text-tertiary",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-8 px-3 text-sm gap-1.5",
  md: "h-10 px-4 text-base gap-2",
  lg: "h-12 px-6 text-lg gap-2",
};

const baseClasses =
  "inline-flex items-center justify-center rounded-md font-medium font-body transition-colors duration-150 disabled:cursor-not-allowed select-none";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

interface ButtonAsButton
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: undefined;
}

interface ButtonAsLink extends CommonProps {
  href: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", children, className } = props;
  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _variant, size: _size, className: _className, href: _href, ...rest } =
    props as ButtonAsButton & { href?: undefined };

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
