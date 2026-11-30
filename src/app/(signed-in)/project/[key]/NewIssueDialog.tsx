"use client";

import { Plus, Users } from "lucide-react";
import { type FormEvent, useId, useState, useTransition } from "react";
import { assigneeOptions, memberNames, toggled } from "../../../../client/IssueCells";
import { statuses } from "../../../../client/issue-fields";
import { useToast } from "../../../../components/toast";
import {
  AppDialog,
  AvatarStack,
  Button,
  FieldError,
  FieldHelp,
  MultiPicker,
  StatusIcon,
  TitleInput,
} from "../../../../components/ui/track-lite";
import { useRequestId } from "../../../../components/useRequestId";
import type {
  ActionResult,
  IssueDraft,
  IssueStatus,
  MemberSummary,
  ProjectSummary,
} from "../../../../contract";

const couldNotSave = "Couldn’t save. Try again.";

export type CreateIssue = (draft: IssueDraft) => Promise<ActionResult<{ id: string }>>;

export type NewIssueProps = {
  project: ProjectSummary;
  members: MemberSummary[];
  createIssue: CreateIssue;
  onCreated: (id: string) => void;
};

export function NewIssueButton(props: NewIssueProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        tone="primary"
        size="sm"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}>
        <Plus className="size-3.5" />
        <span className="max-sm:sr-only">New issue</span>
      </Button>
      {open && (
        <NewIssueDialog
          {...props}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

export type NewIssueDialogProps = NewIssueProps & { status?: IssueStatus; onClose: () => void };

export function NewIssueDialog({
  project,
  members,
  createIssue,
  onCreated,
  status,
  onClose,
}: NewIssueDialogProps) {
  const formId = useId();
  const errorId = useId();
  const toast = useToast();
  const [saving, startSaving] = useTransition();
  const [requestId] = useRequestId();
  const [title, setTitle] = useState("");
  const [assignees, setAssignees] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>();
  const error = errors?.title;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors(undefined);
    startSaving(async () => {
      const result = await createIssue({ key: project.key, requestId, title, status, assignees }).catch(
        () => undefined,
      );

      if (result?.ok) onCreated(result.data.id);
      else if (result?.error.fields) setErrors(result.error.fields);
      else toast(result?.error.message ?? couldNotSave);
    });
  }

  return (
    <AppDialog
      open
      label="New issue"
      onClose={onClose}
      head={
        <>
          <b>New issue</b>
          <span>{`in ${project.name} · ${project.key}`}</span>
        </>
      }
      foot={
        <>
          <AssigneesChoice
            members={members}
            chosen={assignees}
            error={errors?.assignees}
            onToggle={(username) => setAssignees(toggled(assignees, username))}
          />
          <Button
            tone="primary"
            size="sm"
            type="submit"
            form={formId}
            disabled={saving}
            aria-busy={saving || undefined}>
            {saving ? "Creating…" : "Create"}
          </Button>
        </>
      }>
      <form
        id={formId}
        noValidate
        onSubmit={submit}
        className="grid gap-2">
        <TitleInput
          aria-label="Title"
          placeholder="Issue title"
          autoComplete="off"
          value={title}
          readOnly={saving}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => setTitle(event.target.value)}
        />
        {error && <FieldError id={errorId}>{error}</FieldError>}
        {status && <StartingStatus status={status} />}
      </form>
    </AppDialog>
  );
}

function StartingStatus({ status }: { status: IssueStatus }) {
  const { name, kind } = statuses[status];
  return (
    <FieldHelp>
      It starts in{" "}
      <span className="inline-flex items-center gap-1 align-top">
        <span
          aria-hidden="true"
          className="flex">
          <StatusIcon status={kind} />
        </span>
        {name}.
      </span>
    </FieldHelp>
  );
}

type AssigneesChoiceProps = {
  members: MemberSummary[];
  chosen: string[];
  error?: string;
  onToggle: (username: string) => void;
};

function AssigneesChoice({ members, chosen, error, onToggle }: AssigneesChoiceProps) {
  const errorId = useId();
  return (
    <>
      <MultiPicker
        label="Assignees"
        variant="secondary"
        selectedKeys={chosen}
        value={<ChosenAssignees members={members.filter((member) => chosen.includes(member.username))} />}
        aria-describedby={error ? errorId : undefined}
        onToggle={(key) => onToggle(String(key))}
        search={{ label: "Filter members", placeholder: "Assign to…" }}>
        {assigneeOptions(members)}
      </MultiPicker>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </>
  );
}

function ChosenAssignees({ members }: { members: MemberSummary[] }) {
  if (members.length === 0) {
    return (
      <>
        <Users size={14} />
        <span>Assignees</span>
      </>
    );
  }
  return (
    <>
      <AvatarStack members={members} />
      <span>{memberNames(members)}</span>
    </>
  );
}