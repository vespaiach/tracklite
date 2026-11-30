# ActivityItem

One line in the issue's history: created, status, priority, assignee and label changes.

**Consumer provides:** actor, verb, before/after values, time.

- `text-caption` in `ink-tertiary`; the actor in `ink-secondary` at 500. Values show their icon or chip inline.
- A 1px `line` rail joins consecutive events; a `Comment` breaks the rail.
- Times are relative under 24 hours ("2h ago"), then "Nov 24"; the exact time is in a `Tooltip`.
- Collapse runs of more than five events into "Show 6 more changes".

## Tailwind classes

- **Event line:** `relative flex min-h-7 items-center gap-2 pl-0.5 text-caption text-ink-tertiary before:absolute before:top-0 before:bottom-0 before:left-[9px] before:w-px before:bg-line before:content-[''] first:before:top-1/2 last:before:bottom-1/2 [&>:first-child]:relative [&>:first-child]:z-10 [&>:first-child]:ring-[3px] [&>:first-child]:ring-canvas [&_b]:font-medium [&_b]:text-ink-secondary`
