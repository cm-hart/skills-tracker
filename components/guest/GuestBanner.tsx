import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";

export function GuestBanner() {
  return (
    <div className="border-b border-border-subtle bg-accent-subtle">
      <PageContainer className="py-2.5 text-sm text-accent-hover">
        You&apos;re exploring a demo account — feel free to log, edit, and
        delete things. Changes won&apos;t be saved unless you{" "}
        <Link href="/signup" className="underline hover:no-underline">
          sign up
        </Link>
        .
      </PageContainer>
    </div>
  );
}
