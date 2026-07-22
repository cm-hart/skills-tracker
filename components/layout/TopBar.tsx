import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOutAction } from "@/lib/actions/auth";
import { PageContainer } from "./PageContainer";

export async function TopBar() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="h-topbar shrink-0 border-b border-border-subtle">
      <PageContainer className="flex h-full items-center justify-between">
        <Link href="/" className="font-display text-lg italic text-text-primary">
          Skills Tracker
        </Link>

        {user ? (
          <div className="flex items-center gap-4 text-sm">
            <span className="text-text-tertiary">{user.email}</span>
            <form action={signOutAction}>
              <button
                type="submit"
                className="rounded-md px-3 py-1.5 text-text-secondary hover:bg-bg-tertiary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Sign out
              </button>
            </form>
          </div>
        ) : (
          <div className="flex items-center gap-4 text-sm">
            <Link href="/login" className="text-text-secondary hover:text-text-primary">
              Sign in
            </Link>
            <Link
              href="/signup"
              className="rounded-md bg-accent px-3 py-1.5 text-bg-primary hover:bg-accent-hover"
            >
              Sign up
            </Link>
          </div>
        )}
      </PageContainer>
    </header>
  );
}
