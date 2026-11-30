import type { MouseEvent, ReactNode } from "react";
import {
  Tab as AriaTab,
  TabList as AriaTabList,
  TabPanel as AriaTabPanel,
  Tabs as AriaTabs,
  type Key,
} from "react-aria-components";
import { cx } from "./cx";
import { Link } from "../../leave-guard";

const track = "inline-flex gap-0.5 rounded-sm bg-hover p-0.5 font-sans";

function itemClass(on?: boolean) {
  return cx(
    "inline-flex h-control-sm cursor-pointer items-center gap-1 rounded-xs px-2 text-caption font-medium no-underline",
    "transition-colors duration-150 ease-out focus-visible:shadow-focus focus-visible:outline-none",
    on ? "bg-raised text-ink shadow-subtle ring-1 ring-line" : "text-ink-secondary hover:text-ink",
  );
}

export type SegmentedProps<T extends string> = {
  name: string;
  options: { value: T; label: ReactNode }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

export function Segmented<T extends string>({
  name,
  options,
  value,
  onChange,
  className,
}: SegmentedProps<T>) {
  return (
    <div
      role="radiogroup"
      className={cx(track, className)}>
      {options.map((option) => (
        <label
          key={option.value}
          className={cx(itemClass(value === option.value), "has-focus-visible:shadow-focus")}>
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="sr-only"
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}

export type LinkTabsProps = {
  label: string;
  options: {
    href: string;
    label: ReactNode;
    icon?: ReactNode;
    current?: boolean;
    onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  }[];
  className?: string;
};

export function LinkTabs({ label, options, className }: LinkTabsProps) {
  return (
    <nav
      aria-label={label}
      className={cx(track, className)}>
      {options.map((option) => (
        <Link
          key={option.href}
          href={option.href}
          onClick={option.onClick}
          className={itemClass(option.current)}
          aria-current={option.current ? "page" : undefined}>
          {option.icon && (
            <span
              aria-hidden="true"
              className="inline-flex [&_svg]:size-3.5">
              {option.icon}
            </span>
          )}
          <span className={option.icon ? "max-sm:sr-only" : undefined}>{option.label}</span>
        </Link>
      ))}
    </nav>
  );
}

export type TabsProps = {
  selectedKey?: Key;
  defaultSelectedKey?: Key;
  onSelectionChange?: (key: Key) => void;
  children: ReactNode;
};

export function Tabs(props: TabsProps) {
  return (
    <AriaTabs
      {...props}
      className="grid gap-4 font-sans"
    />
  );
}

export function TabList({ label, children }: { label: string; children: ReactNode }) {
  return (
    <AriaTabList
      aria-label={label}
      className="flex gap-4 border-b border-line">
      {children}
    </AriaTabList>
  );
}

export function Tab({ id, count, children }: { id: Key; count?: number; children: string }) {
  return (
    <AriaTab
      id={id}
      className={cx(
        "-mb-px flex h-control cursor-pointer items-center gap-1.5 border-b-2 text-ui outline-none",
        "border-transparent text-ink-secondary hover:text-ink focus-visible:shadow-focus",
        "data-selected:border-accent data-selected:font-medium data-selected:text-ink",
      )}>
      {children}
      {count != null && " "}
      {count != null && (
        <span className="rounded-xs bg-subtle px-1 font-mono text-micro text-ink-tertiary">{count}</span>
      )}
    </AriaTab>
  );
}

export function TabPanel({ id, children }: { id: Key; children: ReactNode }) {
  return (
    <AriaTabPanel
      id={id}
      className="outline-none focus-visible:shadow-focus">
      {children}
    </AriaTabPanel>
  );
}