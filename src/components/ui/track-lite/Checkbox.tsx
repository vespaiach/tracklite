import { type ComponentProps, type ReactNode, useEffect, useRef } from "react";
import { cx } from "./cx";

const box = cx(
  "m-0 grid size-3.5 shrink-0 cursor-pointer appearance-none place-content-center rounded-xs border border-control-border bg-raised",
  "focus-visible:shadow-focus focus-visible:outline-none",
  "checked:border-accent checked:bg-accent indeterminate:border-accent indeterminate:bg-accent",
  "after:h-[5px] after:w-2 after:-translate-y-px after:-rotate-45 after:border-0 after:border-b-[1.5px] after:border-l-[1.5px] after:border-solid after:border-on-accent after:opacity-0 after:content-['']",
  "checked:after:opacity-100",
  "indeterminate:after:h-0 indeterminate:after:translate-y-0 indeterminate:after:rotate-0 indeterminate:after:border-l-0 indeterminate:after:opacity-100",
);

export type CheckboxProps = Omit<ComponentProps<"input">, "type" | "ref"> & {
  label?: ReactNode;
  indeterminate?: boolean;
};

export function Checkbox({ label, indeterminate = false, className, ...rest }: CheckboxProps) {
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label
      className={cx("inline-flex cursor-pointer items-center gap-2 font-sans text-ui text-ink", className)}>
      <input
        ref={input}
        type="checkbox"
        className={box}
        {...rest}
      />
      {label}
    </label>
  );
}