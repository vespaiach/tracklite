# ViewHeader

The 44px bar at the top of every view: breadcrumb, issue count, List/Board switch, Filter and Display.

**Consumer provides:** breadcrumb segments, count of issues matching the current filters, current layout, and handlers.

- Height `size-header`, `line` bottom border, side padding `space-md`.
- The List/Board switch is a `SegmentedControl` and writes `?layout=list|board` to the URL, so filters survive the switch.
- Filter opens the property `Menu`; once a filter exists the `FilterBar` appears directly under this header.
- Display holds grouping (status, priority, assignee, none), ordering and visible properties. It is the only place those settings live.
- Keep it to these controls. No view tabs, no favourites star, no share button.

## Tailwind classes

- **View header:** `flex h-header items-center gap-2 border-b border-line bg-canvas px-4`
