# SegmentedControl

Two to four mutually exclusive options shown side by side: List/Board, and Open/Closed/All.

**Consumer provides:** the options and the selected one; each change updates the URL.

- Track `bg-hover`, `radius-sm`, `space-3xs` inset; items `size-control-sm`, `text-caption` at 500.
- Selected item: `bg-raised`, `ink`, `shadow-subtle` plus a `line` hairline.
- More than four options or long labels: use a `Menu`.

## Tailwind classes

- **Track:** `inline-flex gap-0.5 rounded-sm bg-hover p-0.5`
- **Item:** `inline-flex h-control-sm cursor-pointer items-center gap-1 rounded-xs px-2 text-caption font-medium text-ink-secondary focus-visible:outline-none focus-visible:shadow-focus`
- **Selected item (add):** `bg-raised text-ink shadow-subtle ring-1 ring-line`
