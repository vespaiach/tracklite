# Toast

Short confirmation after an action that happened off-screen, or a recoverable failure.

**Consumer provides:** message, optional detail line, optional action (View, Undo, Retry).

- Bottom-left, 340px, `bg-raised`, `line` border, `radius-md`, `shadow-modal`. Icon in `success` or `danger`.
- Success disappears after 4s; errors stay until dismissed. One at a time; a new toast replaces the old.
- Offer Undo for bulk changes and deletes instead of asking first.

## Tailwind classes

- **Toast:** `flex w-[340px] max-w-full items-center gap-2 rounded-md border border-line bg-raised px-3 py-2.5 text-ui text-ink shadow-modal`
- **Success icon:** `text-success`
- **Error icon:** `text-danger`
- **Detail line:** `block text-caption text-ink-tertiary`
