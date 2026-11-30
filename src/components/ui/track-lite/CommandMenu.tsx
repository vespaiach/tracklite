import { CircleAlert, X } from "lucide-react";
import type { ReactNode } from "react";
import { Button as AriaButton, type Key, ListBox, Popover, Select } from "react-aria-components";
import { cx } from "./cx";
import { popClass } from "./Pop";

export function Filters({ children, label }: { children: ReactNode; label: string }) {
  return (
    <search
      aria-label={label}
      className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-line bg-canvas px-4 py-2 font-sans">
      {children}
    </search>
  );
}

const chipSegment = "inline-flex items-center gap-1 px-1.5";

const chipButton = cx(
  "m-0 inline-flex cursor-pointer items-center gap-1 border-0 border-l border-line bg-transparent font-sans text-caption outline-none",
  "hover:bg-hover focus-visible:shadow-[inset_0_0_0_2px_var(--color-accent)] aria-expanded:bg-hover",
);

const addButton = cx(
  "m-0 inline-flex h-control-sm cursor-pointer items-center gap-1 rounded-sm border border-dashed border-line-strong",
  "bg-transparent px-2 font-sans text-caption text-ink-secondary outline-none",
  "hover:bg-hover hover:text-ink focus-visible:shadow-focus aria-expanded:bg-hover",
);

export type FilterPickerProps = {
  field: string;
  icon?: ReactNode;
  values: string[];
  selectedKeys: Key[];
  onToggle: (key: Key) => void;
  onClear: () => void;
  children: ReactNode;
};

export function FilterPicker({
  field,
  icon,
  values,
  selectedKeys,
  onToggle,
  onClear,
  children,
}: FilterPickerProps) {
  const rule = values.length > 0;
  const fieldIcon = icon && (
    <span
      aria-hidden="true"
      className="flex text-ink-tertiary [&_svg]:size-3.5">
      {icon}
    </span>
  );

  return (
    <fieldset
      aria-label={`${field} filter`}
      className={cx(
        "m-0 min-w-0 p-0",
        rule
          ? "inline-flex h-control-sm items-stretch overflow-hidden rounded-sm border border-line bg-raised text-caption leading-none"
          : "contents",
      )}>
      {rule && (
        <span className={cx(chipSegment, "text-ink-secondary")}>
          {fieldIcon}
          {field}
        </span>
      )}
      {rule && (
        <span className={cx(chipSegment, "border-l border-line text-ink-tertiary")}>
          {values.length > 1 ? "is any of" : "is"}
        </span>
      )}
      <Select
        aria-label={field}
        selectionMode="multiple"
        className="flex"
        value={selectedKeys}
        onChange={(keys) => {
          const toggled =
            keys.find((key) => !selectedKeys.includes(key)) ??
            selectedKeys.find((key) => !keys.includes(key));
          if (toggled !== undefined) onToggle(toggled);
        }}>
        <AriaButton className={rule ? cx(chipButton, "px-1.5 font-medium text-ink") : addButton}>
          {rule ? (
            values.join(", ")
          ) : (
            <>
              {fieldIcon}
              {field}
            </>
          )}
        </AriaButton>
        <Popover
          placement="bottom start"
          className={popClass}>
          <ListBox
            aria-label={field}
            className="outline-none">
            {children}
          </ListBox>
        </Popover>
      </Select>
      {rule && (
        <button
          type="button"
          aria-label={`Clear ${field.toLowerCase()} filter`}
          onClick={onClear}
          className={cx(chipButton, "px-1 text-ink-tertiary hover:text-ink")}>
          <X
            aria-hidden="true"
            className="size-3.5"
          />
        </button>
      )}
    </fieldset>
  );
}

export type ToastItem = { id: number; message: ReactNode };

export function Toasts({ items }: { items: ToastItem[] }) {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 left-4 z-100 grid max-w-[calc(100vw-32px)] gap-2 md:left-[calc(var(--spacing-sidebar)+16px)]">
      {items.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="flex w-[340px] max-w-full items-center gap-2 rounded-md border border-line bg-raised px-3 py-2.5 font-sans text-ui text-ink shadow-modal">
          <CircleAlert
            aria-hidden="true"
            className="size-4 shrink-0 text-danger"
          />
          <span className="flex-1">{toast.message}</span>
        </div>
      ))}
    </div>
  );
}