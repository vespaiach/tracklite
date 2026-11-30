# FilterBar

The row of active filters under the `ViewHeader`. Every chip is part of the URL, so a copied link opens the same filtered list or board.

**Consumer provides:** the filter list (`field`, `operator`, `values`), and handlers to change or remove each part.

- Chip anatomy: field (icon + name, `ink-secondary`) | operator (`ink-tertiary`) | value (`ink` at 500) | remove. Each part is its own button and opens a `Menu`.
- Fields: Status, Priority, Assignee, Creator, Label, Created, Updated, Text. Operators: is, is not, is any of, before, after.
- URL form: `?status=todo,progress&assignee=me&label!=docs`. Parse on load; write with `replaceState` on change.
- Hidden when no filters exist. "Save as view" adds the current URL to the sidebar's saved filters.

## Tailwind classes

- **Bar:** `flex flex-wrap items-center gap-1.5 border-b border-line bg-canvas px-4 py-2`
- **Chip:** `inline-flex h-control-sm items-stretch overflow-hidden rounded-sm border border-line bg-raised text-caption leading-none`
- **Chip part:** `inline-flex cursor-pointer items-center gap-1 whitespace-nowrap px-1.5 hover:bg-hover hover:text-ink [&+&]:border-l [&+&]:border-line [&_svg]:size-3.5 [&_svg]:text-ink-tertiary focus-visible:outline-none focus-visible:shadow-focus`
- **Field part (add):** `text-ink-secondary`
- **Operator part (add):** `text-ink-tertiary`
- **Value part (add):** `font-medium text-ink`
