import { Avatar, AvatarStack, LabelTag, PickerItem, Tag } from "../components/ui/track-lite";
import type { IssueLabel, MemberSummary } from "../contract";
import { formatExact, formatUpdated } from "./dates";

const labelsShown = 2;

export function LabelPills({ labels, className }: { labels: IssueLabel[]; className: string }) {
  const hidden = labels.slice(labelsShown);
  return (
    <span className={className}>
      {labels.slice(0, labelsShown).map((label) => (
        <LabelTag
          key={label.id}
          color={label.color}>
          {label.name}
        </LabelTag>
      ))}
      {hidden.length > 0 && (
        <Tag title={hidden.map((label) => label.name).join(", ")}>{`+${hidden.length}`}</Tag>
      )}
    </span>
  );
}

export function UpdatedAt({ at }: { at: string }) {
  return (
    <time
      dateTime={at}
      className="font-mono text-id whitespace-nowrap text-ink-tertiary"
      title={`Updated ${formatExact(at)}`}>
      {formatUpdated(at)}
    </time>
  );
}

export function memberName(member: MemberSummary) {
  return member.deactivated ? `${member.fullName} (deactivated)` : member.fullName;
}

export function assignedTo(assignees: MemberSummary[]) {
  return assignees.length > 0 ? `assigned to ${memberNames(assignees)}` : "unassigned";
}

export function Assignees({ assignees }: { assignees: MemberSummary[] }) {
  return (
    <span className="flex items-center gap-2 justify-self-end">
      {assignees.length > 0 ? <AvatarStack members={assignees} /> : <Avatar title="Unassigned" />}
    </span>
  );
}

export function memberNames(members: MemberSummary[]) {
  return members.map(memberName).join(", ");
}

export function assigneeOptions(members: MemberSummary[]) {
  return members
    .filter((member) => !member.deactivated)
    .map((member) => (
      <PickerItem
        key={member.username}
        id={member.username}
        textValue={`${member.fullName} ${member.username}`}>
        <span aria-hidden="true">
          <Avatar member={member} />
        </span>
        {member.fullName}
      </PickerItem>
    ));
}

export function toggled(keys: string[], key: string) {
  return keys.includes(key) ? keys.filter((each) => each !== key) : [...keys, key];
}