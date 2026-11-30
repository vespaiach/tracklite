# Menu

Dropdowns, context menus and property pickers (status, priority, assignee, label). One component, three uses.

**Consumer provides:** items (icon, text, optional shortcut or count), the current value(s), and whether it filters.

- `bg-raised`, `line` border, `radius-md`, `shadow-modal`, `space-2xs` padding; items `size-control`, `radius-xs`.
- Pickers open with a borderless search field on top; typing filters, number keys pick by position (the trailing digits).
- Highlighted item: `bg-hover`. The selected value shows a `check` in `accent-text`. Multi-select pickers (labels) keep the menu open.
- Destructive items go last after a separator, in `danger`, and open a confirm `Dialog`.
- Right-click on an `IssueRow` or `IssueCard` opens the same menu as the row's More button.

## Tailwind classes

- **Menu:** `w-60 rounded-md border border-line bg-raised p-1 shadow-modal`
- **Search input:** `-mx-1 -mt-1 mb-1 block h-9 w-[calc(100%+8px)] border-0 border-b border-line bg-transparent px-3 text-ui text-ink outline-none placeholder:text-ink-faint`
- **Section label:** `px-2 pt-1.5 pb-0.5 text-caption text-ink-tertiary`
- **Item:** `flex h-control cursor-pointer items-center gap-2 rounded-xs px-2 text-ui text-ink-body [&>svg]:text-ink-tertiary`
- **Highlighted item (add):** `bg-hover text-ink`
- **Selected check:** `text-accent-text`
- **Separator:** `-mx-1 my-1 h-px bg-line`
- **Destructive item (add):** `text-danger`
