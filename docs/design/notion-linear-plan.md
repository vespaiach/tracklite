# Notion-Linear redesign: implementation plan

Two Claude Design artifacts (2026-11-30) redraw every R1 screen on a new design system:

| Artifact | What it is |
|---|---|
| [Notion-Linear-Tailwind](https://claude.ai/artifact/GzAfweMKL6E8btKg9U594X) | The design system. `tokens.json` (53 colours in 8 themes, type, spacing, sizes, radii, shadows), `tailwind.css` (a Tailwind v4 `@theme` generated from the tokens), 30 component pages written as Tailwind class recipes, and `components/bundle.js` (16px icons plus the custom status and priority SVGs). |
| [Tracklite R1 screens](https://claude.ai/artifact/QJBNZuugqUEh8evascWtGX) | 57 artboards: 4 boards of UI pieces and widgets, then every screen and state (signed out, signed in, dialogs, states, emails, phone). `tracklite.css` is the compiled Tailwind output. The phone artboards are the same responsive pages drawn at 390px. |

This plan compares them with `main` at `f7d4e78`. The work is the **T** batch in `docs/execution-plan.md`. As before (C1–C21 in `implementation-plan.md`), **the spec wins**: where the design contradicts the spec, the owner decides below, and anything marked **Design** changes the spec first, with a changelog line.

## What changes

- **Styling.** Today the kit (`src/components/ui/track-lite/`) is styled by about 3,400 lines of hand-written `tl-*` classes on Docket tokens, and app files use 152 of those classes directly. The new system is Tailwind v4 utility recipes. Tailwind v4 and `@tailwindcss/postcss` are already installed and `postcss.config.mjs` loads them, but no stylesheet imports Tailwind yet. Biome already has `css.parser.tailwindDirectives` on.
- **Look.** The colours become warm neutrals with a purple accent (Iris). Shapes are rectangles, not pills. The app works at 13px. Rows are 36px, controls 28px and the header 44px. Status and priority icons are custom SVGs.
- **Tokens the screens add to the system.** The system's `tokens.json` has no `status-review` and no red label. The screens' `tracklite.css` adds both (`--status-review`, `--label-red-bg`/`-ink`), matching REQ-017 and the 8 colours of REQ-021. Port from the screens' CSS, not only from the system.
- **Out-of-scope ideas in the system's README.** The README describes a ⌘K palette, keyboard shortcuts, "Todo" as a status and saved views. The spec rules these out (§3, REQ-017), and no screen needs them, so there is no work for them.
- **CSP.** The system and screens load Inter, JetBrains Mono and Geist from Google Fonts. The app keeps loading fonts through `next/font` (D-39), since `font-src 'self'` blocks a CDN.

## Owner decisions

The owner accepted every row as proposed on 2026-11-30.

### Approach

| # | Question | Decision |
|---|---|---|
| C22 | How the kit is styled | **Tailwind v4.** Import the system's `@theme` and write each kit component with its class recipes, deleting that component's `tl-*` rules as it moves. App files stop using `tl-*` classes and compose kit components. Re-colouring the `tl-*` CSS instead would mean translating every recipe by hand and keeping two descriptions of one look. |
| C23 | Themes | **Iris light only.** Port the `light` theme. Dark mode and the other palettes (Lagoon, Berry, Graphite) need a picker, which the spec doesn't have. Keeping every value a CSS variable leaves room to add them later. |
| C24 | Font | **Geist and Geist Mono**, the system's top pick and today's fonts, through `next/font`. |
| C25 | Icons | Keep `lucide-react` for general icons at 16px with `strokeWidth={2.25}`. The screens draw Lucide's 24-unit shapes at stroke 2.25, which renders as the system's 1.5px at 16px. Status (14px) and priority (16px) become React components ported from `bundle.js`. |
| C26 | A design sandbox | CLAUDE.md asks for one, but none exists. None. Each kit component is checked by its tests and by the first screen that uses it. |

### Conflicts already decided (C1–C21)

The new design repeats these. Keep the earlier decision (**Spec**): C1 (list keeps filters, search, sort and paging), C6 (My issues keeps the Project column), C7 ("(edited)"), C8 ("Post", "· just now"), C9 (delete-issue copy), C12 (no success toasts), C17 (My issues empty copy), C18 (curly apostrophes).

### New conflicts

| # | Design | Spec | Decision |
|---|---|---|---|
| C27 | Signed-out copy and rules: "That email and password don't match…", the typed password kept, 8-character minimum, 1-hour reset links, a confirm field on reset and welcome, no setup secret on welcome, new field-error copy, "Invitations work for 7 days…" | REQ-047, REQ-048, REQ-050, REQ-003, REQ-002.2, OPS-001 | **Spec.** Take the layout: a centred card on `bg-sidebar`, the logo above it, an alert banner. |
| C28 | The crash screen counts down from 5 s, with "Stop countdown" and an error ID | STD-10 (60 s) | **Spec** for the timing and controls. Take the layout. |
| C29 | HTML emails with a logo, a button and a fallback URL. Links put the token in the path. New subjects. | Spec §9 "All emails are plain text", tech design §5.2, API-004, REQ-043, REQ-044 | **Spec.** Emails stay plain text and are not in this batch. |
| C30 | Data the app doesn't have: the inviter on `/invite`, the email on `/reset-password`, who archived a project, a project's newest issue on Not found, label and issue counts in dialogs | Not stored or not returned | **Spec.** Leave them out. No schema changes in this batch. |
| C31 | Keyboard hints (C, /, ⌘↵), "Create more", and Status, Priority, Label and Description in New issue | §3, REQ-016, REQ-029 | **Spec** |
| C32 | Board: a filter bar, a comment count on cards, + on Done and Canceled, "Show 55 more" on Done, the no-priority icon and a dashed avatar on every card | REQ-024, REQ-025, REQ-028, REQ-029 | **Spec.** Take the card and column look. |
| C33 | My issues: filters and search, In Progress first, Done and Canceled folded together | REQ-041, REQ-042 | **Spec** |
| C34 | Issue page: header is a breadcrumb plus a ⋯ menu holding **Delete issue…**; the properties panel moves above the title on narrow screens; pencil and trash icons on comments | Silent | **Design.** Same behaviour, new layout. |
| C35 | Project details: stat tiles per status. "Created by Dana Park · Jan 12" and "Couldn't load project stats" in separate regions. | REQ-046, STD-11 | **Design** for the tiles. **Spec** for the created line and the single region. |
| C36 | Labels: a swatch radio group and icon buttons replace the ⋯ menu. The label picker creates a label with a colour. | REQ-021, REQ-020 | **Design** for the swatches and icons. **Spec** for the picker: new labels stay Gray. |
| C37 | **Unarchive** on the archived-projects list | REQ-010, REQ-013 | **Spec.** Unarchive stays in settings. |
| C38 | A disabled Name input and Save on an archived project's settings | REQ-013.7 | **Spec** |
| C39 | Profile: a confirm-password field, and an in-app "Leave anyway?" dialog guarding the name | REQ-049, REQ-035 | **Spec** |
| C40 | Members: Members and Invitations as underline tabs, invite in a dialog, a Joined column. Also a Role on invitations, no actions on your own row, "Sent" instead of the expiry, and new deactivate copy. | REQ-002, REQ-007, REQ-051, REQ-052 | **Design** for the tabs, the dialog and Joined. **Spec** for the rest. |
| C41 | Notification status: three tiles and "Recent emails" with sent and queued mail, addresses and Retry | REQ-053, SEC-007 | **Spec.** Restyle today's content: worker, queue, channels, Recent problems, Refresh. |
| C42 | Not found, no permission and empty states as an icon, heading, body and button block, with new copy | STD-2, STD-4, REQ-051.2 | **Design** for the block. **Spec** for the copy. |
| C43 | A show-password toggle in password inputs | Silent | **Design** |
| C44 | Phone: below `md` the sidebar becomes a drawer opened from the header, and header text collapses to icons | NFR-006 | **Design** |

## Order of work

Build bottom up (CLAUDE.md, component-driven development):

1. **T01** is docs only: these decisions, the spec lines for every **Design** row, `docs/design-system.md` rewritten for the new system, CLAUDE.md's UI section, and tech design D-39 and §6.
2. **T02** lays the foundation: the Tailwind theme alongside the old CSS, plus fonts and icons.
3. **T03 to T05** rebuild the kit: primitives, overlays and feedback, then the shell.
4. **T06 to T11** move each screen group onto the kit. They can run in parallel, since each owns its own route folder.
5. **T12** deletes the old CSS and the Docket export.

Until T12 the old and new styles coexist. T02 imports Tailwind's `theme` and `utilities` layers but not `preflight`, because preflight's reset would restyle every screen still on `tl-*` classes. T12 adds preflight once nothing uses `tl-*`.

A screen task is done when it matches its artboards at 1440px and 390px wide, checked in the browser against the screens artifact, and every check passes.
