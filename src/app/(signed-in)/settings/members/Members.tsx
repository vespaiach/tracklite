"use client";

import { Ellipsis, Lock, LockOpen, Mail, Plus, UserCog } from "lucide-react";
import { useId, useState } from "react";
import { formatDate, formatDay } from "../../../../client/dates";
import {
  Avatar,
  Button,
  Dialog,
  EmptyState,
  Field,
  FormStatus,
  Input,
  Menu,
  MenuItem,
  MenuSep,
  Mono,
  SettingsForm,
  SettingsLayout,
  Tab,
  Table,
  TabList,
  TabPanel,
  Tabs,
  Tag,
} from "../../../../components/ui/track-lite";
import { useActionCall } from "../../../../components/useActionCall";
import { useFormAction } from "../../../../components/useFormAction";
import type { ActionResult, Invitation, Me, MemberRow } from "../../../../contract";
import { TableFrame } from "../SettingsTitle";

type MemberChange = { username: string; role?: Me["role"]; deactivated?: boolean };

export type MembersActions = {
  createInvitation: (form: FormData) => Promise<ActionResult<Invitation>>;
  resendInvitation: (invitation: { id: string }) => Promise<ActionResult<Invitation>>;
  revokeInvitation: (invitation: { id: string }) => Promise<ActionResult<null>>;
  updateMember: (change: MemberChange) => Promise<ActionResult<null>>;
};

type MembersProps = MembersActions & { you: string; members: MemberRow[]; invitations: Invitation[] };

export function Members({ you, members, invitations, ...actions }: MembersProps) {
  const [inviting, setInviting] = useState(false);
  const [notice, setNotice] = useState<string>();

  function openInvite() {
    setNotice(undefined);
    setInviting(true);
  }

  return (
    <SettingsLayout wide>
      <div className="flex flex-wrap items-center gap-3">
        {notice && <FormStatus>{notice}</FormStatus>}
        <Button
          tone="primary"
          className="ml-auto"
          onClick={openInvite}>
          <Plus className="size-3.5" />
          Invite member
        </Button>
      </div>
      <Tabs defaultSelectedKey="members">
        <TabList label="Members">
          <Tab
            id="members"
            count={members.length}>
            Members
          </Tab>
          <Tab
            id="invitations"
            count={invitations.length}>
            Invitations
          </Tab>
        </TabList>
        <TabPanel id="members">
          <MembersTable
            members={members}
            you={you}
            updateMember={actions.updateMember}
          />
        </TabPanel>
        <TabPanel id="invitations">
          <InvitationsTable
            invitations={invitations}
            resendInvitation={actions.resendInvitation}
            revokeInvitation={actions.revokeInvitation}
            notify={setNotice}
            onInvite={openInvite}
          />
        </TabPanel>
      </Tabs>
      {inviting && (
        <InviteDialog
          createInvitation={actions.createInvitation}
          onClose={() => setInviting(false)}
          onSent={(email) => setNotice(`Invitation sent to ${email}.`)}
        />
      )}
    </SettingsLayout>
  );
}

type InviteDialogProps = Pick<MembersActions, "createInvitation"> & {
  onClose: () => void;
  onSent: (email: string) => void;
};

function InviteDialog({ createInvitation, onClose, onSent }: InviteDialogProps) {
  const formId = useId();
  const [email, setEmail] = useState("");
  const { error, submit, pending } = useFormAction(
    createInvitation,
    (invitation) => {
      onClose();
      onSent(invitation.email);
    },
    ["invalid"],
  );

  return (
    <Dialog
      open
      title="Invite member"
      onClose={onClose}
      actions={
        <>
          <Button
            tone="ghost"
            onClick={onClose}>
            Cancel
          </Button>
          <Button
            tone="primary"
            type="submit"
            form={formId}
            disabled={pending}
            aria-busy={pending || undefined}>
            {!pending && <Mail className="size-3.5" />}
            {pending ? "Sending…" : "Send invitation"}
          </Button>
        </>
      }>
      <SettingsForm
        id={formId}
        onSubmit={submit}>
        <Field
          label="Email"
          help={
            <>
              The link works once and expires after <Mono>7</Mono> days.
            </>
          }
          error={error ? (error.fields?.email ?? error.message) : undefined}>
          {(props) => (
            <Input
              {...props}
              name="email"
              type="email"
              autoComplete="off"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          )}
        </Field>
      </SettingsForm>
    </Dialog>
  );
}

const invitationStates = {
  pending: { label: "Pending", tag: "warning", when: "Expires" },
  bounced: { label: "Bounced", tag: "danger", when: "Expires" },
  expired: { label: "Expired", tag: "danger", when: "Expired" },
} as const;

type InvitationsTableProps = Pick<MembersActions, "resendInvitation" | "revokeInvitation"> & {
  invitations: Invitation[];
  notify: (message?: string) => void;
  onInvite: () => void;
};

function InvitationsTable({
  invitations,
  resendInvitation,
  revokeInvitation,
  notify,
  onInvite,
}: InvitationsTableProps) {
  const call = useActionCall();
  const [pendingRevoke, setPendingRevoke] = useState<Invitation>();
  const [revoking, setRevoking] = useState(false);

  async function resend(invitation: Invitation) {
    notify();
    if (await call(() => resendInvitation({ id: invitation.id })))
      notify(`Invitation resent to ${invitation.email}.`);
  }

  async function revoke(invitation: Invitation) {
    notify();
    setRevoking(true);
    await call(() => revokeInvitation({ id: invitation.id }));
    setRevoking(false);
    setPendingRevoke(undefined);
  }

  if (invitations.length === 0) {
    return (
      <EmptyState
        icon={<Mail />}
        title="No open invitations"
        actions={<Button onClick={onInvite}>Invite member</Button>}
      />
    );
  }

  return (
    <>
      <TableFrame>
        <Table
          aria-label="Invitations"
          minWidth="640px">
          <thead>
            <tr>
              <th scope="col">Email</th>
              <th scope="col">Invited by</th>
              <th scope="col">State</th>
              <th scope="col">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {invitations.map((invitation) => {
              const state = invitationStates[invitation.state];
              return (
                <tr key={invitation.id}>
                  <td className="font-medium">{invitation.email}</td>
                  <td>
                    <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                      <Avatar
                        member={invitation.invitedBy}
                        size={16}
                      />
                      {invitation.invitedBy.fullName}
                    </span>
                  </td>
                  <td>
                    <span className="flex items-center gap-2">
                      <Tag tone={state.tag}>{state.label}</Tag>
                      <time
                        className="text-caption text-ink-tertiary"
                        dateTime={invitation.expiresAt}>
                        {`${state.when} ${formatDate(invitation.expiresAt)}`}
                      </time>
                    </span>
                  </td>
                  <td>
                    <span className="flex justify-end gap-1">
                      <Button
                        size="sm"
                        tone="ghost"
                        aria-label={`Resend invitation to ${invitation.email}`}
                        onClick={() => resend(invitation)}>
                        Resend
                      </Button>
                      <Button
                        size="sm"
                        tone="danger"
                        aria-label={`Revoke invitation to ${invitation.email}`}
                        onClick={() => setPendingRevoke(invitation)}>
                        Revoke
                      </Button>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </TableFrame>
      {pendingRevoke && (
        <Confirmation
          title="Revoke invitation?"
          body={`The link sent to ${pendingRevoke.email} will stop working.`}
          confirm="Revoke invitation"
          busy={revoking}
          onCancel={() => setPendingRevoke(undefined)}
          onConfirm={() => revoke(pendingRevoke)}
        />
      )}
    </>
  );
}

type MembersTableProps = Pick<MembersActions, "updateMember"> & { members: MemberRow[]; you: string };

function MembersTable({ members, you, updateMember }: MembersTableProps) {
  const call = useActionCall();
  const [deactivating, setDeactivating] = useState<MemberRow>();
  const [updating, setUpdating] = useState(false);

  async function update(member: MemberRow, change: Omit<MemberChange, "username">) {
    setUpdating(true);
    await call(() => updateMember({ username: member.username, ...change }));
    setUpdating(false);
  }

  function act(member: MemberRow, action: string) {
    if (action === "deactivate") setDeactivating(member);
    if (action === "reactivate") update(member, { deactivated: false });
    if (action === "make-admin") update(member, { role: "admin" });
    if (action === "remove-admin") update(member, { role: "member" });
  }

  return (
    <>
      <TableFrame>
        <Table
          aria-label="Members"
          minWidth="720px">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Role</th>
              <th scope="col">Joined</th>
              <th scope="col">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr
                key={member.username}
                className={member.deactivated ? "text-ink-tertiary" : undefined}>
                <td>
                  <MemberName
                    member={member}
                    you={member.username === you}
                  />
                </td>
                <td className="text-ink-secondary">{member.email}</td>
                <td>
                  <Tag tone={member.role === "admin" ? "accent" : "neutral"}>
                    {member.role === "admin" ? "Admin" : "Member"}
                  </Tag>
                </td>
                <td className="text-ink-secondary">
                  <time dateTime={member.joinedAt}>{formatDay(member.joinedAt)}</time>
                </td>
                <td className="text-right">
                  <MemberMenu
                    member={member}
                    onAction={(action) => act(member, action)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </TableFrame>
      {deactivating && (
        <Confirmation
          title={`Deactivate ${deactivating.fullName}?`}
          body={`${deactivating.fullName} will be signed out and can't sign in until reactivated.`}
          confirm="Deactivate"
          busy={updating}
          onCancel={() => setDeactivating(undefined)}
          onConfirm={async () => {
            await update(deactivating, { deactivated: true });
            setDeactivating(undefined);
          }}
        />
      )}
    </>
  );
}

function MemberName({ member, you }: { member: MemberRow; you: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <Avatar member={member} />
      <span className="font-medium">{member.fullName}</span>
      {member.deactivated && <span className="text-ink-tertiary">(deactivated)</span>}
      <span className="text-ink-tertiary">@{member.username}</span>
      {you && <Tag>You</Tag>}
    </span>
  );
}

function MemberMenu({ member, onAction }: { member: MemberRow; onAction: (action: string) => void }) {
  return (
    <Menu
      label={`Actions for ${member.fullName}`}
      icon={<Ellipsis size={15} />}
      onAction={(key) => onAction(String(key))}>
      {member.deactivated ? (
        <MenuItem
          id="reactivate"
          icon={<LockOpen size={16} />}>
          Reactivate
        </MenuItem>
      ) : (
        <>
          {member.role === "admin" ? (
            <MenuItem
              id="remove-admin"
              icon={<UserCog size={16} />}>
              Remove admin
            </MenuItem>
          ) : (
            <MenuItem
              id="make-admin"
              icon={<UserCog size={16} />}>
              Make admin
            </MenuItem>
          )}
          <MenuSep />
          <MenuItem
            id="deactivate"
            icon={<Lock size={16} />}
            danger>
            Deactivate…
          </MenuItem>
        </>
      )}
    </Menu>
  );
}

type ConfirmationProps = {
  title: string;
  body: string;
  confirm: string;
  busy: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

function Confirmation({ title, body, confirm, busy, onCancel, onConfirm }: ConfirmationProps) {
  return (
    <Dialog
      open
      title={title}
      onClose={onCancel}
      actions={
        <>
          <Button onClick={onCancel}>Cancel</Button>
          <Button
            tone="danger"
            disabled={busy}
            aria-busy={busy || undefined}
            onClick={onConfirm}>
            {confirm}
          </Button>
        </>
      }>
      {body}
    </Dialog>
  );
}