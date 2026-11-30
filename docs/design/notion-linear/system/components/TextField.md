# TextField

Single-line inputs, the search field and textarea.

**Consumer provides:** label, value, placeholder, optional help or error text.

- Height `size-input`, `radius-sm`, `line-strong` border on `bg-raised`, `text-ui` in `ink`; placeholder `ink-faint`.
- Focus: border and a 1px ring in `accent` (the source's 2px purple focus border without layout shift).
- Error: `danger` border, help text in `danger` under the field, saying how to fix it.
- Labels sit above, `text-caption` at 500 in `ink-secondary`. Never use a placeholder as the label.
- Search variant: `bg-subtle`, `line` border, leading search icon, trailing `/` shortcut.
- Most editing in Tracklite is inline (issue titles, descriptions) and borderless; use bordered fields for settings and invite forms.

## Tailwind classes

- **Field:** `block h-input w-full rounded-sm border border-line-strong bg-raised px-2.5 text-ui text-ink placeholder:text-ink-faint focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none`
- **Invalid field:** `block h-input w-full rounded-sm border border-danger bg-raised px-2.5 text-ui text-ink ring-1 ring-danger focus:outline-none`
- **Label:** `text-caption font-medium text-ink-secondary`
- **Help:** `text-caption text-ink-tertiary`
- **Error help:** `text-caption text-danger`
- **Search field (add):** `border-line bg-subtle pl-8`
