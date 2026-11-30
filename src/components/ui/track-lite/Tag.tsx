import type { ComponentProps, ReactNode } from "react";
import type { LabelColor } from "../../../contract/projects";
import { cx } from "./cx";

const tag =
  "inline-flex h-5 items-center gap-1 rounded-xs px-1.5 font-sans text-caption font-medium whitespace-nowrap";

export type TagTone = "neutral" | "accent" | "success" | "warning" | "danger";

const tones: Record<TagTone, string> = {
  neutral: "bg-subtle text-ink-secondary",
  accent: "bg-accent-soft text-accent-text",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
};

export type TagProps = ComponentProps<"span"> & { tone?: TagTone };

export function Tag({ tone = "neutral", className, ...rest }: TagProps) {
  return (
    <span
      className={cx(tag, tones[tone], className)}
      {...rest}
    />
  );
}

const labelFills: Record<LabelColor, string> = {
  gray: "bg-label-gray-bg text-label-gray-ink",
  red: "bg-label-red-bg text-label-red-ink",
  orange: "bg-label-orange-bg text-label-orange-ink",
  yellow: "bg-label-yellow-bg text-label-yellow-ink",
  green: "bg-label-green-bg text-label-green-ink",
  blue: "bg-label-blue-bg text-label-blue-ink",
  purple: "bg-label-purple-bg text-label-purple-ink",
  pink: "bg-label-pink-bg text-label-pink-ink",
};

export type LabelTagProps = ComponentProps<"span"> & { color: LabelColor };

export function LabelTag({ color, className, ...rest }: LabelTagProps) {
  return (
    <span
      className={cx(tag, labelFills[color], className)}
      {...rest}
    />
  );
}

export function Mono({ children }: { children: ReactNode }) {
  return <span className="tl-mono">{children}</span>;
}