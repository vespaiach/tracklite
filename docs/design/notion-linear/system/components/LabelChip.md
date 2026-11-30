# LabelChip

Coloured tags on issues, drawn from the source's pastel card tints.

**Consumer provides:** label name and one of seven colours (`gray`, `orange`, `pink`, `green`, `purple`, `blue`, `yellow`); `onRemove` when editable.

- 20px tall, `radius-xs`, `text-caption` at 500; fill `label-<c>-bg`, text `label-<c>-ink` (both themes pass 4.5:1).
- Rows show at most two labels then `+N`; cards show up to three.
- Labels are the only free-form classification in Tracklite. Keep names short nouns in sentence case.

## Tailwind classes

- **Label (pick one colour):** `inline-flex h-5 items-center gap-1 rounded-xs px-1.5 text-caption leading-none font-medium whitespace-nowrap bg-label-{gray|orange|pink|green|purple|blue|yellow}-bg text-label-{gray|orange|pink|green|purple|blue|yellow}-ink`
