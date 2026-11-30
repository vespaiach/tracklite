"use client";

import { Folder, List as ListIcon, Settings, SquareKanban, Tag as TagIcon } from "lucide-react";
import { useSelectedLayoutSegment } from "next/navigation";
import { Link } from "../../../../components/leave-guard";
import {
  AppBar,
  AppBarTitle,
  buttonClass,
  Crumbs,
  LinkTabs,
  Tag,
} from "../../../../components/ui/track-lite";
import type { Issue } from "../../../../contract";
import { loadPage } from "../../../../lib/load-page";
import { NewIssueButton, type NewIssueProps } from "./NewIssueDialog";

type IssueCrumb = Pick<Issue, "id" | "title">;

export type ProjectHeaderProps = Omit<NewIssueProps, "onCreated"> & { admin: boolean; issue?: IssueCrumb };

export function ProjectHeader({ project, admin, issue, ...newIssue }: ProjectHeaderProps) {
  const segment = useSelectedLayoutSegment() ?? "board";
  const view = issue ? undefined : segment;
  const base = `/project/${project.key}`;
  const title = `${project.name} · ${project.key}`;
  const details = (
    <Link
      href={`${base}/detail`}
      aria-label="Project details"
      title="Project details"
      aria-current={view === "detail" ? "page" : undefined}
      className={buttonClass({ tone: "ghost", size: "sm", icon: true })}>
      <Folder className="size-4" />
    </Link>
  );

  if (view === "settings") return null;

  return (
    <AppBar
      end={
        <>
          {admin && (
            <Link
              href={`${base}/settings`}
              aria-label="Project settings"
              className={buttonClass({ tone: "ghost", size: "sm", icon: true })}>
              <Settings className="size-4" />
            </Link>
          )}
          {!project.archivedAt && (
            <NewIssueButton
              project={project}
              {...newIssue}
              onCreated={(id) => loadPage(`/issue/${id}`)}
            />
          )}
        </>
      }>
      {issue ? (
        <Crumbs
          lead={details}
          items={[
            { label: title, href: base },
            { label: issue.id, title: issue.title, mono: true },
          ]}
        />
      ) : (
        <div className="flex min-w-0 items-center gap-0.5">
          {details}
          <AppBarTitle>{title}</AppBarTitle>
        </div>
      )}
      {project.archivedAt && <Tag tone="neutral">Archived</Tag>}
      <LinkTabs
        label="Project views"
        className="ml-1 shrink-0 md:ml-2"
        options={[
          { href: base, label: "Board", icon: <SquareKanban />, current: view === "board" },
          { href: `${base}/list`, label: "List", icon: <ListIcon />, current: view === "list" },
          { href: `${base}/labels`, label: "Labels", icon: <TagIcon />, current: view === "labels" },
        ]}
      />
    </AppBar>
  );
}