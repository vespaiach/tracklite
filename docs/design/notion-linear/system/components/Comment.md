# Comment

A comment on an issue.

**Consumer provides:** author, time, body (Markdown rendered with the prose recipe from IssueDetail), and edit/delete when the viewer is the author.

- `bg-raised`, `line` border, `radius-md`, `space-sm` padding. Author `ink` at 600, time `ink-tertiary`.
- Mentions render as `Mention` chips (`accent-soft` + `accent-text`); a mentioned person gets an email.
- Edited comments show "(edited)" after the time. Deleting asks in a `Dialog`.
- No reactions, threads or resolve: a comment is a comment.

## Tailwind classes

- **Comment:** `grid gap-1.5 rounded-md border border-line bg-raised p-3`
- **Author:** `font-semibold text-ink`
- **Time:** `text-caption text-ink-tertiary`
- **Body:** `text-body text-ink-body [&_p]:mb-2 [&_a]:text-link [&_a]:underline [&_a]:underline-offset-2 [&_code]:rounded-xs [&_code]:bg-hover [&_code]:px-1 [&_code]:py-px [&_code]:font-mono [&_code]:text-[12.5px] [&_code]:text-ink`
