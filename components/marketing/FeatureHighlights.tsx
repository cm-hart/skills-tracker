import { Card } from "@/components/ui";

const FEATURES = [
  {
    title: "Track any skill",
    body: "Guitar, Spanish, TypeScript, cooking — anything you're deliberately practicing gets its own card, color, and goal.",
  },
  {
    title: "See your streaks",
    body: "A sunburst badge tracks consecutive days per skill and overall — the day isn't broken until it's over.",
  },
  {
    title: "Visualize consistency",
    body: "A full year of practice at a glance, color-coded by how much time you put in each day.",
  },
  {
    title: "Log in under 30 seconds",
    body: "Quick duration presets, a smart skill default, and optional notes — logging never feels like a chore.",
  },
];

export function FeatureHighlights() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {FEATURES.map((f) => (
        <Card key={f.title} className="flex flex-col gap-2">
          <h3 className="font-heading text-lg text-text-primary">{f.title}</h3>
          <p className="text-sm text-text-secondary">{f.body}</p>
        </Card>
      ))}
    </div>
  );
}
