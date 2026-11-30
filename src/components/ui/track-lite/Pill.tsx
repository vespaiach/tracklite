import type { ComponentProps, CSSProperties } from "react";
import { cx } from "./cx";

export type PillProps = ComponentProps<"span"> & {
  kind: "id" | "status" | "project" | "cycle" | "label" | "est" | "ai" | "sync";
};

export function Pill({ kind, className, ...rest }: PillProps) {
  return (
    <span
      className={cx("tl-pill", `tl-pill--${kind}`, className)}
      {...rest}
    />
  );
}

export function Dot({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <span
      aria-hidden="true"
      style={style}
      className={cx("tl-dot", className)}
    />
  );
}