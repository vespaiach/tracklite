"use client";

import { Ellipsis, Folder, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { startTransition, useEffect, useRef, useState } from "react";
import { useReturnFocus } from "../../../../client/useReturnFocus";
import { Link } from "../../../../components/leave-guard";
import { useToast } from "../../../../components/toast";
import {
  AppBar,
  Button,
  buttonClass,
  Crumbs,
  Dialog,
  Menu,
  MenuItem,
  Tag,
} from "../../../../components/ui/track-lite";
import type { ActionResult, Issue, ProjectSummary } from "../../../../contract";

type HeaderIssue = Pick<Issue, "id" | "title" | "archived" | "createdBy">;

type DeleteIssue = (issue: { id: string }) => Promise<ActionResult<null>>;

export type IssueHeaderProps = {
  project: ProjectSummary;
  issue: HeaderIssue;
  me: { username: string; admin: boolean };
  deleteIssue: DeleteIssue;
};

export function IssueHeader({ project, issue, me, deleteIssue }: IssueHeaderProps) {
  const [confirming, setConfirming] = useState(false);
  const actions = useReturnFocus<HTMLButtonElement>(confirming);
  const base = `/project/${project.key}`;
  const canDelete = !issue.archived && (me.admin || me.username === issue.createdBy.username);

  return (
    <>
      <AppBar
        end={
          canDelete && (
            <Menu
              ref={actions}
              label="Issue actions"
              icon={<Ellipsis className="size-4" />}
              onAction={() => setConfirming(true)}>
              <MenuItem
                id="delete"
                danger
                icon={<Trash2 className="size-4" />}>
                Delete issue…
              </MenuItem>
            </Menu>
          )
        }>
        <Crumbs
          lead={
            <Link
              href={`${base}/detail`}
              aria-label="Project details"
              title="Project details"
              className={buttonClass({ tone: "ghost", size: "sm", icon: true })}>
              <Folder className="size-4" />
            </Link>
          }
          items={[
            { label: `${project.name} · ${project.key}`, href: base },
            { label: issue.id, title: issue.title, mono: true },
          ]}
        />
        {project.archivedAt && <Tag tone="neutral">Archived</Tag>}
      </AppBar>
      {confirming && (
        <DeleteDialog
          issue={issue}
          projectHref={base}
          deleteIssue={deleteIssue}
          onCancel={() => setConfirming(false)}
        />
      )}
    </>
  );
}

const couldNotSave = "Couldn’t save. Try again.";

function DeleteDialog({
  issue,
  projectHref,
  deleteIssue,
  onCancel,
}: {
  issue: HeaderIssue;
  projectHref: string;
  deleteIssue: DeleteIssue;
  onCancel: () => void;
}) {
  const router = useRouter();
  const toast = useToast();
  const [deleting, setDeleting] = useState(false);
  const cancel = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    cancel.current?.focus();
  }, []);

  async function confirm() {
    setDeleting(true);
    const result = await deleteIssue({ id: issue.id }).catch(() => undefined);
    if (result?.ok) return startTransition(() => router.push(projectHref));

    setDeleting(false);
    toast(result ? result.error.message : couldNotSave);
  }

  return (
    <Dialog
      open
      role="alertdialog"
      title={`Delete ${issue.id}?`}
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
            busy={deleting ? "Deleting…" : undefined}
            aria-busy={deleting || undefined}
            onClick={confirm}>
            Delete issue
          </Button>
        </>
      }>
      {`“${issue.title}” and its comments will be deleted permanently. You can’t undo this.`}
    </Dialog>
  );
}