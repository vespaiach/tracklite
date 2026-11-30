# Checkbox

Multi-select for issue rows and bulk actions; also plain form checkboxes.

**Consumer provides:** checked / indeterminate state and a label (visible or `aria-label`).

- 14px, `radius-xs`, `control-border` outline; checked and indeterminate fill with `accent` and an `on-accent` mark.
- In `IssueRow` the box is hidden until the row is hovered or focused (`group/row` + `group-hover/row:opacity-100`), and always shown while selected.
- The list group header uses the indeterminate state when some of its rows are selected.

## Tailwind classes

- **Checkbox:** `grid size-3.5 shrink-0 cursor-pointer appearance-none place-content-center rounded-xs border border-control-border bg-raised focus-visible:outline-none focus-visible:shadow-focus checked:border-accent checked:bg-accent indeterminate:border-accent indeterminate:bg-accent after:h-[5px] after:w-2 after:-translate-y-px after:-rotate-45 after:border-b-[1.5px] after:border-l-[1.5px] after:border-on-accent after:opacity-0 after:content-[''] checked:after:opacity-100 indeterminate:after:h-0 indeterminate:after:translate-y-0 indeterminate:after:rotate-0 indeterminate:after:border-l-0 indeterminate:after:opacity-100`
- **Hidden until row hover (add, in IssueRow):** `opacity-0 group-hover/row:opacity-100 group-focus-within/row:opacity-100`
