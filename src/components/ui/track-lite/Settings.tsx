import { type ComponentProps, type ReactNode, useId } from "react";
import { cx } from "./cx";
import { textButtonClass } from "./Button";
import { pageColumn } from "./Details";
import { FieldError } from "./Field";
import { Link } from "../../leave-guard";

export function SettingsLayout({
  children,
  wide,
  medium,
}: {
  children: ReactNode;
  wide?: boolean;
  medium?: boolean;
}) {
  return (
    <main className={cx(pageColumn, wide ? "max-w-[960px]" : medium ? "max-w-[760px]" : "max-w-[640px]")}>
      {children}
    </main>
  );
}

const sectionTitle = "m-0 flex items-baseline gap-2 font-sans text-heading text-ink";

export function SettingsSection({
  title,
  count,
  status,
  action,
  ruled,
  children,
}: {
  title: string;
  count?: number;
  status?: ReactNode;
  action?: ReactNode;
  ruled?: boolean;
  children: ReactNode;
}) {
  const titleId = useId();
  return (
    <section
      aria-labelledby={titleId}
      className={cx("grid content-start gap-4", ruled && "border-t border-line pt-8")}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <h2
          id={titleId}
          className={sectionTitle}>
          {title}
          {count != null && (
            <span className="font-mono text-caption font-normal text-ink-tertiary">{count}</span>
          )}
        </h2>
        {status}
        {action && <div className="ml-auto">{action}</div>}
      </div>
      {children}
    </section>
  );
}

export function SettingsCard({ danger, children }: { danger?: boolean; children: ReactNode }) {
  return (
    <div className={cx("rounded-lg border bg-raised p-5", danger ? "border-danger/40" : "border-line")}>
      {children}
    </div>
  );
}

export function SettingsAction({
  title,
  danger,
  action,
  children,
}: {
  title: string;
  danger?: boolean;
  action: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-4 font-sans">
      <div className="grid grow basis-64 gap-1">
        <h3 className={cx("m-0 text-ui font-semibold", danger ? "text-danger" : "text-ink")}>{title}</h3>
        <p className="m-0 text-ui text-ink-secondary">{children}</p>
      </div>
      {action}
    </div>
  );
}

export function ListCard({
  label,
  head,
  children,
}: {
  label: string;
  head?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-raised font-sans text-ui text-ink">
      {head && <div className="border-b border-line bg-subtle px-4 py-3 last:border-b-0">{head}</div>}
      {children && (
        <ul
          aria-label={label}
          className="m-0 list-none p-0">
          {children}
        </ul>
      )}
    </div>
  );
}

export function ListCardRow({ children }: { children: ReactNode }) {
  return (
    <li className="flex min-h-11 flex-wrap items-center gap-3 border-b border-line-soft px-4 py-2 last:border-b-0">
      {children}
    </li>
  );
}

export function ListCardEntry({
  icon,
  href,
  name,
  suffix,
  note,
}: {
  icon: ReactNode;
  href: string;
  name: string;
  suffix: string;
  note?: ReactNode;
}) {
  return (
    <>
      <span
        aria-hidden="true"
        className="flex shrink-0 text-ink-tertiary [&_svg]:size-4">
        {icon}
      </span>
      <span className="grid min-w-0 flex-1">
        <Link
          href={href}
          className="truncate font-medium text-ink no-underline hover:underline focus-visible:shadow-focus focus-visible:outline-none">
          {name} <span className="font-normal text-ink-tertiary">· {suffix}</span>
        </Link>
        {note && <span className="text-caption text-ink-tertiary">{note}</span>}
      </span>
    </>
  );
}

export function ListCardCount({ children }: { children: ReactNode }) {
  return (
    <span className="ml-auto text-caption text-ink-tertiary [&_a]:text-ink-secondary [&_a]:no-underline [&_a:hover]:text-link">
      {children}
    </span>
  );
}

export function SettingsGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-8 sm:grid-cols-2">{children}</div>;
}

export function SettingsInline({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start gap-2.5 [&>:first-child]:w-[340px] [&>:first-child]:max-w-full [&>:last-child]:pt-5.5">
      {children}
    </div>
  );
}

export function SettingsEmpty({
  children,
  action,
  onAction,
}: {
  children: ReactNode;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <p className="m-0 border-t border-line py-2.5 font-sans text-ui text-ink-tertiary">
      {children}
      {action && (
        <>
          {" "}
          <button
            type="button"
            onClick={onAction}
            className={textButtonClass}>
            {action}
          </button>
        </>
      )}
    </p>
  );
}

export type SettingsFormProps = Omit<ComponentProps<"form">, "title"> & { title?: string };

export function SettingsForm({ title, children, className, ...rest }: SettingsFormProps) {
  const titleId = useId();
  return (
    <form
      noValidate
      aria-labelledby={title ? titleId : undefined}
      className={cx("flex flex-col gap-4", title && "border-t border-line pt-8", className)}
      {...rest}>
      {title && (
        <h2
          id={titleId}
          className={sectionTitle}>
          {title}
        </h2>
      )}
      {children}
    </form>
  );
}

export function SettingsActions({ children }: { children: ReactNode }) {
  return <div className="flex items-center gap-4">{children}</div>;
}

const factLists = {
  table:
    "border-t border-line [&>div]:grid [&>div]:h-row [&>div]:grid-cols-[120px_1fr] [&>div]:items-center [&>div]:border-b [&>div]:border-line-soft",
  split:
    "border-t border-line [&>div]:grid [&>div]:h-row [&>div]:grid-cols-[minmax(0,1fr)_auto] [&>div]:items-center [&>div]:gap-4 [&>div]:border-b [&>div]:border-line-soft",
  stacked:
    "flex flex-col gap-5 [&_dt]:mb-1.5 [&_dt]:text-ui [&_dt]:font-medium [&_dt]:text-ink-secondary [&_dd]:text-body",
};

export function FactList({
  children,
  note,
  split,
  stacked,
}: {
  children: ReactNode;
  note?: ReactNode;
  split?: boolean;
  stacked?: boolean;
}) {
  return (
    <div>
      <dl className={cx("m-0 font-sans", factLists[stacked ? "stacked" : split ? "split" : "table"])}>
        {children}
      </dl>
      {note && <p className="m-0 mt-1.5 text-caption text-ink-tertiary">{note}</p>}
    </div>
  );
}

export function Fact({ label, mono, children }: { label: string; mono?: boolean; children: ReactNode }) {
  return (
    <div>
      <dt className="text-caption text-ink-tertiary">{label}</dt>
      <dd className={cx("m-0 text-ink", mono ? "font-mono text-id" : "text-ui")}>{children}</dd>
    </div>
  );
}

export function FormStatus({ children }: { children: ReactNode }) {
  return (
    <p
      role="status"
      className="m-0 font-sans text-caption text-ink-tertiary">
      {children}
    </p>
  );
}

export function WarningNote({ children }: { children: ReactNode }) {
  return (
    <p
      role="status"
      className="m-0 font-sans text-caption text-danger">
      {children}
    </p>
  );
}

export function FormError({ children }: { children: ReactNode }) {
  return (
    <div
      role="alert"
      className="-mt-1">
      <FieldError>{children}</FieldError>
    </div>
  );
}