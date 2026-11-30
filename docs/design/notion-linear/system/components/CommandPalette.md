# CommandPalette

The ⌘K palette: every action and every issue, searchable from anywhere.

**Consumer provides:** the context (selected or open issues), the action registry, and issue search results.

- 600px wide at `radius-lg`, `shadow-modal`, over a `scrim`. Input is 16px, 52px tall, borderless.
- Context chip at the top shows what actions apply to (one issue ID, or "3 issues").
- Sections in order: Actions (filtered to the context), Issues (search by ID or title), Navigation (Go to…). Each item shows its shortcut.
- Fuzzy match on words; IDs match exactly (`142` finds TL-142).
- Footer teaches the keys. Esc closes and returns focus where it was.

## Tailwind classes

- **Scrim:** `absolute inset-0 bg-scrim`
- **Panel:** `relative w-full max-w-[600px] overflow-hidden rounded-lg border border-line bg-raised shadow-modal`
- **Input:** `block h-13 w-full border-0 border-b border-line bg-transparent px-4 text-[16px] text-ink outline-none placeholder:text-ink-faint`
- **Item (Menu item, add):** `h-9 gap-3 px-3`
- **Footer:** `flex items-center gap-4 border-t border-line px-4 py-2 text-caption text-ink-tertiary`
