import { ArrowDown, ArrowUp, ChevronDown } from "lucide-react";
import { type MouseEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { cx } from "./cx";
import { Skeleton } from "./Skeleton";
import { sortClass, type TableSort } from "./Table";

export type CollapsibleListGroupProps = {
  id: string;
  label: string;
  count: number;
  icon?: ReactNode;
  defaultExpanded?: boolean;
  skipTo?: { id: string; label: string };
  children: ReactNode;
};

export function CollapsibleListGroup({
  id,
  label,
  count,
  icon,
  defaultExpanded = true,
  skipTo,
  children,
}: CollapsibleListGroupProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  return (
    <>
      <h2 className="sticky top-0 z-1 m-0 h-row border-b border-line-soft bg-subtle font-sans text-ui font-medium text-ink">
        <button
          type="button"
          id={id}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="m-0 flex size-full cursor-pointer items-center gap-2 border-0 bg-transparent px-4 text-left font-sans text-ui font-medium text-ink outline-none hover:bg-hover focus-visible:shadow-[inset_0_0_0_2px_var(--color-accent)]">
          <ChevronDown
            aria-hidden="true"
            className={cx("size-3.5 shrink-0 text-ink-tertiary", !expanded && "-rotate-90")}
          />
          {icon}
          {label} <span className="font-normal text-ink-tertiary">{count}</span>
        </button>
      </h2>
      {expanded && skipTo && <SkipLink target={skipTo} />}
      {expanded && children}
    </>
  );
}

function SkipLink({ target }: { target: { id: string; label: string } }) {
  const focusTarget = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById(target.id)?.focus();
  };

  return (
    <a
      href={`#${target.id}`}
      onClick={focusTarget}
      className="sr-only focus:not-sr-only focus:block focus:border-b focus:border-line focus:px-4 focus:py-2 focus:text-caption focus:outline-none focus:shadow-[inset_0_0_0_2px_var(--color-accent)]">
      Skip to {target.label}
    </a>
  );
}

const rowGrid = "grid items-center gap-4 px-4 [&>:last-child]:justify-self-end";

export type ListRowHeadProps = { columns: string; label?: string; children: ReactNode };

export function ListRowHead({ columns, label, children }: ListRowHeadProps) {
  const style = { gridTemplateColumns: columns };
  const className = cx(
    rowGrid,
    "m-0 h-control min-w-0 shrink-0 border-0 border-b border-line font-sans text-caption font-medium text-ink-tertiary",
  );
  if (label) {
    return (
      <fieldset
        aria-label={label}
        className={className}
        style={style}>
        {children}
      </fieldset>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={className}
      style={style}>
      {children}
    </div>
  );
}

export type ListSortButtonProps = { sort: TableSort; onSort: () => void; children: ReactNode };

export function ListSortButton({ sort, onSort, children }: ListSortButtonProps) {
  const Arrow = sort === "ascending" ? ArrowUp : ArrowDown;
  return (
    <button
      type="button"
      onClick={onSort}
      className={sortClass(sort)}>
      {children}
      {sort !== "none" && (
        <>
          <span className="sr-only">, sorted {sort}</span>
          <Arrow
            aria-hidden="true"
            className="size-3.5"
          />
        </>
      )}
    </button>
  );
}

const rowLook = cx(
  "h-row w-full border-0 border-b border-line-soft bg-transparent font-sans text-ui text-ink no-underline",
  "cursor-pointer hover:bg-subtle focus-visible:outline-none focus-visible:shadow-[inset_2px_0_0_var(--color-accent)]",
);

export type ListRowLinkProps = {
  columns: string;
  href: string;
  label?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  children: ReactNode;
};

export function ListRowLink({ columns, href, label, onClick, children }: ListRowLinkProps) {
  return (
    <a
      href={href}
      aria-label={label}
      onClick={onClick}
      className={cx(rowGrid, rowLook, "hover:text-ink")}
      style={{ gridTemplateColumns: columns }}>
      {children}
    </a>
  );
}

export type IssueRowLinkProps = {
  href: string;
  label: string;
  priority: ReactNode;
  id: string;
  status: ReactNode;
  title: string;
  project?: string;
  labels?: ReactNode;
  assignees: ReactNode;
  updated: ReactNode;
};

export function IssueRowLink({
  href,
  label,
  priority,
  id,
  status,
  title,
  project,
  labels,
  assignees,
  updated,
}: IssueRowLinkProps) {
  return (
    <a
      href={href}
      aria-label={label}
      className={cx(rowLook, "flex items-center gap-2 px-4 hover:text-ink")}>
      <span
        aria-hidden="true"
        className="flex shrink-0">
        {priority}
      </span>
      <span className="min-w-13 shrink-0 font-mono text-id whitespace-nowrap text-ink-tertiary">{id}</span>
      <span
        aria-hidden="true"
        className="flex shrink-0">
        {status}
      </span>
      <span
        title={title}
        className="min-w-0 flex-1 truncate">
        {title}
      </span>
      {project && (
        <span
          title={project}
          className="hidden w-36 shrink-0 truncate text-caption text-ink-secondary sm:block">
          {project}
        </span>
      )}
      {labels && <span className="hidden shrink-0 items-center gap-1 sm:flex">{labels}</span>}
      <span className="flex shrink-0">{assignees}</span>
      <span className="shrink-0 text-right">{updated}</span>
    </a>
  );
}

export function ListRowSkeleton() {
  return (
    <div className="flex h-row items-center gap-2 border-b border-line-soft px-4">
      <Skeleton className="w-4" />
      <Skeleton className="w-12" />
      <Skeleton className="w-full max-w-80" />
      <Skeleton
        round
        className="ml-auto"
      />
    </div>
  );
}

export type ListRowProps = {
  selected?: boolean;
  checked?: boolean;
  priority: ReactNode;
  id: string;
  status: ReactNode;
  title: string;
  end?: ReactNode;
  onClick?: () => void;
};

export function ListRow({ selected, checked, priority, id, status, title, end, onClick }: ListRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cx(
        rowLook,
        "m-0 flex items-center gap-2 px-4 text-left",
        selected && "bg-accent-soft hover:bg-accent-soft",
      )}>
      <span
        className={cx(
          "size-3.5 shrink-0 rounded-xs border",
          selected || checked ? "border-accent bg-accent" : "border-control-border",
        )}
      />
      {priority}
      <span className="w-[52px] shrink-0 font-mono text-id whitespace-nowrap text-ink-tertiary">{id}</span>
      {status}
      <span className="min-w-0 flex-1 truncate">{title}</span>
      <span className="flex items-center gap-2">{end}</span>
    </button>
  );
}

export function ListNote({ children }: { children: ReactNode }) {
  return <p className="m-0 p-4 font-sans text-caption text-ink-tertiary">{children}</p>;
}

export function Board({ children }: { children: ReactNode }) {
  return <div className="tl-board">{children}</div>;
}

export type BoardColumnProps = {
  label: string;
  count?: number;
  icon?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
};

function useScrolledDown() {
  const [scrolled, setScrolled] = useState(false);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const onScroll = (event: Event) => setScrolled((event.target as HTMLElement).scrollTop > 0);
    element.addEventListener("scroll", onScroll, true);
    return () => element.removeEventListener("scroll", onScroll, true);
  }, []);

  return [container, scrolled] as const;
}

export function BoardColumn({ label, count, icon, action, children }: BoardColumnProps) {
  const [body, scrolled] = useScrolledDown();
  return (
    <section
      aria-label={label}
      data-scrolled={scrolled || undefined}
      className="tl-board-col">
      <div className="tl-board-col__head">
        {icon}
        <h2
          title={label}
          className="tl-board-col__label">
          {label}
        </h2>
        {count != null && <span className="tl-board-col__count">{count}</span>}
        {action}
      </div>
      <div
        ref={body}
        className="tl-board-col__body">
        {children}
      </div>
    </section>
  );
}

export type BoardEmptyProps = { children: ReactNode; action?: string; onAction?: () => void };

export function BoardEmpty({ children, action, onAction }: BoardEmptyProps) {
  return (
    <p className="tl-board-empty">
      {children}
      {action && (
        <>
          {" "}
          <button
            type="button"
            onClick={onAction}
            className="tl-board-empty__action">
            {action}
          </button>
        </>
      )}
    </p>
  );
}

export type BoardCardProps = {
  id: string;
  title: string;
  label?: string;
  href: string;
  onOpen?: (event: MouseEvent<HTMLAnchorElement>) => void;
  handle?: ReactNode;
  priority?: ReactNode;
  assignee?: ReactNode;
  menu?: ReactNode;
  foot?: ReactNode;
  closed?: boolean;
  dragging?: boolean;
};

export function BoardCard({
  id,
  title,
  label,
  href,
  onOpen,
  handle,
  priority,
  assignee,
  menu,
  foot,
  closed,
  dragging,
}: BoardCardProps) {
  const titleId = useId();
  return (
    <article
      aria-label={label}
      aria-labelledby={label ? undefined : titleId}
      className={cx(
        "tl-board-card",
        menu && "tl-board-card--menu",
        assignee && "tl-board-card--assignee",
        closed && "tl-board-card--closed",
        dragging && "tl-board-card--dragging",
      )}>
      <span className="tl-board-card__top">
        {priority && <span className="tl-board-card__prio">{priority}</span>}
        {id}
        {assignee && <span className="tl-board-card__assignee">{assignee}</span>}
      </span>
      {handle && <span className="tl-board-card__act tl-board-card__handle">{handle}</span>}
      <a
        id={titleId}
        href={href}
        onClick={onOpen}
        className="tl-board-card__title">
        {title}
      </a>
      {foot && <span className="tl-board-card__foot">{foot}</span>}
      {menu && <span className="tl-board-card__act tl-board-card__menu">{menu}</span>}
    </article>
  );
}

export function BoardDrop() {
  return <div className="tl-board-drop" />;
}

export type ProjectCardProps = { icon?: ReactNode; title: string; note?: string; foot?: ReactNode };

export function ProjectCard({ icon, title, note, foot }: ProjectCardProps) {
  return (
    <div className="tl-project-card">
      <div className="tl-project-card__head">
        {icon}
        <span className="tl-project-card__title">{title}</span>
      </div>
      {note && <p className="tl-project-card__note">{note}</p>}
      {foot && <div className="tl-project-card__foot">{foot}</div>}
    </div>
  );
}

export type DrawerProps = {
  head: ReactNode;
  children: ReactNode;
  floating?: boolean;
  onClose?: () => void;
  closeIcon?: ReactNode;
};

export function Drawer({ head, children, floating, onClose, closeIcon }: DrawerProps) {
  return (
    <aside className={cx("tl-drawer", floating && "tl-drawer--floating")}>
      <div className="tl-drawer__head">
        {head}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="tl-drawer__close">
            {closeIcon ?? "×"}
          </button>
        )}
      </div>
      <div className="tl-drawer__body">{children}</div>
    </aside>
  );
}