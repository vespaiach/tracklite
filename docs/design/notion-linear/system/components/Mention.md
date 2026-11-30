# Mention

An inline reference to a team member inside a comment or description.

**Consumer provides:** the member's id and display name.

- `accent-soft` fill, `accent-text`, 500 weight, `radius-xs`, 3px side padding; never wraps.
- Hover shows a `Tooltip` with name and handle; click filters All issues by that assignee.
- Stored as the user id, rendered with the current display name.

## Tailwind classes

- **Mention:** `inline-flex items-center rounded-xs bg-accent-soft px-[3px] font-medium whitespace-nowrap text-accent-text`
