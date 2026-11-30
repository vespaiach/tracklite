# Sidebar

Left navigation for the whole app: workspace switcher, New issue and Search, personal views (Inbox, My issues), the team's views (All issues, Board) and saved filters.

**Consumer provides:** workspace name and initial, the current route (one item gets `is-active`), unread count for Inbox, total for All issues, the list of saved filters (name + a status or priority colour).

- Width is `size-sidebar` on `bg-sidebar`, a `line` border on the right. Below 900px it collapses to an overlay drawer.
- Nav items are `size-control` tall, `radius-sm`, `ink-secondary`; active is `bg-hover` + `ink` at 500. One active item at a time.
- Section labels are sentence case `text-caption` at 500 in `ink-tertiary`. No uppercase eyebrows.
- Saved filters are URLs: clicking one restores the exact filter set in the address bar. The dot uses the colour of the filter's dominant status or priority token.
- Counts: the accent count (`bg-accent text-on-accent`) only for unread Inbox; every other count is the neutral `bg-hover text-ink-secondary` pill.
- Don't add Projects, Cycles, Roadmaps or Teams sections: Tracklite has one team per install.

## Tailwind classes

- **Sidebar:** `flex w-sidebar min-w-0 flex-col gap-0.5 border-r border-line bg-sidebar p-2`
- **Nav item:** `flex h-control cursor-pointer items-center gap-2 rounded-sm px-2 text-ui text-ink-secondary hover:bg-hover hover:text-ink [&_svg]:text-ink-tertiary focus-visible:outline-none focus-visible:shadow-focus`
- **Nav item, active (add):** `bg-hover font-medium text-ink`
- **Section label:** `px-2 pt-3 pb-1 text-caption font-medium text-ink-tertiary`
- **Workspace mark:** `grid size-5 place-items-center rounded-xs bg-accent text-[11px] font-semibold text-on-accent`
- **Unread count:** `inline-grid h-4 min-w-[18px] place-items-center rounded-full bg-accent px-1.5 text-[11px] leading-none font-medium text-on-accent`
- **Count:** `inline-grid h-4 min-w-[18px] place-items-center rounded-full bg-hover px-1.5 text-[11px] leading-none font-medium text-ink-secondary`
