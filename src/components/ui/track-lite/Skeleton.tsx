import { cx } from "./cx";

export function Skeleton({ round, className }: { round?: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cx("block shrink-0 bg-hover", round ? "size-5 rounded-full" : "h-3 rounded-xs", className)}
    />
  );
}