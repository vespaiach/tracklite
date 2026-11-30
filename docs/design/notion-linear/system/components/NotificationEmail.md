# NotificationEmail

The email Tracklite sends for mentions, assignments and status changes on subscribed issues.

**Consumer provides:** event type, actor, issue (id, title, status), excerpt, deep link, and the reason the recipient got it.

- One event per email, subject `[TL-142] Priya Nair mentioned you`. Group bursts within 5 minutes into one email.
- Layout: workspace mark + name, one-line lead with the actor in bold, the issue line with status icon and ID, a quoted excerpt on `bg-sidebar`, one primary button, then a footer saying why they got it and how to stop.
- Real emails need inline styles, a 560px table layout and the light theme values (most mail clients ignore CSS variables and dark mode). These classes are the visual reference.
- Plain-text part mirrors it: lead, issue line, excerpt, link.

## Tailwind classes

- **Email card (reference; inline the values in real mail):** `mx-auto w-full max-w-[560px] rounded-md border border-line bg-raised p-8 text-body text-ink-body`
- **Quote:** `mb-6 rounded-sm bg-sidebar px-4 py-3`
- **Footer:** `mt-6 border-t border-line pt-4 text-caption text-ink-tertiary`
