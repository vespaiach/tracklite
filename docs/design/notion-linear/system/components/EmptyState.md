# EmptyState

What a view shows when it has nothing to show.

**Consumer provides:** a reason-specific title, one sentence on why, and one or two actions.

- Centred, `space-3xl` padding; a 32px outline icon in `ink-faint`; title `text-heading`; body `ink-secondary`, max 320px.
- Write the cause, not a mood: "No issues match these filters", "You're not assigned to anything", "Inbox zero. New mentions and assignments land here."
- No illustrations inside the app.

## Tailwind classes

- **Container:** `grid justify-items-center gap-2 px-4 py-10 text-center`
- **Icon:** `mb-1 text-ink-faint [&_svg]:size-8`
- **Title:** `text-heading text-ink`
- **Body:** `mb-2 max-w-[320px] text-ink-secondary`
