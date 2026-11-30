"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { useReturnFocus } from "../../../../../client/useReturnFocus";
import { Link } from "../../../../../components/leave-guard";
import { useActionCall } from "../../../../../components/useActionCall";
import { useFormAction } from "../../../../../components/useFormAction";
import {
  Button,
  Dialog,
  FieldError,
  FieldHelp,
  Input,
  IssueEmpty,
  LabelTag,
  ListCard,
  ListCardCount,
  ListCardRow,
  SettingsLayout,
  SettingsSection,
  Swatches,
} from "../../../../../components/ui/track-lite";
import type { ActionError, ActionResult, Label, LabelColor, ProjectSummary } from "../../../../../contract";

type LabelAction<Input> = (input: Input) => Promise<ActionResult<null>>;

export type LabelsActions = {
  createLabel: LabelAction<FormData>;
  updateLabel: LabelAction<FormData>;
  deleteLabel: LabelAction<{ id: string }>;
};

type LabelsProps = LabelsActions & { project: ProjectSummary; labels: Label[] };

function issueCount(count: number) {
  return `${count} ${count === 1 ? "issue" : "issues"}`;
}

function fieldErrors(error: ActionError | null): { name?: string; color?: string } {
  if (!error) return {};
  return error.fields ?? { name: error.message };
}

function useRefreshWhenGone<Input>(act: LabelAction<Input>): LabelAction<Input> {
  const router = useRouter();

  return async (input) => {
    const result = await act(input);
    if (!result.ok && result.error.kind === "notFound") router.refresh();
    return result;
  };
}

export function Labels({ project, labels, ...actions }: LabelsProps) {
  const canEdit = project.archivedAt === null;
  const [creating, setCreating] = useState(false);
  const newLabel = useReturnFocus<HTMLButtonElement>(creating);
  const createForm = creating && (
    <LabelForm
      formLabel="New label"
      hidden={{ key: project.key }}
      start={{ name: "", color: "gray" }}
      submit="Create label"
      submitting="Creating…"
      act={actions.createLabel}
      onClose={() => setCreating(false)}
    />
  );

  return (
    <SettingsLayout medium>
      <SettingsSection
        title="Labels"
        count={labels.length}
        action={
          canEdit &&
          !creating && (
            <Button
              ref={newLabel}
              onClick={() => setCreating(true)}>
              <Plus
                aria-hidden="true"
                className="size-4"
              />
              New label
            </Button>
          )
        }>
        <FieldHelp>Renaming or deleting a label changes every issue in this project that has it.</FieldHelp>
        {labels.length === 0 && !creating ? (
          <IssueEmpty
            action={canEdit ? "Create one." : undefined}
            onAction={() => setCreating(true)}>
            No labels yet.
          </IssueEmpty>
        ) : (
          <ListCard
            label="Labels"
            head={createForm}>
            {labels.length > 0 &&
              labels.map((label) => (
                <LabelRow
                  key={label.id}
                  projectKey={project.key}
                  label={label}
                  canEdit={canEdit}
                  {...actions}
                />
              ))}
          </ListCard>
        )}
      </SettingsSection>
    </SettingsLayout>
  );
}

type LabelFormProps = {
  formLabel: string;
  hidden: Record<string, string>;
  start: { name: string; color: LabelColor };
  submit: string;
  submitting?: string;
  act: LabelAction<FormData>;
  onClose: () => void;
};

function LabelForm({ formLabel, hidden, start, submit, submitting, act, onClose }: LabelFormProps) {
  const nameInput = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(start.name);
  const [color, setColor] = useState(start.color);
  const { error, submit: send, pending } = useFormAction(act, onClose, ["invalid"]);
  const errors = fieldErrors(error);
  const id = useId();
  const nameErrorId = `${id}-name`;
  const colorErrorId = `${id}-color`;

  useEffect(() => {
    nameInput.current?.focus();
    nameInput.current?.select();
  }, []);

  return (
    <form
      noValidate
      aria-label={formLabel}
      onSubmit={send}
      onKeyDown={(event: KeyboardEvent) => event.key === "Escape" && onClose()}
      className="flex w-full flex-wrap items-start gap-3">
      {Object.entries(hidden).map(([field, value]) => (
        <input
          key={field}
          type="hidden"
          name={field}
          value={value}
        />
      ))}
      <div className="grid w-full gap-1.5 sm:w-56">
        <Input
          ref={nameInput}
          name="name"
          aria-label="Name"
          placeholder="Label name"
          readOnly={pending}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? nameErrorId : undefined}
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        {errors.name && <FieldError id={nameErrorId}>{errors.name}</FieldError>}
      </div>
      <div className="grid gap-1.5">
        <Swatches
          name="color"
          value={color}
          onChange={setColor}
          aria-describedby={errors.color ? colorErrorId : undefined}
        />
        {errors.color && <FieldError id={colorErrorId}>{errors.color}</FieldError>}
      </div>
      <div className="ml-auto flex h-input items-center gap-2">
        <Button
          tone="ghost"
          size="sm"
          onClick={onClose}>
          Cancel
        </Button>
        <Button
          tone="primary"
          size="sm"
          type="submit"
          disabled={pending}
          aria-busy={pending || undefined}>
          {pending && submitting ? submitting : submit}
        </Button>
      </div>
    </form>
  );
}

function LabelRow({
  projectKey,
  label,
  canEdit,
  updateLabel,
  deleteLabel,
}: Omit<LabelsActions, "createLabel"> & { projectKey: string; label: Label; canEdit: boolean }) {
  const update = useRefreshWhenGone(updateLabel);
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const editButton = useReturnFocus<HTMLButtonElement>(editing);

  if (editing) {
    return (
      <ListCardRow>
        <LabelForm
          formLabel={`Edit ${label.name}`}
          hidden={{ id: label.id }}
          start={label}
          submit="Save"
          act={update}
          onClose={() => setEditing(false)}
        />
      </ListCardRow>
    );
  }

  return (
    <ListCardRow>
      <LabelTag color={label.color}>{label.name}</LabelTag>
      <ListCardCount>
        {label.issueCount === 0 ? (
          "No issues"
        ) : (
          <Link href={`/project/${projectKey}/list?label=${encodeURIComponent(label.name)}`}>
            {issueCount(label.issueCount)}
          </Link>
        )}
      </ListCardCount>
      {canEdit && (
        <span className="flex gap-0.5">
          <Button
            ref={editButton}
            tone="ghost"
            icon
            aria-label={`Edit ${label.name}`}
            onClick={() => setEditing(true)}>
            <Pencil
              aria-hidden="true"
              className="size-3.5"
            />
          </Button>
          <Button
            tone="ghost"
            icon
            aria-label={`Delete ${label.name}`}
            aria-haspopup="dialog"
            className="hover:text-danger"
            onClick={() => setDeleting(true)}>
            <Trash2
              aria-hidden="true"
              className="size-3.5"
            />
          </Button>
        </span>
      )}
      {deleting && (
        <DeleteDialog
          label={label}
          deleteLabel={deleteLabel}
          onClose={() => setDeleting(false)}
        />
      )}
    </ListCardRow>
  );
}

function DeleteDialog({
  label,
  deleteLabel,
  onClose,
}: Pick<LabelsActions, "deleteLabel"> & { label: Label; onClose: () => void }) {
  const call = useActionCall();
  const remove = useRefreshWhenGone(deleteLabel);
  const cancel = useRef<HTMLButtonElement>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    cancel.current?.focus();
  }, []);

  async function confirm() {
    setBusy(true);
    await call(() => remove({ id: label.id }));
    onClose();
  }

  return (
    <Dialog
      open
      title={`Delete ${label.name}?`}
      onClose={onClose}
      actions={
        <>
          <Button
            ref={cancel}
            onClick={onClose}>
            Cancel
          </Button>
          <Button
            tone="danger"
            busy={busy ? "Deleting…" : undefined}
            aria-busy={busy || undefined}
            onClick={confirm}>
            Delete label
          </Button>
        </>
      }>
      <p>It will be removed from {issueCount(label.issueCount)}.</p>
    </Dialog>
  );
}