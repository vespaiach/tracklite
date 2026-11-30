"use client";

import { useState } from "react";
import type { FormAction } from "../../../contract";
import {
  Button,
  Field,
  Input,
  Mono,
  SignedOutButtonLink,
  SignedOutForm,
  SignedOutFormError,
  SignedOutHeading,
  SignedOutLayout,
  SignedOutLink,
  SignedOutStatus,
} from "../../../components/ui/track-lite";
import { useFormAction } from "../../../components/useFormAction";

export function ForgotPasswordForm({ requestResetLink }: { requestResetLink: FormAction }) {
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState<string>();
  const { error, submit, pending } = useFormAction(requestResetLink, () => setSentTo(email));

  if (sentTo !== undefined) {
    return (
      <SignedOutLayout>
        <SignedOutHeading title="Check your email" />
        <SignedOutStatus>
          If {sentTo} belongs to a Tracklite member, a reset link is on its way. The link works once and
          expires after <Mono>30</Mono> minutes.
        </SignedOutStatus>
        <SignedOutButtonLink href="/sign-in">Back to sign in</SignedOutButtonLink>
      </SignedOutLayout>
    );
  }

  return (
    <SignedOutLayout>
      <SignedOutForm onSubmit={submit}>
        <SignedOutHeading title="Reset your password">
          Enter the email you sign in with. You'll get a link to set a new password.
        </SignedOutHeading>
        {error && !error.fields && <SignedOutFormError>{error.message}</SignedOutFormError>}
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
        <Button
          tone="primary"
          type="submit"
          size="lg"
          block
          disabled={pending}
          aria-busy={pending || undefined}>
          {pending ? "Sending…" : "Send link"}
        </Button>
      </SignedOutForm>
      <SignedOutLink href="/sign-in">Back to sign in</SignedOutLink>
    </SignedOutLayout>
  );
}