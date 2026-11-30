"use client";

import { Archive, ArchiveRestore, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useActionCall } from "../../../../../components/useActionCall";
import { useFormAction } from "../../../../../components/useFormAction";
import {
  AppBar,
  Button,
  Crumbs,
  Dialog,
  Field,
  FormStatus,
  Input,
  SettingsAction,
  SettingsCard,
  SettingsForm,
  SettingsLayout,
  SettingsSection,
  Tag,
} from "../../../../../components/ui/track-lite";
import type { ActionResult, FormAction, ProjectSummary } from "../../../../../contract";
import { loadPage } from "../../../../../lib/load-page";

export type ProjectSettingsActions = {
  renameProject: FormAction<{ name: string }>;
  archiveProject: (change: { key: string; archived: boolean }) => Promise<ActionResult<null>>;
  deleteProject: (project: { key: string }) => Promise<ActionResult<null>>;
};

type ProjectSettingsProps = ProjectSettingsActions & { project: ProjectSummary };

export function ProjectSettings({
  project,
  renameProject,
  archiveProject,
  deleteProject,
}: ProjectSettingsProps) {
  return (
    <>
      <SettingsTitleBar project={project} />
      <SettingsLayout medium>
        <SettingsSection title="General">
          <SettingsCard>
            <GeneralForm
              project={project}
              renameProject={renameProject}
            />
          </SettingsCard>
        </SettingsSection>
        <ArchiveSection
          project={project}
          archiveProject={archiveProject}
        />
        <DeleteSection
          project={project}
          deleteProject={deleteProject}
        />
      </SettingsLayout>
    </>
  );
}

function SettingsTitleBar({ project }: { project: ProjectSummary }) {
  return (
    <AppBar>
      <Crumbs
        items={[
          { label: `${project.name} · ${project.key}`, href: `/project/${project.key}` },
          { label: "Settings" },
        ]}
      />
      {project.archivedAt !== null && <Tag tone="neutral">Archived</Tag>}
    </AppBar>
  );
}

function GeneralForm({
  project,
  renameProject,
}: Pick<ProjectSettingsActions, "renameProject"> & { project: ProjectSummary }) {
  const archived = project.archivedAt !== null;
  const [name, setName] = useState(project.name);
  const [saved, setSaved] = useState(false);
  const { error, submit, pending } = useFormAction(
    renameProject,
    (renamed) => {
      setName(renamed.name);
      setSaved(true);
    },
    ["invalid"],
  );

  return (
    <SettingsForm
      aria-label="Rename project"
      onSubmit={(event) => {
        setSaved(false);
        submit(event);
      }}>
      <input
        type="hidden"
        name="key"
        value={project.key}
      />
      <Field
        label="Name"
        error={error ? (error.fields?.name ?? error.message) : undefined}>
        {(props) => (
          <Input
            {...props}
            name="name"
            disabled={archived}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        )}
      </Field>
      <Field
        label="Key"
        help={`Issue IDs start with the key, such as ${project.key}-1. It can’t be changed.`}>
        {(props) => (
          <Input
            {...props}
            disabled
            value={project.key}
          />
        )}
      </Field>
      {!archived && (
        <div className="flex items-center justify-end gap-4">
          {saved && <FormStatus>Saved.</FormStatus>}
          <Button
            tone="primary"
            type="submit"
            busy={pending ? "Saving…" : undefined}
            aria-busy={pending || undefined}>
            Save
          </Button>
        </div>
      )}
    </SettingsForm>
  );
}

function ArchiveSection({
  project,
  archiveProject,
}: Pick<ProjectSettingsActions, "archiveProject"> & { project: ProjectSummary }) {
  const call = useActionCall();
  const [busy, setBusy] = useState(false);
  const archived = project.archivedAt !== null;
  const action = archived ? "Unarchive project" : "Archive project";

  async function toggle() {
    setBusy(true);
    await call(() => archiveProject({ key: project.key, archived: !archived }));
    setBusy(false);
  }

  return (
    <SettingsSection title="Archive">
      <SettingsCard>
        <SettingsAction
          title={action}
          action={
            <Button
              tone={archived ? "primary" : "secondary"}
              disabled={busy}
              aria-busy={busy || undefined}
              onClick={toggle}>
              {archived ? (
                <ArchiveRestore
                  aria-hidden="true"
                  className="size-4"
                />
              ) : (
                <Archive
                  aria-hidden="true"
                  className="size-4"
                />
              )}
              {action}
            </Button>
          }>
          {archived
            ? "The project returns to the sidebar and becomes editable again."
            : "The project moves to Archived projects. Its description, issues, comments and labels become read-only, and its issues leave My issues. You can unarchive it later."}
        </SettingsAction>
      </SettingsCard>
    </SettingsSection>
  );
}

function DeleteSection({
  project,
  deleteProject,
}: Pick<ProjectSettingsActions, "deleteProject"> & { project: ProjectSummary }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <SettingsSection title="Danger zone">
      <SettingsCard danger>
        <SettingsAction
          danger
          title="Delete project"
          action={
            <Button
              tone="danger"
              aria-haspopup="dialog"
              onClick={() => setConfirming(true)}>
              <Trash2
                aria-hidden="true"
                className="size-4"
              />
              Delete project…
            </Button>
          }>
          Permanently deletes the project with all its issues and comments. Nothing can be restored.
        </SettingsAction>
      </SettingsCard>
      {confirming && (
        <DeleteDialog
          project={project}
          deleteProject={deleteProject}
          onCancel={() => setConfirming(false)}
        />
      )}
    </SettingsSection>
  );
}

function DeleteDialog({
  project,
  deleteProject,
  onCancel,
}: Pick<ProjectSettingsActions, "deleteProject"> & { project: ProjectSummary; onCancel: () => void }) {
  const call = useActionCall();
  const cancel = useRef<HTMLButtonElement>(null);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    cancel.current?.focus();
  }, []);

  async function confirm() {
    setBusy(true);
    if (await call(() => deleteProject({ key: project.key }))) loadPage("/my-issues");
    else setBusy(false);
  }

  return (
    <Dialog
      open
      title={`Delete ${project.name} · ${project.key}?`}
      onClose={onCancel}
      actions={
        <>
          <Button
            ref={cancel}
            onClick={onCancel}>
            Cancel
          </Button>
          <Button
            tone="danger"
            disabled={typed !== project.key || busy}
            aria-busy={busy || undefined}
            onClick={confirm}>
            Delete project
          </Button>
        </>
      }>
      <SettingsForm
        aria-label="Confirm deletion"
        onSubmit={(event) => event.preventDefault()}>
        <p>This permanently deletes the project with all its issues and comments. Nothing can be restored.</p>
        <Field label={`Type ${project.key} to confirm`}>
          {(props) => (
            <Input
              {...props}
              autoComplete="off"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
            />
          )}
        </Field>
      </SettingsForm>
    </Dialog>
  );
}