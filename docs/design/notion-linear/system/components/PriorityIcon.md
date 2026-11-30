# PriorityIcon

Five priorities drawn as a 16px glyph: a filled square for Urgent, three signal bars for High/Medium/Low, three dashes for none.

**Consumer provides:** `urgent`, `high`, `medium`, `low` or `none`. Render with `NotionLinear.priority(key)` or `<span data-i="priority-high">`.

- Urgent is the only priority with colour (`priority-urgent` square, `on-accent` mark). Bars use `priority-on` / `priority-off`.
- Sort order: Urgent, High, Medium, Low, No priority.
- In rows and cards it always sits first, before the issue ID, so the eye can scan the column.

## Tailwind classes

- **Rendered by NotionLinear.priority(key):** `size-4 (fills use priority-urgent, priority-on, priority-off)`
