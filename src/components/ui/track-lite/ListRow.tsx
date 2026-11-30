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
  return (
    <div className="flex min-h-0 flex-1 items-start gap-3 overflow-x-auto bg-sidebar px-4 py-3">{children}</div>
  );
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
      className="group/column flex max-h-full min-h-0 w-column shrink-0 flex-col gap-1.5">
      <div className="flex h-8 shrink-0 items-center gap-2 border-b border-transparent px-1 group-data-scrolled/column:border-line">
        {icon}
        <h2
          title={label}
          className="m-0 flex min-w-0 items-center gap-2 font-sans text-ui font-medium tracking-normal text-ink">
          <span className="truncate">{label}</span>
          {count != null && (
            <>
              {" "}
              <span className="font-normal text-ink-tertiary">{count}</span>
            </>
          )}
        </h2>
        {action && <span className="ml-auto flex">{action}</span>}
      </div>
      <div
        ref={body}
        className="flex min-h-0 flex-1 flex-col">
        {children}
      </div>
    </section>
  );
}

export type BoardEmptyProps = { children: ReactNode; action?: string; onAction?: () => void };

export function BoardEmpty({ children, action, onAction }: BoardEmptyProps) {
  return (
    <p className="m-0 grid min-h-20 place-content-center rounded-md border border-dashed border-line-strong px-3 py-2 text-center font-sans text-caption text-ink-tertiary">
      <span>
        {children}
        {action && (
          <>
            {" "}
            <button
              type="button"
              onClick={onAction}
              className="cursor-pointer border-0 bg-transparent p-0 font-sans text-caption font-medium text-link hover:underline focus-visible:rounded-xs focus-visible:shadow-focus focus-visible:outline-none">
              {action}
            </button>
          </>
        )}
      </span>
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
  status?: ReactNode;
  priority?: ReactNode;
  assignee?: ReactNode;
  menu?: ReactNode;
  foot?: ReactNode;
  closed?: boolean;
  dragging?: boolean;
};

const cardAction = cx(
  "relative z-1 -my-0.5 flex opacity-0 group-hover/card:opacity-100 group-focus-within/card:opacity-100",
  "group-data-dragging/card:opacity-100 has-[[aria-expanded=true]]:opacity-100 [@media(hover:none)]:opacity-100",
);

export function BoardCard({
  id,
  title,
  label,
  href,
  onOpen,
  handle,
  status,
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
      data-closed={closed || undefined}
      data-dragging={dragging || undefined}
      className={cx(
        "group/card relative grid grid-cols-[1fr_auto_auto_auto] gap-y-1.5 rounded-md border border-line bg-raised px-3 py-2.5",
        "font-sans text-ui text-ink shadow-subtle hover:border-line-strong has-[a:focus-visible]:shadow-focus",
        dragging && "border-accent shadow-card hover:border-accent",
      )}>
      <span className="col-start-1 row-start-1 font-mono text-id text-ink-tertiary">{id}</span>
      {handle && <span className={cx(cardAction, "col-start-2 row-start-1")}>{handle}</span>}
      {assignee && <span className="col-start-4 row-start-1 ml-1 flex items-center">{assignee}</span>}
      <span className="col-span-full row-start-2 flex gap-1.5">
        {status && (
          <span
            aria-hidden="true"
            className="mt-0.5 flex shrink-0">
            {status}
          </span>
        )}
        <a
          id={titleId}
          href={href}
          onClick={onOpen}
          className="line-clamp-2 font-medium text-ink no-underline outline-none after:absolute after:inset-0 hover:text-ink group-data-closed/card:text-ink-secondary">
          {title}
        </a>
      </span>
      {(priority || foot) && (
        <span className="col-span-full row-start-3 flex flex-wrap items-center gap-1">
          {priority}
          {foot}
        </span>
      )}
      {menu && <span className={cx(cardAction, "col-start-3 row-start-1")}>{menu}</span>}
    </article>
  );
}

export function BoardCardSkeleton() {
  return (
    <div className="grid gap-2.5 rounded-md border border-line bg-raised p-3">
      <div className="flex justify-between">
        <Skeleton className="w-12" />
        <Skeleton round />
      </div>
      <Skeleton className="w-full" />
      <Skeleton className="w-2/3" />
      <div className="flex gap-1">
        <Skeleton className="w-10" />
        <Skeleton className="w-14" />
      </div>
    </div>
  );
}

export type BoardNoticeProps = { icon?: ReactNode; action?: ReactNode; children: ReactNode };

export function BoardNotice({ icon, action, children }: BoardNoticeProps) {
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line bg-subtle px-4 py-2 font-sans text-ui text-ink-secondary [&>svg]:size-4 [&>svg]:text-ink-tertiary">
      {icon}
      <p className="m-0">{children}</p>
      {action && (
        <span className="ml-auto [&_a]:font-medium [&_a]:text-link [&_a]:no-underline [&_a:hover]:underline">
          {action}
        </span>
      )}
    </div>
  );
}

export function BoardDrop() {
  return <div className="h-12 rounded-md border border-dashed border-accent bg-accent-soft" />;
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