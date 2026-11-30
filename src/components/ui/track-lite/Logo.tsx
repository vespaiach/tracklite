import type { ComponentProps } from "react";
import { cx } from "./cx";

export type LogoProps = ComponentProps<"span"> & { size: "rail" | "signed-out" };

const sizes = {
  rail: { logo: "gap-2", mark: "size-5", word: "text-ui font-semibold" },
  "signed-out": {
    logo: "gap-2.5",
    mark: "size-9",
    word: "text-[24px] leading-8 font-semibold tracking-[-0.5px]",
  },
};

export function Logo({ size, className, ...rest }: LogoProps) {
  return (
    <span
      className={cx("inline-flex items-center font-sans text-ink", sizes[size].logo, className)}
      {...rest}>
      <LogoMark className={sizes[size].mark} />
      <span className={sizes[size].word}>Tracklite</span>
    </span>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={cx("shrink-0", className)}
      viewBox="0 0 24 24"
      aria-hidden="true">
      <rect
        className="fill-accent"
        width="24"
        height="24"
        rx="6"
      />
      <path
        className="stroke-on-accent"
        d="M6.5 9h11"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        className="stroke-on-accent"
        d="M6.5 15h6"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity=".7"
      />
      <circle
        className="fill-on-accent"
        cx="16.5"
        cy="15"
        r="1.9"
      />
    </svg>
  );
}