# CommentComposer

Where people write comments, with @mention autocomplete.

**Consumer provides:** the team's members for mentions, a submit handler, and draft persistence per issue.

- Box: `bg-raised`, `line-strong` border, `radius-md`; focus turns the border `accent`. Text is `text-body`.
- Typing `@` opens a `Menu` under the caret listing members by name with their handle; filter as they type; Enter or Tab inserts a `Mention` chip.
- Only team members can be mentioned (the team is invite-only). Mentioning someone subscribes them to the issue and emails them.
- Footer: attach, mention, "Markdown supported", primary Comment with `⌘↵`. Empty drafts disable the button.
- Drafts survive navigation; Esc blurs without clearing.

## Tailwind classes

- **Box:** `relative rounded-md border border-line-strong bg-raised focus-within:border-accent focus-within:ring-1 focus-within:ring-accent`
- **Editable area:** `block min-h-16 p-3 text-body text-ink-body outline-none empty:before:text-ink-faint empty:before:content-[attr(data-placeholder)]`
- **Mention menu (add to Menu):** `absolute bottom-[calc(100%+4px)] z-10 w-62`
- **Footer:** `flex items-center gap-1 px-2 pt-1 pb-2`
