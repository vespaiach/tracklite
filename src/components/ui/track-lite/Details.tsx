import { type MouseEvent, type ReactNode, useId } from "react";
import { Link } from "../../leave-guard";

export const pageColumn =
  "mx-auto grid w-full content-start gap-8 px-4 py-6 font-sans text-ui text-ink md:px-8 md:py-8";

export function DetailsLayout({ children }: { children: ReactNode }) {
  return <main className={`${pageColumn} max-w-[760px]`}>{children}</main>;
}

export function DetailsSection({
  title,
  aside,
  children,
}: {
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className="grid gap-3">
      <div className="flex items-end justify-between gap-4">
        <h2
          id={headingId}
          className="m-0 font-sans text-heading text-ink">
          {title}
        </h2>
        {aside && <span className="text-caption text-ink-tertiary [&_data]:font-mono">{aside}</span>}
      </div>
      {children}
    </section>
  );
}

export type CountRowProps = {
  href: string;
  label: string;
  icon: ReactNode;
  name: string;
  count: number;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export function CountRow({ href, label, icon, name, count, onClick }: CountRowProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      onClick={onClick}
      className="-mx-2.5 grid h-row grid-cols-[16px_minmax(0,1fr)_auto] items-center gap-2.5 border-b border-line-soft px-2.5 text-ui text-ink no-underline hover:bg-hover focus-visible:shadow-[inset_0_0_0_2px_var(--color-accent)] focus-visible:outline-none">
      <span
        aria-hidden="true"
        className="flex">
        {icon}
      </span>
      <span>{name}</span>
      <span className="font-mono text-caption text-ink-tertiary">{count}</span>
    </Link>
  );
}

export function DetailsNote({ children }: { children: ReactNode }) {
  return <p className="m-0 text-caption text-ink-tertiary [&_time]:font-mono">{children}</p>;
}