import {
  CircleAlert,
  CircleCheck,
  CircleDashed,
  CircleDot,
  CircleX,
  Circle,
  Ellipsis,
  type LucideIcon,
  SignalHigh,
  SignalLow,
  SignalMedium,
} from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "./cx";

export type StatusKind = "backlog" | "todo" | "progress" | "review" | "done" | "canceled";
export type PriorityKind = "urgent" | "high" | "med" | "low" | "none";

const statusGlyphs: Record<StatusKind, LucideIcon> = {
  backlog: CircleDashed,
  todo: Circle,
  progress: CircleDot,
  review: CircleDot,
  done: CircleCheck,
  canceled: CircleX,
};

const priorityGlyphs: Record<PriorityKind, LucideIcon> = {
  urgent: CircleAlert,
  high: SignalHigh,
  med: SignalMedium,
  low: SignalLow,
  none: Ellipsis,
};

export function Status({ status, className }: { status: StatusKind; className?: string }) {
  const Icon = statusGlyphs[status];
  return (
    <span
      role="img"
      aria-label={status}
      className={cx("tl-status", `tl-status--${status}`, className)}>
      <Icon size={14} />
    </span>
  );
}

export function Priority({ priority, className }: { priority: PriorityKind; className?: string }) {
  const Icon = priorityGlyphs[priority];
  return (
    <span
      role="img"
      aria-label={priority}
      className={cx("tl-prio", `tl-prio--${priority}`, className)}>
      <Icon size={14} />
    </span>
  );
}

type IssueStatusKind = Exclude<StatusKind, "todo">;

const statusIcons: Record<IssueStatusKind, { name: string; className: string; shape: ReactNode }> = {
  backlog: {
    name: "Backlog",
    className: "text-status-backlog",
    shape: (
      <circle
        cx="7"
        cy="7"
        r="5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="2.15 2.15"
      />
    ),
  },
  progress: {
    name: "In Progress",
    className: "text-status-progress",
    shape: (
      <>
        <StatusRing />
        <path
          d="M7 3.5a3.5 3.5 0 0 1 0 7z"
          fill="currentColor"
        />
      </>
    ),
  },
  review: {
    name: "In Review",
    className: "text-status-review",
    shape: (
      <>
        <StatusRing />
        <path
          d="M7 7V3.5A3.5 3.5 0 1 1 3.5 7Z"
          fill="currentColor"
        />
      </>
    ),
  },
  done: {
    name: "Done",
    className: "text-status-done",
    shape: (
      <>
        <StatusDisc />
        <path
          d="M4.4 7.2l1.8 1.8 3.4-3.7"
          className="stroke-raised"
          fill="none"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  canceled: {
    name: "Canceled",
    className: "text-status-canceled",
    shape: (
      <>
        <StatusDisc />
        <path
          d="M5 5l4 4M9 5l-4 4"
          className="stroke-raised"
          fill="none"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
};

function StatusRing() {
  return (
    <circle
      cx="7"
      cy="7"
      r="5.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  );
}

function StatusDisc() {
  return (
    <circle
      cx="7"
      cy="7"
      r="6.25"
      fill="currentColor"
    />
  );
}

export function StatusIcon({ status, className }: { status: IssueStatusKind; className?: string }) {
  const icon = statusIcons[status];
  return (
    <svg
      role="img"
      aria-label={icon.name}
      viewBox="0 0 14 14"
      className={cx("size-3.5 shrink-0", icon.className, className)}>
      {icon.shape}
    </svg>
  );
}

const priorityIcons: Record<PriorityKind, { name: string; shape: ReactNode }> = {
  urgent: {
    name: "Urgent",
    shape: (
      <>
        <rect
          x="1.5"
          y="1.5"
          width="13"
          height="13"
          rx="3"
          className="fill-priority-urgent"
        />
        <rect
          x="7.25"
          y="4"
          width="1.5"
          height="5"
          rx=".75"
          className="fill-on-accent"
        />
        <rect
          x="7.25"
          y="10.5"
          width="1.5"
          height="1.5"
          rx=".75"
          className="fill-on-accent"
        />
      </>
    ),
  },
  high: { name: "High", shape: <PriorityBars on={3} /> },
  med: { name: "Medium", shape: <PriorityBars on={2} /> },
  low: { name: "Low", shape: <PriorityBars on={1} /> },
  none: {
    name: "No priority",
    shape: [2, 6.5, 11].map((x) => (
      <rect
        key={x}
        x={x}
        y="7.25"
        width="3"
        height="1.5"
        rx=".75"
        className="fill-priority-on"
      />
    )),
  },
};

function PriorityBars({ on }: { on: number }) {
  return [5, 8, 11].map((height, i) => (
    <rect
      key={height}
      x={2 + i * 4.5}
      y={13.5 - height}
      width="3"
      height={height}
      rx="1"
      className={i < on ? "fill-priority-on" : "fill-priority-off"}
    />
  ));
}

export function PriorityIcon({ priority, className }: { priority: PriorityKind; className?: string }) {
  const icon = priorityIcons[priority];
  return (
    <svg
      role="img"
      aria-label={icon.name}
      viewBox="0 0 16 16"
      className={cx("size-4 shrink-0", className)}>
      {icon.shape}
    </svg>
  );
}

export function Glyph({
  kind,
  className,
}: {
  kind: "sq" | "ci" | "di" | "ln" | "half" | "plus";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cx("tl-glyph", `tl-glyph--${kind}`, className)}>
      <span />
    </span>
  );
}