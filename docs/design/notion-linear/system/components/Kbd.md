# Kbd

A keycap that teaches a shortcut. Tracklite is keyboard-first, so shortcuts appear wherever the action does.

**Consumer provides:** one key per `Kbd`; adjacent caps for chords. Show `⌘` on macOS and `Ctrl` elsewhere.

- 18px tall, `radius-xs`, `bg-subtle` with a `line` border, `ink-tertiary` text at 11px.
- Inside a `Tooltip` or a primary `Button` the cap goes transparent so it reads on the darker fill.
- Core map: `C` new issue, `⌘K` command palette, `F` filter, `/` search, `J`/`K` move, `X` select, `S` status, `P` priority, `A` assignee, `L` label, `⌘↵` submit, `Esc` close.

## Tailwind classes

- **Kbd:** `inline-flex font-sans h-[18px] min-w-[18px] items-center justify-center rounded-xs border border-line bg-subtle px-1 text-micro text-ink-tertiary`
- **On an accent fill:** `inline-flex font-sans h-[18px] min-w-[18px] items-center justify-center rounded-xs border border-on-accent/35 px-1 text-micro text-on-accent`
- **On a tooltip:** `inline-flex font-sans h-[18px] min-w-[18px] items-center justify-center rounded-xs border border-ink-inverse/30 px-1 text-micro text-ink-inverse`
