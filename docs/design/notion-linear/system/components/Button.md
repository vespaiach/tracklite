# Button

Rectangular buttons in three tones (primary, secondary, ghost) and three heights (24, 28, 36). Never pills.

**Consumer provides:** a verb-first sentence-case label, optional leading icon, optional `Kbd` shortcut, `onClick`.

- **Primary** (`accent` fill, `on-accent` label): at most one per view or dialog, for the thing the screen is for (Create issue, Comment, Send invite). Hover/pressed is `accent-pressed`.
- **Secondary** (default): `bg-raised` with a `line-strong` border. The everyday button.
- **Ghost**: no border, `ink-secondary`; for toolbars, rows and headers where many buttons sit together.
- **Danger**: secondary shape with `danger` text. Confirm destructive actions in a `Dialog`.
- Sizes: small (`h-control-sm`) in headers and chips; default (`h-control`) in panels; large (`h-control-lg`) for dialog footers. Website CTAs use 40px with `radius-md`.
- Icon-only buttons need `aria-label` and a `Tooltip` with the shortcut.
- Focus: `focus-ring`. Disabled: `bg-hover`, `ink-faint`; prefer explaining why over disabling.

## Tailwind classes

- **Base (always):** `inline-flex items-center justify-center whitespace-nowrap rounded-sm border font-medium cursor-pointer transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed disabled:border-line disabled:bg-hover disabled:text-ink-faint`
- **Tone: secondary:** `border-line-strong bg-raised text-ink hover:bg-hover [&_svg]:text-ink-secondary`
- **Tone: primary:** `border-accent bg-accent text-on-accent hover:border-accent-pressed hover:bg-accent-pressed`
- **Tone: ghost:** `border-transparent bg-transparent text-ink-secondary hover:bg-hover hover:text-ink`
- **Tone: danger:** `border-line-strong bg-raised text-danger hover:bg-hover`
- **Size: sm:** `h-control-sm gap-1 px-2 text-caption`
- **Size: md:** `h-control gap-1.5 px-2.5 text-ui`
- **Size: lg:** `h-control-lg gap-1.5 px-3.5 text-[14px] leading-5`
- **Icon-only: sm:** `size-control-sm p-0`
- **Icon-only: md:** `size-control p-0`
- **Icon-only: lg:** `size-control-lg p-0`
