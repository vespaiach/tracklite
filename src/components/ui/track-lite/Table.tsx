import { ArrowDown, ArrowUp } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";

export type TableProps = ComponentProps<"table"> & {
  sticky?: boolean;
  columns?: Record<string, string>;
  minWidth?: string;
};

export function Table({ className, sticky, columns, minWidth, children, ...rest }: TableProps) {
  return (
    <table
      className={cx(
        "w-full border-collapse text-left font-sans text-ui text-ink",
        "[&_th]:h-control [&_th]:border-b [&_th]:border-line [&_th]:px-4 [&_th]:text-left [&_th]:text-caption [&_th]:font-medium [&_th]:text-ink-tertiary",
        "[&_tbody_th]:h-row [&_tbody_th]:border-line-soft [&_tbody_th]:text-ui [&_tbody_th]:font-normal [&_tbody_th]:text-ink",
        "[&_td]:h-row [&_td]:border-b [&_td]:border-line-soft [&_td]:px-4 [&_tbody_tr:hover]:bg-subtle",
        sticky && "[&_thead_th]:sticky [&_thead_th]:top-0 [&_thead_th]:z-2 [&_thead_th]:bg-canvas",
        columns && "table-fixed",
        className,
      )}
      style={minWidth ? { minWidth } : undefined}
      {...rest}>
      {columns && (
        <colgroup>
          {Object.entries(columns).map(([name, width]) => (
            <col
              key={name}
              style={{ width }}
            />
          ))}
        </colgroup>
      )}
      {children}
    </table>
  );
}

export type TableSort = "none" | "ascending" | "descending";

export type TableSortHeadProps = {
  sort: TableSort;
  onSort: () => void;
  className?: string;
  children: ReactNode;
};

export function TableSortHead({ sort, onSort, className, children }: TableSortHeadProps) {
  const Arrow = sort === "ascending" ? ArrowUp : ArrowDown;
  return (
    <th
      scope="col"
      aria-sort={sort}
      className={className}>
      <button
        type="button"
        onClick={onSort}
        className={sortClass(sort)}>
        {children}
        {sort !== "none" && (
          <Arrow
            aria-hidden="true"
            className="size-3.5"
          />
        )}
      </button>
    </th>
  );
}

export function sortClass(sort: TableSort) {
  return cx(
    "m-0 inline-flex min-h-6 cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-sans text-caption font-medium",
    "focus-visible:shadow-focus focus-visible:outline-none",
    sort === "none" ? "text-inherit hover:text-ink" : "text-ink",
  );
}