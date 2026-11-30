import type { ComponentProps } from "react";
import { cx } from "./cx";

export type KbdTone = "default" | "accent" | "inverse";

const tones: Record<KbdTone, string> = {
  default: "border-line bg-subtle text-ink-tertiary",
  accent: "border-on-accent/35 text-on-accent",
  inverse: "border-ink-inverse/30 text-ink-inverse",
};

export function Kbd({ tone = "default", className, ...rest }: ComponentProps<"kbd"> & { tone?: KbdTone }) {
  return (
    <kbd
      className={cx(
        "inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-xs border px-1 font-sans text-micro",
        tones[tone],
        className,
      )}
      {...rest}
    />
  );
}