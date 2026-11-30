# Dialog

Modal surface for creating an issue, inviting someone, and confirming destructive actions.

**Consumer provides:** title, body, footer actions, and what Esc does.

- `bg-raised`, `radius-lg`, `shadow-modal`, `line` border over a `scrim`; width up to 640px; padding `space-lg`.
- New issue: borderless title (`text-title`) and description, then property buttons that open `Menu`s, then a footer with "Create more" and the primary action. It inherits the current view's filters as defaults (filtered by label Bug → new issue has label Bug).
- Confirm dialogs: a short question as title, one line of consequence in `ink-secondary`, Cancel + a danger or primary button. Name the thing: "Delete TL-142?"
- Focus is trapped; Esc and the close button cancel; `⌘↵` submits.

## Tailwind classes

- **Scrim:** `absolute inset-0 bg-scrim`
- **Panel:** `relative w-full max-w-[640px] rounded-lg border border-line bg-raised shadow-modal`
- **Title input:** `w-full bg-transparent p-0 text-title text-ink outline-none placeholder:text-ink-faint`
- **Description:** `min-h-16 w-full resize-none bg-transparent p-0 text-body text-ink-body outline-none placeholder:text-ink-faint`
- **Property button (add to secondary sm Button):** `border-line font-normal text-ink-body`
- **Footer:** `flex items-center gap-2 border-t border-line px-5 py-3`
