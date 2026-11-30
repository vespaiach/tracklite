# StatusIcon

The five fixed issue statuses, drawn as 14px rings and discs. Tracklite has no custom workflows, so this set never grows.

**Consumer provides:** the status key (`backlog`, `todo`, `progress`, `done`, `canceled`). Render with `NotionLinear.status(key)` or `<span data-i="status-progress">`; colour comes from `text-status-<key>`.

- Shape carries the meaning, colour backs it up: dashed ring (Backlog, `status-backlog`), open ring (Todo, `status-todo`), half-filled ring (In progress, `status-progress`), disc with check (Done, `status-done`), disc with cross (Canceled, `status-canceled`).
- The icon has an `aria-label`; next to a visible name, hide it from screen readers.
- Status order everywhere (menus, groups, board columns): Backlog, Todo, In progress, Done, Canceled.

## Tailwind classes

- **Rendered by NotionLinear.status(key):** `size-3.5 text-status-{backlog|todo|progress|done|canceled}`
