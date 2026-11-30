"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormAction } from "../../../contract";
import {
  Button,
  Field,
  Input,
  PasswordInput,
  SignedOutFields,
  SignedOutForm,
  SignedOutFormError,
  SignedOutHeading,
  SignedOutLayout,
  SignedOutLink,
} from "../../../components/ui/track-lite";
import { useFormAction } from "../../../components/useFormAction";
import { returnTarget } from "../../../lib/return-to";

export function SignInForm({ next, signIn }: { next: string | null; signIn: FormAction }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { error, submit, pending } = useFormAction(
    async (form) => {
      const result = await signIn(form);
      if (!result.ok) setPassword("");
      return result;
    },
    () => router.replace(returnTarget(next)),
  );

  return (
    <SignedOutLayout>
      <SignedOutForm onSubmit={submit}>
        <SignedOutHeading title="Sign in" />
        {error && !error.fields && <SignedOutFormError>{error.message}</SignedOutFormError>}
        <SignedOutFields>
          <Field
            label="Email"
            error={error?.fields?.email}>
            {(props) => (
              <Input
                {...props}
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            )}
          </Field>
          <Field
            label="Password"
            aside={
              <SignedOutLink
                href="/forgot-password"
                caption>
                Forgot password?
              </SignedOutLink>
            }
            error={error?.fields?.password}>
            {(props) => (
              <PasswordInput
                {...props}
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            )}
          </Field>
        </SignedOutFields>
        <Button
          tone="primary"
          type="submit"
          size="lg"
          block
          disabled={pending}
          aria-busy={pending || undefined}>
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </SignedOutForm>
    </SignedOutLayout>
  );
}