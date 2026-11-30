# AppShell

The frame every signed-in screen sits in: `Sidebar` on the left, the current view on the right with its `ViewHeader`, optional `FilterBar`, then the list, board or issue detail.

**Consumer provides:** the routed view as children.

- Grid: `size-sidebar` + `minmax(0, 1fr)`; the main column scrolls, the sidebar doesn't.
- The whole app uses `bg` for content and `bg-sidebar` for chrome. Never add a third ground.
- Every view state (layout, grouping, filters, open issue) lives in the URL so a pasted link reproduces the screen.
- Under 900px: the sidebar becomes a drawer opened from a menu button in the `ViewHeader`; the board scrolls horizontally.

## Tailwind classes

- **Shell grid:** `grid h-dvh grid-cols-[theme(spacing.sidebar)_minmax(0,1fr)] bg-canvas`
- **Main column:** `flex min-w-0 flex-col overflow-y-auto`
