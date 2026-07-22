"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signUpAction, type SignUpFormState } from "@/lib/actions/auth";
import { Button, Card, Input } from "@/components/ui";

const initialState: SignUpFormState = { error: null };

export default function SignupPage() {
  const [state, formAction, pending] = useActionState(signUpAction, initialState);

  return (
    <main id="main-content" className="flex flex-1 items-center justify-center px-4 py-16">
      <Card className="w-full max-w-sm">
        <h1 className="font-display text-2xl italic text-text-primary">
          Start tracking
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Create an account to save your skills and streaks.
        </p>

        {state.confirmationRequired ? (
          <p className="mt-6 text-sm text-success">
            Almost there — check your email for a confirmation link, then
            sign in.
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
            <Input
              label="Password"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />

            {state.error && (
              <p role="alert" className="text-sm text-error">
                {state.error}
              </p>
            )}

            <Button type="submit" disabled={pending} className="mt-2">
              {pending ? "Creating account…" : "Create account"}
            </Button>
          </form>
        )}

        <p className="mt-4 text-sm text-text-secondary">
          Already have an account?{" "}
          <Link href="/login" className="text-accent underline hover:text-accent-hover">
            Sign in
          </Link>
        </p>
      </Card>
    </main>
  );
}
