# Avatar

A person: assignee, comment author, mention target, member.

**Consumer provides:** initials (or an image URL), a stable colour chosen by hashing the user id into the six label colours.

- Sizes 16 (activity lines), 20 (rows, cards), 28 (comments, members). Always `radius-full`.
- Stacks overlap by 4px with a 2px `bg-raised` ring; show at most four then `+N`.
- Unassigned is a dashed `border-control-border` circle with a user glyph, never a grey blob.

## Tailwind classes

- **Avatar, 20px:** `inline-grid size-5 shrink-0 place-items-center rounded-full text-[9px] leading-none font-semibold uppercase bg-label-{colour}-bg text-label-{colour}-ink`
- **16px:** `inline-grid shrink-0 place-items-center rounded-full leading-none font-semibold uppercase size-4 text-[8px] bg-label-{colour}-bg text-label-{colour}-ink`
- **28px:** `inline-grid shrink-0 place-items-center rounded-full leading-none font-semibold uppercase size-7 text-[11px] bg-label-{colour}-bg text-label-{colour}-ink`
- **Unassigned:** `inline-grid size-5 shrink-0 place-items-center rounded-full border border-dashed border-control-border text-ink-tertiary`
- **Stack:** `inline-flex [&>*]:ring-2 [&>*]:ring-raised [&>*+*]:-ml-1`
