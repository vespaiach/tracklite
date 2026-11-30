"use client";

import { useState } from "react";
import {
  AppBar,
  AppBarTitle,
  Avatar,
  Button,
  Field,
  FormError,
  FormStatus,
  Input,
  Mono,
  PasswordInput,
  SettingsCard,
  SettingsForm,
  SettingsLayout,
  SettingsSection,
  Tag,
} from "../../../../components/ui/track-lite";
import { useFormAction } from "../../../../components/useFormAction";
import type { FormAction, Me } from "../../../../contract";

type ProfileProps = { me: Me; updateProfile: FormAction; changePassword: FormAction };

export function Profile({ me, updateProfile, changePassword }: ProfileProps) {
  return (
    <>
      <AppBar>
        <AppBarTitle>Profile</AppBarTitle>
      </AppBar>
      <SettingsLayout>
        <SettingsSection title="You">
          <SettingsCard>
            <AccountForm
              me={me}
              updateProfile={updateProfile}
            />
          </SettingsCard>
        </SettingsSection>
        <SettingsSection
          title="Password"
          status={
            <p className="m-0 w-full text-ui text-ink-secondary">
              Changing it signs you out everywhere else.
            </p>
          }>
          <SettingsCard>
            <ChangePasswordForm changePassword={changePassword} />
          </SettingsCard>
        </SettingsSection>
      </SettingsLayout>
    </>
  );
}

function AccountForm({ me, updateProfile }: { me: Me; updateProfile: FormAction }) {
  const [fullName, setFullName] = useState(me.fullName);
  const [saved, setSaved] = useState(false);
  const { error, submit, pending } = useFormAction(updateProfile, () => setSaved(true), []);

  return (
    <SettingsForm onSubmit={submit}>
      <div className="flex items-center gap-3">
        <Avatar
          member={me}
          size={28}
        />
        <p className="m-0 text-caption text-ink-tertiary">
          Your avatar is your initials. It updates when you change your name.
        </p>
      </div>
      <Field
        label="Full name"
        error={error?.fields?.fullName}>
        {(props) => (
          <Input
            {...props}
            name="fullName"
            autoComplete="name"
            value={fullName}
            onChange={(event) => {
              setFullName(event.target.value);
              setSaved(false);
            }}
          />
        )}
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <ReadOnlyField
          label="Username"
          value={me.username}
        />
        <ReadOnlyField
          label="Email"
          value={me.email}
        />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <span className="text-caption text-ink-tertiary">
          Role: <Tag tone={me.role === "admin" ? "accent" : "neutral"}>{roleNames[me.role]}</Tag>
        </span>
        {saved && <FormStatus>Name saved.</FormStatus>}
        <Button
          tone="primary"
          type="submit"
          className="ml-auto"
          disabled={pending || fullName.trim() === me.fullName}
          aria-busy={pending || undefined}>
          {pending ? "Saving…" : "Save"}
        </Button>
      </div>
    </SettingsForm>
  );
}

const roleNames: Record<Me["role"], string> = { admin: "Admin", member: "Member" };

function ReadOnlyField({ label, value }: { label: string; value: string }) {
  return (
    <Field
      label={label}
      help="Can't be changed.">
      {(props) => (
        <Input
          {...props}
          value={value}
          disabled
          readOnly
        />
      )}
    </Field>
  );
}

function ChangePasswordForm({ changePassword }: { changePassword: FormAction }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [changed, setChanged] = useState(false);
  const { error, submit, pending } = useFormAction(changePassword, () => {
    setCurrentPassword("");
    setNewPassword("");
    setChanged(true);
  });

  return (
    <SettingsForm
      aria-label="Change password"
      onSubmit={(event) => {
        setChanged(false);
        submit(event);
      }}>
      <Field
        label="Current password"
        error={error?.fields?.currentPassword}>
        {(props) => (
          <PasswordInput
            {...props}
            name="currentPassword"
            autoComplete="current-password"
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
          />
        )}
      </Field>
      <Field
        label="New password"
        help={
          <>
            <Mono>12</Mono> to <Mono>128</Mono> characters. Spaces count.
          </>
        }
        error={error?.fields?.newPassword}>
        {(props) => (
          <PasswordInput
            {...props}
            name="newPassword"
            autoComplete="new-password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
          />
        )}
      </Field>
      {error && !error.fields && <FormError>{error.message}</FormError>}
      <div className="flex flex-wrap items-center justify-end gap-4">
        {changed && <FormStatus>Password changed. You've been signed out everywhere else.</FormStatus>}
        <Button
          type="submit"
          disabled={pending}
          aria-busy={pending || undefined}>
          {pending ? "Changing…" : "Change password"}
        </Button>
      </div>
    </SettingsForm>
  );
}