# Switch

An on/off setting that applies immediately. Used for email notification preferences and the "Create more" toggle.

**Consumer provides:** checked state, a title and a one-line description, `aria-label` if the title isn't the label.

- 28×16 track, `radius-full`; off is `control-border`, on is `accent`; 150ms ease-out knob.
- Use the settings row recipe below for settings lists: title in `ink` at 500, description `text-caption` in `ink-tertiary`, `line-soft` between rows.
- A switch saves on change. If the change needs a Save button, use a `Checkbox` instead.

## Tailwind classes

- **Switch:** `relative h-4 w-7 shrink-0 cursor-pointer appearance-none rounded-full bg-control-border transition-colors duration-150 checked:bg-accent focus-visible:outline-none focus-visible:shadow-focus after:absolute after:top-0.5 after:left-0.5 after:size-3 after:rounded-full after:bg-raised after:transition-transform after:duration-150 after:content-[''] checked:after:translate-x-3`
- **Settings row:** `flex items-center justify-between gap-4 border-b border-line-soft py-3`
