export const SKILL_COLORS = [
  { name: "Terracotta", value: "var(--color-skill-terracotta)" },
  { name: "Rust", value: "var(--color-skill-rust)" },
  { name: "Mustard", value: "var(--color-skill-mustard)" },
  { name: "Olive", value: "var(--color-skill-olive)" },
  { name: "Clay Pink", value: "var(--color-skill-clay-pink)" },
  { name: "Ochre", value: "var(--color-skill-ochre)" },
  { name: "Deep Teal", value: "var(--color-skill-teal)" },
] as const;

export type SkillColorName = (typeof SKILL_COLORS)[number]["name"];

export function defaultSkillColor(skillCountSoFar: number): string {
  return SKILL_COLORS[skillCountSoFar % SKILL_COLORS.length].value;
}
