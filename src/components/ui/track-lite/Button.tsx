import { LoaderCircle } from "lucide-react";
import type { ComponentProps } from "react";
import { cx } from "./cx";

export type ButtonTone = "primary" | "secondary" | "ghost" | "danger";

export type ButtonSize = "sm" | "md" | "lg";

export type ButtonLook = { tone?: ButtonTone; size?: ButtonSize; icon?: boolean; block?: boolean };

const tones: Record<ButtonTone, string> = {
  primary: "border-accent bg-accent text-on-accent hover:border-accent-pressed hover:bg-accent-pressed",
  secondary: "border-line-strong bg-raised text-ink hover:bg-hover [&_svg]:text-ink-secondary",
  ghost: "border-transparent bg-transparent text-ink-secondary hover:bg-hover hover:text-ink",
  danger: "border-line-strong bg-raised text-danger hover:bg-hover",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-control-sm gap-1 px-2 text-caption",
  md: "h-control gap-1.5 px-2.5 text-ui",
  lg: "h-control-lg gap-1.5 px-3.5 text-[14px] leading-5",
};

const iconSizes: Record<ButtonSize, string> = {
  sm: "size-control-sm gap-1 p-0 text-caption",
  md: "size-control gap-1.5 p-0 text-ui",
  lg: "size-control-lg gap-1.5 p-0 text-[14px] leading-5",
};

export function buttonClass(
  { tone = "secondary", size = "md", icon, block }: ButtonLook,
  className?: string,
) {
  return cx(
    "m-0 inline-flex items-center justify-center rounded-sm border font-sans font-medium whitespace-nowrap no-underline",
    "cursor-pointer transition-colors duration-150 ease-out focus-visible:shadow-focus focus-visible:outline-none",
    "aria-busy:cursor-wait aria-busy:opacity-80",
    "disabled:not-aria-busy:cursor-not-allowed disabled:not-aria-busy:border-line disabled:not-aria-busy:bg-hover disabled:not-aria-busy:text-ink-faint",
    tones[tone],
    icon ? iconSizes[size] : sizes[size],
    block && "w-full",
    className,
  );
}

export const textButtonClass =
  "m-0 inline cursor-pointer border-0 bg-transparent p-0 [font:inherit] text-link hover:underline focus-visible:shadow-focus focus-visible:outline-none";

export type ButtonProps = ComponentProps<"button"> & ButtonLook & { busy?: string };

export function Button({
  tone,
  size,
  icon,
  block,
  busy,
  className,
  type = "button",
  disabled,
  children,
  ...rest
}: ButtonProps) {
  const saving = busy !== undefined || rest["aria-busy"] === true;
  return (
    <button
      type={type}
      className={buttonClass({ tone, size, icon, block }, className)}
      disabled={disabled || busy !== undefined}
      {...rest}
      aria-busy={saving || undefined}>
      {saving && <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" />}
      {busy ?? children}
    </button>
  );
}