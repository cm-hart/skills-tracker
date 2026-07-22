"use client";

import { useAnimatedNumber } from "@/lib/hooks/useAnimatedNumber";

interface AnimatedNumberProps {
  value: number;
  formatter?: (value: number) => string;
}

export function AnimatedNumber({
  value,
  formatter = (v) => String(Math.round(v)),
}: AnimatedNumberProps) {
  const display = useAnimatedNumber(value);
  return <>{formatter(display)}</>;
}
