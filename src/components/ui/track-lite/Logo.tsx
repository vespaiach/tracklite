import type { ComponentProps } from "react";
import { cx } from "./cx";

export type LogoProps = ComponentProps<"span"> & { size: "rail" | "signed-out" };

const sizes = {
  rail: { logo: "gap-2", mark: "size-5", word: "text-ui" },
  "signed-out": { logo: "gap-2.5", mark: "size-9", word: "text-title-lg tracking-tight" },
};

export function Logo({ size, className, ...rest }: LogoProps) {
  const look = sizes[size];
  return (
    <span
      className={cx("inline-flex items-center font-sans text-ink", look.logo, className)}
      {...rest}>
      <LogoMark className={look.mark} />
      <span className={cx("font-semibold", look.word)}>Tracklite</span>
    </span>
  );
}

function LogoMark({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cx("shrink-0", className)}>
      <rect
        width="24"
        height="24"
        rx="6"
        className="fill-accent"
      />
      <path
        d="M6.5 9h11"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="stroke-on-accent"
      />
      <path
        d="M6.5 15h6"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity=".7"
        className="stroke-on-accent"
      />
      <circle
        cx="16.5"
        cy="15"
        r="1.9"
        className="fill-on-accent"
      />
    </svg>
  );
}