import { type ReactNode, useId } from "react";
import { Link } from "../../leave-guard";

export const pageColumn =
  "mx-auto grid w-full content-start gap-8 px-4 py-6 font-sans text-ui text-ink md:px-8 md:py-8";

export function DetailsLayout({ children }: { children: ReactNode }) {
  return <main className={`${pageColumn} max-w-[760px]`}>{children}</main>;
}

export function DetailsSection({ title, children }: { title: string; children: ReactNode }) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className="grid gap-4">
      <h2
        id={headingId}
        className="m-0 font-sans text-heading text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function StatTiles({ label, value, children }: { label: string; value: number; children: ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line font-sans sm:grid-cols-4">
      <div className="col-span-2 grid gap-1 bg-raised p-4 sm:col-span-1 sm:row-span-2">
        <span className="text-caption text-ink-tertiary">{label}</span>
        <data
          value={value}
          className="text-[32px] leading-10 font-semibold tracking-[-0.6px] text-ink">
          {value}
        </data>
      </div>
      {children}
      <div className="bg-raised" />
    </div>
  );
}

export type StatTileProps = {
  href: string;
  label: string;
  icon: ReactNode;
  name: string;
  count: number;
};

export function StatTile({ href, label, icon, name, count }: StatTileProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="grid gap-1 bg-raised p-3 no-underline hover:bg-hover focus-visible:shadow-[inset_0_0_0_2px_var(--color-accent)] focus-visible:outline-none">
      <span className="inline-flex items-center gap-1.5 text-caption text-ink-secondary">
        <span
          aria-hidden="true"
          className="flex [&_svg]:size-3.5">
          {icon}
        </span>
        {name}
      </span>
      <span className="text-title text-ink">{count}</span>
    </Link>
  );
}

export function DetailsNote({ children }: { children: ReactNode }) {
  return <p className="m-0 text-caption text-ink-tertiary">{children}</p>;
}