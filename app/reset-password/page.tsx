"use client";

import { useActionState } from "react";
import Link from "next/link";
import { requestPasswordResetAction } from "@/lib/actions/auth";
import { Button, Card, Input } from "@/components/ui";

const initialState = { error: null, success: false };

export default function ResetPasswordPage() {
  const [state, formAction, pending] = useActionState(
    requestPasswordResetAction,
    initialState,
  );

  return (
    <main id="main-content" className="flex flex-1 items-center justify-center px-4 py-16">
      <Card className="w-full max-w-sm">
        <h1 className="font-display text-2xl italic text-text-primary">
          Reset your password
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          We&apos;ll email you a link to set a new password.
        </p>

        {state.success ? (
          <p className="mt-6 text-sm text-success">
            Check your email for a reset link.
          </p>
        ) : (
          <form action={formAction} className="mt-6 flex flex-col gap-4">
            <Input
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />

            {state.error && (
              <p role="alert" className="text-sm text-error">
                {state.error}
              </p>
            )}

            <Button type="submit" disabled={pending} className="mt-2">
              {pending ? "Sending…" : "Send reset link"}
            </Button>
          </form>
        )}

        <p className="mt-4 text-sm text-text-secondary">
          <Link href="/login" className="text-accent underline hover:text-accent-hover">
            Back to sign in
          </Link>
        </p>
      </Card>
    </main>
  );
}
