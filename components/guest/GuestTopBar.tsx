import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";

export function GuestTopBar() {
  return (
    <header className="h-topbar shrink-0 border-b border-border-subtle">
      <PageContainer className="flex h-full items-center justify-between">
        <Link href="/" className="font-display text-lg italic text-text-primary">
          Skills Tracker
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <span className="rounded-full bg-accent-subtle px-2.5 py-1 text-xs font-medium text-accent-hover">
            Guest mode
          </span>
          <Link href="/login" className="text-text-secondary hover:text-text-primary">
            Log In
          </Link>
          <Link
            href="/signup"
            className="rounded-md bg-accent px-3 py-1.5 text-bg-primary hover:bg-accent-hover"
          >
            Sign Up
          </Link>
        </div>
      </PageContainer>
    </header>
  );
}
