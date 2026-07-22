"use client";

import { useActionState } from "react";
import { updatePasswordAction, type AuthFormState } from "@/lib/actions/auth";
import { Button, Card, Input } from "@/components/ui";

const initialState: AuthFormState = { error: null };

export default function UpdatePasswordPage() {
  const [state, formAction, pending] = useActionState(
    updatePasswordAction,
    initialState,
  );

  return (
    <main id="main-content" className="flex flex-1 items-center justify-center px-4 py-16">
      <Card className="w-full max-w-sm">
        <h1 className="font-display text-2xl italic text-text-primary">
          Set a new password
        </h1>

        <form action={formAction} className="mt-6 flex flex-col gap-4">
          <Input
            label="New password"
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
            {pending ? "Saving…" : "Save new password"}
          </Button>
        </form>
      </Card>
    </main>
  );
}
