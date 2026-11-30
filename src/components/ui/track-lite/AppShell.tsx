"use client";

import { ChevronRight, Menu as MenuIcon, X } from "lucide-react";
import {
  createContext,
  Fragment,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
  type Ref,
  use,
  useState,
} from "react";
import { Dialog as AriaDialog, Modal, ModalOverlay } from "react-aria-components";
import { cx } from "./cx";
import { Link } from "../../leave-guard";

type Drawer = { open: boolean; show: () => void };

const DrawerContext = createContext<Drawer | null>(null);

const CloseDrawerContext = createContext<(() => void) | null>(null);

function closesDrawer(target: EventTarget) {
  return target instanceof Element && target.closest('a, [aria-haspopup="dialog"]') !== null;
}

export function AppShell({ rail, children }: { rail: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <DrawerContext value={{ open, show: () => setOpen(true) }}>
      <div className="grid h-dvh bg-canvas font-sans text-ui text-ink md:grid-cols-[var(--spacing-sidebar)_minmax(0,1fr)]">
        <div className="hidden min-h-0 md:flex">{rail}</div>
        <div className="flex min-h-0 min-w-0 flex-col overflow-y-auto">{children}</div>
      </div>
      <ModalOverlay
        isOpen={open}
        onOpenChange={setOpen}
        isDismissable
        className="fixed inset-0 z-40 bg-scrim">
        <Modal className="fixed inset-y-0 left-0 flex shadow-modal outline-none">
          <AriaDialog
            aria-label="Menu"
            className="flex outline-none"
            onClick={(event) => closesDrawer(event.target) && close()}>
            <CloseDrawerContext value={close}>{rail}</CloseDrawerContext>
          </AriaDialog>
        </Modal>
      </ModalOverlay>
    </DrawerContext>
  );
}

export function Lbl({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx("min-w-0 truncate", className)}>{children}</span>;
}

export function Rail({ head, foot, children }: { head?: ReactNode; foot?: ReactNode; children: ReactNode }) {
  const close = use(CloseDrawerContext);

  return (
    <aside
      aria-label="Sidebar"
      className="flex w-sidebar min-w-0 flex-col border-r border-line bg-sidebar p-2 font-sans text-ui">
      <div className="mb-2 flex h-control shrink-0 items-center gap-2 px-2">
        {head}
        {close && (
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="m-0 ml-auto grid size-6 cursor-pointer place-items-center rounded-sm border-0 bg-transparent p-0 text-ink-tertiary hover:bg-hover focus-visible:shadow-focus focus-visible:outline-none">
            <X
              aria-hidden="true"
              className="size-4"
            />
          </button>
        )}
      </div>
      <div className="-mx-1 flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-1 py-0.5">{children}</div>
      {foot && <div className="shrink-0 pt-2">{foot}</div>}
    </aside>
  );
}

export function RailNote({ children }: { children: ReactNode }) {
  return <p className="m-0 px-2 py-1 font-sans text-caption text-ink-tertiary">{children}</p>;
}

export function RailLabel({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex min-h-8 shrink-0 items-end justify-between pt-3 pr-1 pb-1 pl-2 font-sans text-caption font-medium text-ink-tertiary">
      {children}
      {action}
    </div>
  );
}

export type RailItemProps = Omit<HTMLAttributes<HTMLElement>, "title" | "onClick" | "className"> & {
  icon: ReactNode;
  label: string;
  suffix?: string;
  current?: boolean;
  href?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  title?: string;
  ref?: Ref<HTMLElement>;
};

const railItemClass = cx(
  "m-0 flex h-control w-full min-w-0 shrink-0 cursor-pointer items-center gap-2 rounded-sm border-0 bg-transparent px-2",
  "text-left font-sans text-ui whitespace-nowrap text-ink-secondary no-underline",
  "transition-colors duration-150 ease-out hover:bg-hover hover:text-ink focus-visible:shadow-focus focus-visible:outline-none",
  "aria-[current=page]:bg-hover aria-[current=page]:font-medium aria-[current=page]:text-ink",
);

export function RailItem({
  icon,
  label,
  suffix,
  current,
  href,
  onClick,
  title,
  ref,
  ...rest
}: RailItemProps) {
  const content = (
    <>
      <span
        aria-hidden="true"
        className="flex shrink-0 text-ink-tertiary [&_svg]:size-4">
        {icon}
      </span>
      <span className="min-w-0 truncate">{label}</span>
      {suffix && (
        <span className="shrink-0 font-mono text-id font-normal whitespace-pre text-ink-tertiary">
          {suffix}
        </span>
      )}
    </>
  );
  const shared = {
    ...rest,
    title: title === undefined ? label + (suffix ?? "") : title || undefined,
    "aria-current": current ? ("page" as const) : undefined,
    onClick,
    className: railItemClass,
  };
  return href ? (
    <Link
      ref={ref as Ref<HTMLAnchorElement>}
      href={href}
      {...shared}>
      {content}
    </Link>
  ) : (
    <button
      ref={ref as Ref<HTMLButtonElement>}
      type="button"
      {...shared}>
      {content}
    </button>
  );
}

export function AppBar({ children, end }: { children: ReactNode; end?: ReactNode }) {
  const drawer = use(DrawerContext);

  return (
    <header className="flex h-header shrink-0 items-center gap-2 border-b border-line bg-canvas px-2 font-sans text-ui text-ink md:px-4">
      {drawer && (
        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={drawer.open}
          onClick={drawer.show}
          className="m-0 grid size-8 shrink-0 cursor-pointer place-items-center rounded-sm border-0 bg-transparent p-0 text-ink-secondary hover:bg-hover focus-visible:shadow-focus focus-visible:outline-none md:hidden">
          <MenuIcon
            aria-hidden="true"
            className="size-5"
          />
        </button>
      )}
      {children}
      {end && <div className="ml-auto flex shrink-0 items-center gap-1">{end}</div>}
    </header>
  );
}

export function AppBarTitle({ children }: { children: ReactNode }) {
  return <h1 className="m-0 min-w-0 truncate px-1 font-sans text-ui font-semibold text-ink">{children}</h1>;
}

export function AppBarCount({ count, label }: { count: number; label: string }) {
  return (
    <span className="font-sans text-ui text-ink-tertiary">
      <span aria-hidden="true">{count}</span>
      <span className="sr-only">{label}</span>
    </span>
  );
}

export type Crumb = {
  label: string;
  href?: string;
  title?: string;
  mono?: boolean;
};

const crumbLinkClass =
  "flex min-w-0 items-center rounded-sm px-1 text-ink-secondary no-underline hover:bg-hover hover:text-ink focus-visible:shadow-focus focus-visible:outline-none";

export function Crumbs({ items, lead }: { items: Crumb[]; lead?: ReactNode }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex min-w-0 items-center gap-1.5 font-sans text-ui">
      {lead}
      {items.map((crumb, index) => (
        <Fragment key={crumb.label}>
          {index > 0 && (
            <ChevronRight
              aria-hidden="true"
              className="size-3.5 shrink-0 text-ink-faint"
            />
          )}
          <CrumbItem
            crumb={crumb}
            last={index === items.length - 1}
          />
        </Fragment>
      ))}
    </nav>
  );
}

function CrumbItem({ crumb, last }: { crumb: Crumb; last: boolean }) {
  if (!last)
    return (
      <Link
        href={crumb.href ?? "#"}
        className={crumbLinkClass}>
        <span className="truncate">{crumb.label}</span>
      </Link>
    );

  if (crumb.mono)
    return (
      <span
        aria-current="page"
        title={crumb.title}
        className="px-1 font-mono text-id whitespace-nowrap text-ink">
        {crumb.label}
      </span>
    );

  return (
    <h1 className="m-0 min-w-0 truncate px-1 font-sans text-ui font-semibold text-ink">{crumb.label}</h1>
  );
}