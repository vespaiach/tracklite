# IssueCard

One issue on the board.

**Consumer provides:** the same data as `IssueRow`; drag handlers.

- `bg-raised`, `line` border, `radius-md`, `shadow-subtle`, padding 10px × `space-sm`.
- Top: ID and assignee. Middle: status icon + title, two lines max, `text-ui-medium`. Foot: priority, up to three labels, comment count.
- Hover `line-strong` border; selected `accent` border on `accent-soft`; dragging lifts to `shadow-card` and tilts 1.5°.
- The status icon stays on the card so a screenshot of one column still says where the issue is.

## Tailwind classes

- **Card:** `grid cursor-grab gap-1.5 rounded-md border border-line bg-raised px-3 py-2.5 text-ui text-ink shadow-subtle hover:border-line-strong focus-visible:outline-none focus-visible:shadow-focus`
- **Dragging (add):** `rotate-[1.5deg] cursor-grabbing shadow-card`
- **Selected (add):** `border-accent bg-accent-soft`
- **Title:** `line-clamp-2 font-medium`
