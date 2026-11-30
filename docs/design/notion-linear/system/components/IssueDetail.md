# IssueDetail

The full issue: editable title and description on the left, properties panel on the right, then `ActivityItem`s, `Comment`s and the `CommentComposer` below the description.

**Consumer provides:** the issue, its activity and comments, the current user, and save handlers.

- Title is `text-title-lg` in `ink`, edited inline (no input chrome until focused). Description uses the prose recipe below (`text-body`, `text-link` for links, `font-mono` for code).
- Properties panel: `size-detail-panel` wide, `line` left border. Keys `text-caption` in `ink-tertiary`; each value is a ghost button that opens its `Menu`.
- Subscribers are the people who get emails about this issue; the creator, assignee and anyone mentioned are added automatically.
- Opens as a full page at `/issue/TL-142`; Esc returns to the list with its filters intact.
- Under 900px the panel moves above the description as a wrapped row of property buttons.

## Tailwind classes

- **Layout:** `grid grid-cols-[minmax(0,1fr)_theme(spacing.panel)] bg-canvas`
- **Main column:** `grid max-w-[760px] content-start gap-4 px-8 pt-8 pb-6`
- **Title:** `text-title-lg text-ink`
- **Description:** `text-body text-ink-body [&_p]:mb-2 [&_a]:text-link [&_a]:underline [&_a]:underline-offset-2 [&_code]:rounded-xs [&_code]:bg-hover [&_code]:px-1 [&_code]:py-px [&_code]:font-mono [&_code]:text-[12.5px] [&_code]:text-ink`
- **Properties panel:** `grid content-start gap-0.5 border-l border-line bg-canvas p-4`
- **Property row:** `grid min-h-8 grid-cols-[84px_minmax(0,1fr)] items-center`
- **Property value button (add to ghost sm Button):** `-ml-1.5 px-1.5 font-normal text-ink`
