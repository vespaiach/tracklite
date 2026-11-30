import { User } from "lucide-react";
import { cx } from "./cx";

export type AvatarMember = { username: string; initials: string; deactivated?: boolean };

export type AvatarSize = 16 | 20 | 28;

const sizes: Record<AvatarSize, string> = {
  16: "size-4 text-[8px]",
  20: "size-5 text-[9px]",
  28: "size-7 text-[11px]",
};

const glyphSizes: Record<AvatarSize, string> = { 16: "size-2.5", 20: "size-3", 28: "size-4" };

const colours = [
  "bg-label-orange-bg text-label-orange-ink",
  "bg-label-pink-bg text-label-pink-ink",
  "bg-label-green-bg text-label-green-ink",
  "bg-label-purple-bg text-label-purple-ink",
  "bg-label-blue-bg text-label-blue-ink",
  "bg-label-yellow-bg text-label-yellow-ink",
];

function colourOf(username: string) {
  let hash = 0;
  for (const char of username) hash = (hash * 31 + (char.codePointAt(0) ?? 0)) % 2147483647;
  return colours[hash % colours.length];
}

function fillOf(member: AvatarMember) {
  return member.deactivated ? "bg-label-gray-bg text-label-gray-ink opacity-60" : colourOf(member.username);
}

const round =
  "inline-grid shrink-0 place-items-center rounded-full font-sans leading-none font-semibold uppercase";

export type AvatarProps = { member?: AvatarMember; size?: AvatarSize; title?: string; className?: string };

export function Avatar({ member, size = 20, title, className }: AvatarProps) {
  if (!member)
    return (
      <span
        title={title}
        className={cx(
          round,
          sizes[size],
          "border border-dashed border-control-border text-ink-tertiary",
          className,
        )}>
        <User className={glyphSizes[size]} />
      </span>
    );
  return (
    <span
      title={title}
      className={cx(round, sizes[size], fillOf(member), className)}>
      {member.initials}
    </span>
  );
}

export type StackMember = AvatarMember & { fullName: string; deactivated: boolean };

const stackLimit = 3;

function stackTitle(members: StackMember[]) {
  return members.map((member) => member.fullName + (member.deactivated ? " (deactivated)" : "")).join(", ");
}

export function AvatarStack({ members }: { members: StackMember[] }) {
  const hidden = members.length - stackLimit;
  return (
    <span
      title={stackTitle(members)}
      className="inline-flex [&>*]:ring-2 [&>*]:ring-raised [&>*+*]:-ml-1">
      {members.slice(0, stackLimit).map((member) => (
        <Avatar
          key={member.username}
          member={member}
        />
      ))}
      {hidden > 0 && <span className={cx(round, sizes[20], "bg-subtle text-ink-secondary")}>+{hidden}</span>}
    </span>
  );
}