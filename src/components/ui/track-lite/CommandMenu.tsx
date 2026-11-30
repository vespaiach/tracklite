import { CircleAlert, X } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Button as AriaButton, type Key, ListBox, Popover, Select } from "react-aria-components";
import { cx } from "./cx";
import { Kbd } from "./Kbd";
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

export type Command = {
  id: string;
  label: string;
  path?: string;
  icon?: ReactNode;
  keys?: string[];
  run: () => void;
};

export type CommandMenuProps = {
  open: boolean;
  onClose: () => void;
  commands: Command[];
  scope?: ReactNode;
  placeholder?: string;
  inline?: boolean;
};

export function CommandMenu({
  open,
  onClose,
  commands,
  scope,
  placeholder = "Type a command or search…",
  inline,
}: CommandMenuProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const matches = useMemo(
    () => commands.filter((command) => command.label.toLowerCase().includes(query.toLowerCase())),
    [commands, query],
  );

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setSelected(0);
    if (!inline) input.current?.focus();
  }, [open, inline]);

  useEffect(() => {
    const element = backdrop.current;
    if (!open || !element) return;
    const onMouseDown = (event: MouseEvent) => {
      if (event.target === element) onClose();
    };
    element.addEventListener("mousedown", onMouseDown);
    return () => element.removeEventListener("mousedown", onMouseDown);
  }, [open, onClose]);

  if (!open) return null;

  const choose = (command: Command) => {
    command.run();
    onClose();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelected((index) => Math.min(index + 1, matches.length - 1));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelected((index) => Math.max(index - 1, 0));
    }
    if (event.key === "Enter" && matches[selected]) choose(matches[selected]);
    if (event.key === "Escape") onClose();
  };

  const panel = (
    <div
      role="dialog"
      aria-label="Command menu"
      className="relative w-full max-w-[600px] overflow-hidden rounded-lg border border-line bg-raised font-sans text-ui text-ink shadow-modal"
      onKeyDown={onKeyDown}>
      <div className="flex h-13 items-center gap-2 border-b border-line px-4">
        {scope}
        <input
          ref={input}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelected(0);
          }}
          placeholder={placeholder}
          className="m-0 h-full min-w-0 flex-1 border-0 bg-transparent p-0 font-sans text-[16px] text-ink outline-none placeholder:text-ink-faint"
        />
      </div>
      <div
        role="listbox"
        className="max-h-[300px] overflow-auto p-1">
        {matches.length === 0 && <div className="px-3 py-4 text-ink-tertiary">No results for “{query}”</div>}
        {matches.map((command, index) => (
          <button
            key={command.id}
            type="button"
            role="option"
            aria-selected={index === selected}
            onMouseEnter={() => setSelected(index)}
            onClick={() => choose(command)}
            className="m-0 flex h-9 w-full cursor-pointer items-center gap-3 rounded-xs border-0 bg-transparent px-3 text-left font-sans text-ui text-ink-body aria-selected:bg-hover aria-selected:text-ink [&>svg]:text-ink-tertiary">
            {command.icon}
            {command.label}
            {command.path && <span className="text-caption text-ink-tertiary">{command.path}</span>}
            {command.keys && (
              <span className="ml-auto inline-flex items-center gap-1">
                {command.keys.map((key) => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-4 border-t border-line px-4 py-2 text-caption text-ink-tertiary [&>span]:inline-flex [&>span]:items-center [&>span]:gap-1">
        <span>
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd> navigate
        </span>
        <span>
          <Kbd>↵</Kbd> open
        </span>
        <span>
          <Kbd>esc</Kbd> close
        </span>
      </div>
    </div>
  );

  if (inline) return panel;
  return (
    <div
      ref={backdrop}
      className="fixed inset-0 z-50 grid items-start justify-items-center bg-scrim px-4 pt-[14vh]">
      {panel}
    </div>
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