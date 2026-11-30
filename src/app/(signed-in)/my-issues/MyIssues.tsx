"use client";

import { Inbox } from "lucide-react";
import type { ReactNode } from "react";
import { DelayedFallback } from "../../../components/region/DelayedFallback";
import {
  AppBar,
  AppBarCount,
  AppBarTitle,
  CollapsibleListGroup,
  EmptyState,
  IssueRowLink,
  ListNote,
  ListRowSkeleton,
  PriorityIcon,
  StatusIcon,
} from "../../../components/ui/track-lite";
import { formatExact } from "../../../client/dates";
import { Assignees, assignedTo, LabelPills, UpdatedAt } from "../../../client/IssueCells";
import { priorities, statuses } from "../../../client/issue-fields";
import type { IssueStatus, MyIssue, MyIssueGroup } from "../../../contract";

const collapsedStatuses: IssueStatus[] = ["done", "canceled"];

const placeholderRows = [1, 2, 3, 4, 5, 6];

function issueCount(count: number) {
  return `${count} ${count === 1 ? "issue" : "issues"}`;
}

function groupId(status: IssueStatus) {
  return `my-issues-${status}`;
}

function MyIssuesHeader({ total }: { total: number }) {
  return (
    <AppBar>
      <AppBarTitle>My issues</AppBarTitle>
      {total > 0 && (
        <AppBarCount
          count={total}
          label={issueCount(total)}
        />
      )}
    </AppBar>
  );
}

export function MyIssues({ groups }: { groups: MyIssueGroup[] }) {
  const total = groups.reduce((sum, group) => sum + group.count, 0);

  return (
    <>
      <MyIssuesHeader total={total} />
      {groups.length === 0 ? (
        <main
          aria-label="Issues assigned to you"
          className="grid flex-1 place-items-center">
          <EmptyState
            icon={<Inbox />}
            title="Nothing assigned to you. Open a project to find or create issues."
          />
        </main>
      ) : (
        <IssueGroups groups={groups} />
      )}
    </>
  );
}

export function MyIssuesLoading() {
  return (
    <>
      <MyIssuesHeader total={0} />
      <DelayedFallback>
        <section
          aria-busy="true"
          aria-label="Loading issues">
          {placeholderRows.map((row) => (
            <ListRowSkeleton key={row} />
          ))}
        </section>
      </DelayedFallback>
    </>
  );
}

function IssueGroups({ groups }: { groups: MyIssueGroup[] }) {
  return (
    <main
      aria-label="Issues assigned to you"
      className="min-h-0 flex-1 overflow-y-auto">
      {groups.map((group, index) => (
        <IssueGroup
          key={group.status}
          group={group}
          next={groups[index + 1]?.status}
        />
      ))}
      <ListNote>Sorted by priority, then most recently updated.</ListNote>
    </main>
  );
}

function IssueGroup({ group, next }: { group: MyIssueGroup; next?: IssueStatus }) {
  const { name, kind } = statuses[group.status];
  return (
    <section aria-label={`${name}, ${issueCount(group.count)}`}>
      <CollapsibleListGroup
        id={groupId(group.status)}
        label={name}
        count={group.count}
        defaultExpanded={!collapsedStatuses.includes(group.status)}
        skipTo={next && { id: groupId(next), label: statuses[next].name }}
        icon={
          <span aria-hidden="true">
            <StatusIcon status={kind} />
          </span>
        }>
        {group.issues.map((issue) => (
          <IssueRow
            key={issue.id}
            issue={issue}
            status={<StatusIcon status={kind} />}
          />
        ))}
      </CollapsibleListGroup>
    </section>
  );
}

function IssueRow({ issue, status }: { issue: MyIssue; status: ReactNode }) {
  const { name: priorityName, kind: priorityKind } = priorities[issue.priority];
  return (
    <IssueRowLink
      href={`/issue/${issue.id}`}
      label={`${issue.id}, ${issue.title}, ${priorityName}, ${issue.projectName}, ${assignedTo(issue.assignees)}, updated ${formatExact(issue.updatedAt)}`}
      priority={
        <span title={priorityName}>
          <PriorityIcon priority={priorityKind} />
        </span>
      }
      id={issue.id}
      status={status}
      title={issue.title}
      project={issue.projectName}
      labels={
        issue.labels.length > 0 && (
          <LabelPills
            labels={issue.labels}
            className="contents"
          />
        )
      }
      assignees={<Assignees assignees={issue.assignees} />}
      updated={<UpdatedAt at={issue.updatedAt} />}
    />
  );
}