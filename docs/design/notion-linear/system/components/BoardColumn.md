# BoardColumn

A status column on the board, holding `IssueCard`s. The board is the list view grouped by status, laid out sideways, with the same filters.

**Consumer provides:** status, its issues in order, and drop handling.

- Width `size-board-column`, gap `space-sm`, on `bg-sidebar` so white cards stand off it.
- Header: status icon, name, count, ghost `+` (creates an issue with that status).
- Drop target: `accent-soft` fill with a 1px `accent` ring while a card hovers it.
- Columns are the five statuses in fixed order; Canceled is hidden by default (Display → Show canceled).
- Done shows the 20 most recent, then "Show all".

## Tailwind classes

- **Board:** `flex items-start gap-3 overflow-x-auto bg-sidebar px-4 py-3`
- **Column:** `flex w-column shrink-0 flex-col gap-1.5`
- **Drop target (add):** `rounded-md bg-accent-soft ring-1 ring-accent`
- **Column header:** `flex h-8 items-center gap-2 px-1 text-ui font-medium text-ink`
