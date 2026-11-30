import type { ComponentProps, ReactNode } from "react";
import { type LabelColor, labelColors } from "../../../contract/projects";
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

export function colorName(color: LabelColor) {
  return color[0].toUpperCase() + color.slice(1);
}

const swatchFills: Record<LabelColor, string> = {
  gray: "bg-label-gray-ink",
  red: "bg-label-red-ink",
  orange: "bg-label-orange-ink",
  yellow: "bg-label-yellow-ink",
  green: "bg-label-green-ink",
  blue: "bg-label-blue-ink",
  purple: "bg-label-purple-ink",
  pink: "bg-label-pink-ink",
};

export type SwatchesProps = {
  name: string;
  value: LabelColor;
  onChange: (color: LabelColor) => void;
  "aria-describedby"?: string;
};

export function Swatches({ name, value, onChange, ...rest }: SwatchesProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Color"
      className="flex h-input items-center gap-1"
      {...rest}>
      {labelColors.map((color) => (
        <label
          key={color}
          className="grid size-6 cursor-pointer place-items-center rounded-full has-focus-visible:shadow-focus">
          <input
            type="radio"
            name={name}
            value={color}
            aria-label={colorName(color)}
            checked={value === color}
            onChange={() => onChange(color)}
            className="sr-only"
          />
          <span
            aria-hidden="true"
            className={cx(
              "size-4 rounded-full",
              swatchFills[color],
              value === color && "ring-2 ring-accent ring-offset-2 ring-offset-raised",
            )}
          />
        </label>
      ))}
    </div>
  );
}

export function Mono({ children }: { children: ReactNode }) {
  return <span className="font-mono">{children}</span>;
}