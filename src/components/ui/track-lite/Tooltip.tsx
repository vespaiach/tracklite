import { Children, cloneElement, useId, useState } from "react";
import type { FocusEvent, KeyboardEvent, MouseEvent, ReactElement, ReactNode } from "react";
import { cx } from "./cx";
import { Kbd } from "./Kbd";

type TooltipChildProps = {
  "aria-describedby"?: string;
  onMouseEnter?: (event: MouseEvent<HTMLElement>) => void;
  onMouseLeave?: (event: MouseEvent<HTMLElement>) => void;
  onFocus?: (event: FocusEvent<HTMLElement>) => void;
  onBlur?: (event: FocusEvent<HTMLElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
};

export type TooltipProps = {
  tip: ReactNode;
  keys?: string[];
  block?: boolean;
  children: ReactElement<TooltipChildProps>;
};

export function Tooltip({ tip, keys, block, children }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const child = Children.only(children);
  const own = child.props;
  return (
    <span
      className={cx(
        "relative",
        block ? "flex [&>:first-child]:min-w-0 [&>:first-child]:flex-1" : "inline-flex",
      )}>
      {cloneElement(child, {
        "aria-describedby": cx(own["aria-describedby"], id),
        onMouseEnter: (event) => {
          own.onMouseEnter?.(event);
          setOpen(true);
        },
        onMouseLeave: (event) => {
          own.onMouseLeave?.(event);
          setOpen(false);
        },
        onFocus: (event) => {
          own.onFocus?.(event);
          if (event.currentTarget.matches(":focus-visible")) setOpen(true);
        },
        onBlur: (event) => {
          own.onBlur?.(event);
          setOpen(false);
        },
        onKeyDown: (event) => {
          own.onKeyDown?.(event);
          if (event.key === "Escape" && open) {
            event.stopPropagation();
            setOpen(false);
          }
        },
      })}
      <span
        id={id}
        role="tooltip"
        hidden={!open}
        className={cx(
          "pointer-events-none absolute top-full left-0 z-60 mt-1.5 w-max max-w-[200px] items-center gap-1.5 rounded-xs bg-inverse px-2 py-1",
          "font-sans text-caption font-medium tracking-normal whitespace-normal normal-case text-ink-inverse shadow-modal [overflow-wrap:anywhere]",
          open && "inline-flex",
        )}>
        {tip}
        {keys?.map((key) => (
          <Kbd
            key={key}
            tone="inverse">
            {key}
          </Kbd>
        ))}
      </span>
    </span>
  );
}