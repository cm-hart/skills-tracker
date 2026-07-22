import { TopBar } from "@/components/layout/TopBar";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui";
import { HeroPreview } from "@/components/marketing/HeroPreview";
import { FeatureHighlights } from "@/components/marketing/FeatureHighlights";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <TopBar />

      <main id="main-content" className="flex flex-1 flex-col">
        <PageContainer className="flex flex-col items-center gap-12 py-16 lg:flex-row lg:items-center lg:gap-16 lg:py-24">
          <div className="flex max-w-xl flex-col items-center gap-5 text-center lg:items-start lg:text-left">
            <p className="font-mono text-xs tracking-widest text-text-tertiary uppercase">
              Skills Learning Tracker
            </p>
            <h1 className="font-display text-4xl italic text-text-primary sm:text-5xl">
              Your learning journey, beautifully visualized.
            </h1>
            <p className="text-lg text-text-secondary">
              See every hour you&apos;ve invested in becoming better. Log
              sessions, track streaks, and watch a year of practice fill in
              one square at a time.
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" href="/signup">
                Sign up free
              </Button>
              <Button size="lg" variant="secondary" href="/guest">
                Try as guest
              </Button>
            </div>
          </div>

          <HeroPreview />
        </PageContainer>

        <PageContainer className="flex flex-col gap-6 py-16">
          <h2 className="text-center font-heading text-2xl text-text-primary">
            Practice is invisible. This makes it visible.
          </h2>
          <FeatureHighlights />
        </PageContainer>

        <PageContainer className="flex flex-col items-center gap-4 py-16 text-center">
          <h2 className="font-display text-2xl italic text-text-primary">
            No account, no commitment — just click and explore.
          </h2>
          <Button size="lg" href="/guest">
            Try the guest demo
          </Button>
        </PageContainer>
      </main>
    </div>
  );
}
