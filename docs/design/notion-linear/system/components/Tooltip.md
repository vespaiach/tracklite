# Tooltip

A short label that names an icon-only control and teaches its shortcut, or shows an exact timestamp behind a relative one.

**Consumer provides:** text (2–6 words) and an optional `Kbd`.

- `bg-inverse` with `ink-inverse`, `text-caption` at 500, `radius-xs`, `shadow-modal`.
- Opens after 500ms hover or immediately on keyboard focus; never holds interactive content.

## Tailwind classes

- **Tooltip:** `inline-flex items-center gap-1.5 rounded-xs bg-inverse px-2 py-1 text-caption font-medium text-ink-inverse shadow-modal`
- **Kbd inside:** `inline-flex font-sans h-[18px] min-w-[18px] items-center justify-center rounded-xs border border-ink-inverse/30 px-1 text-micro text-ink-inverse`
