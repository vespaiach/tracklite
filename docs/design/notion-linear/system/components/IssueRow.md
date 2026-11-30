# IssueRow

One issue in the list view, and the group header above each set of rows.

**Consumer provides:** id, title, status, priority, labels, comment count, assignee, updated date; selection and focus state.

- Row: `size-row` tall, `space-md` side padding, `line-soft` separator. Cell order is fixed: checkbox, priority, ID (`text-id`, 52px), status, title (truncates), then labels, comments, assignee, date (right-aligned, 44px).
- States: hover `bg-subtle`; keyboard focus (J/K) an inset 2px `accent` bar; selected `accent-soft`.
- Clicking the status, priority or avatar opens that property's `Menu` in place; clicking elsewhere opens the issue.
- Group header: `size-row`, `bg-subtle`, status icon, name, count in `ink-tertiary`, collapse chevron, ghost `+` to create an issue already in that group.
- Empty groups are hidden unless grouping by status, where they stay so issues can be dropped in.

## Tailwind classes

- **Row:** `group/row flex h-row cursor-pointer items-center gap-2 border-b border-line-soft px-4 text-ui text-ink hover:bg-subtle focus-visible:outline-none focus-visible:shadow-focus`
- **Selected (add):** `bg-accent-soft hover:bg-accent-soft`
- **Keyboard focus (add):** `bg-subtle shadow-[inset_2px_0_0_var(--color-accent)]`
- **Row checkbox (add to Checkbox):** `opacity-0 group-hover/row:opacity-100 group-focus-within/row:opacity-100`
- **Issue ID:** `font-mono text-id whitespace-nowrap text-ink-tertiary w-[52px] shrink-0`
- **Title:** `min-w-0 flex-1 truncate`
- **Date:** `w-11 text-right text-caption whitespace-nowrap text-ink-tertiary`
- **Group header:** `flex h-row items-center gap-2 border-b border-line-soft bg-subtle px-4 text-ui font-medium text-ink`
