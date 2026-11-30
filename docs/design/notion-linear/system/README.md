Notion-Linear-Tailwind is the design system for **Tracklite**, a minimal self-hosted issue tracker for invite-only teams. It pairs the warm neutrals, pastel tints, purple action colour and sober rectangular geometry of a confident workspace brand with the density and keyboard-first habits of a modern issue tracker. It covers the app (list, board, issue detail, comments, settings, notification emails) and carries the brand's large type and hero tokens for the tracklite.app website. It is built for **Tailwind CSS v4**: every token is a Tailwind utility, and every component is written in utility classes.

Tracklite deliberately leaves out cycles, roadmaps, estimates, projects and custom workflows. So does this system: there are no components for them, and nobody should add them.

## Content fundamentals

- Sentence case everywhere: buttons, menu items, headings, labels, section names. No uppercase eyebrows.
- Buttons start with a verb and name the thing: "Create issue", "Send invite", "Clear filters". Not "Submit" or "OK".
- Address the reader as "you", the product never says "we" in the UI. Empty states and errors say what happened and what to do next: "No issues match these filters", "Couldn't send invite. Try again."
- Refer to issues by ID and title: `TL-142 Filters reset when switching to board view`. IDs are always monospace (`text-id`).
- Relative times under a day ("2h ago"), then short dates ("Nov 24"); exact time in a `Tooltip`.
- No emoji, no exclamation marks, no filler ("Oops!", "Awesome!").

## Colour

- Grounds: content on `bg`, chrome (sidebar, board backdrop) on `bg-sidebar`, floating things on `bg-raised`. Never introduce a third ground colour.
- Text: titles and values in `ink`, running text in `ink-body`, labels and inactive nav in `ink-secondary`, IDs, times and counts in `ink-tertiary`. `ink-faint` is for placeholders and disabled text only.
- `accent` (purple) is the action colour: one primary button per view, checked controls, the focus ring, selection. Use `accent-text` when it is text or an icon, `accent-soft` behind selected rows and mentions. Never use accent for large backgrounds or body text.
- `link` (blue) is only for inline links in descriptions, comments and email. Never mix it with accent on a button.
- Issue state colours live in `status-*` and `priority-*`. Only In progress, Done and Urgent carry hue; the rest are neutral so a busy list stays calm.
- Labels and avatars use the seven pastel pairs `label-<c>-bg` + `label-<c>-ink` (gray, orange, pink, green, purple, blue, yellow). Never put other text colours on a label fill.
- `danger`, `warning`, `success` are for messages and destructive actions, not decoration.
- Four palettes, each in light and dark, so a team can choose its look: **Iris** (default, purple on warm neutrals), **Lagoon** (teal on cool slate), **Berry** (berry on cream), **Graphite** (near-black on warm neutrals). Set one with `data-theme` on `<html>` (`light`/`dark`, `lagoon-light`/`lagoon-dark`, `berry-light`/`berry-dark`, `graphite-light`/`graphite-dark`). Palettes change only the accent family, `status-done`, `focus-ring` and, for Lagoon and Berry, the neutrals; status, priority, label, danger and link colours are shared. See the Palettes card. Never mix palettes on one screen or offer a custom hex.
- Light and dark themes are both first class. Every text token passes 4.5:1 and every icon token 3:1 on the grounds its note names, in all eight themes. `line-strong` is kept at the source value and falls below 3:1, so controls that rely on their edge alone use `control-border`.
- `brand-navy`, `brand-yellow` and the `shadow-mockup` are for the website only.

## Typography

- One family at a time. Inter is the default, with the system sans as fallback and JetBrains Mono for IDs and code.
- Font options to compare (see the Fonts card): **Geist + Geist Mono** (top pick), **IBM Plex Sans + Plex Mono**, **Figtree + JetBrains Mono**. Switch with `data-font="geist|plex|figtree"` on `<html>`; the type scale does not change.
- The app works at 13px (`text-ui`). Use `text-body` (14px) only for text people read in full: descriptions and comments. `text-title-lg` is the issue title; `text-title` the dialog title; `text-heading` section headings.
- Weights: 400 for text, 500 for interactive labels and names, 600 for titles. Nothing bolder.
- Tight negative tracking only at 18px and above.
- The Website group (`text-hero` 80px down to `text-body-lg` 16px) is the source's marketing scale. It never appears inside the app.

## Spacing, size and layout

- 4px base. Inside controls `space-xs`; between chips `space-xs-plus`; view gutters `space-md`; dialog padding `space-lg`; issue detail page padding `space-2xl`.
- Fixed sizes come from the `size-*` tokens: rows and group headers 36px, controls 28px (24px small, 36px large), inputs 32px, view header 44px, sidebar 240px, board column 296px, properties panel 280px.
- Layout: `AppShell` = sidebar + one main column. Every view keeps its state in the URL (layout, grouping, filters, open issue) so a pasted link reproduces the screen.
- Below 900px the sidebar becomes a drawer and the issue properties move above the description.

## Shape and elevation

- Rectangles, not pills. `radius-xs` for labels, checkboxes, menu items; `radius-sm` for buttons, inputs, nav items and chips; `radius-md` for cards, menus, comments; `radius-lg` for dialogs and the command palette. `radius-full` only for avatars, counts and the switch.
- Flat by default: borders (`line`, `line-soft`) separate things. Shadows only on things that float: `shadow-subtle` on board cards, `shadow-card` while dragging, `shadow-modal` on menus, toasts, dialogs and the palette.

## States and motion

- Hover: `bg-hover` on nav, ghost buttons and menu items; `bg-subtle` on rows; `line-strong` border on cards.
- Selected: `accent-soft` fill (rows, cards, drop targets). Keyboard focus in lists: an inset 2px `accent` bar. Keyboard focus on controls: `focus-ring` (2px ground gap, then 2px accent).
- Disabled: `bg-hover` fill, `ink-faint` text. Prefer explaining why over disabling.
- Motion is short and functional: 120–150ms ease-out for hover and toggles, 200ms for menus and dialogs opening. Nothing bounces. Respect `prefers-reduced-motion`.

## Iconography

- 16px outline icons, 1.5px stroke, round caps and joins, `currentColor`, drawn in `components/bundle.js` (`NotionLinear.icon(name)` or `<span data-i="search">`). Default colour `ink-tertiary`, `ink-secondary` when active.
- Status icons (14px) and priority icons (16px) are custom and carry meaning by shape first: see `StatusIcon` and `PriorityIcon`.
- The workspace mark is the workspace initial on an `accent` square at `radius-xs`. There is no Tracklite logo yet; set the name in plain type until one exists.
- No emoji as icons. No illustrations inside the app.

## Keyboard

The app is keyboard-first and every shortcut is shown in a `Kbd` next to its action: `C` new issue, `⌘K` command palette, `/` search, `F` filter, `J`/`K` move, `X` select, `S` status, `P` priority, `A` assignee, `L` label, `I` assign to me, `⌘↵` submit, `Esc` close, `?` all shortcuts.

## Using it with Tailwind

- Use `tailwind.css` from this system as your main stylesheet. It imports Tailwind v4, defines the theme (`@theme`), adds a `dark` variant, and declares the token values for all eight palette themes. Pick a palette with `data-theme` on `<html>`.
- `--color-*: initial` removes Tailwind's default palette, so `bg-red-500` and friends don't exist. Only the system's colours do.
- Colours read as roles. Grounds: `bg-canvas`, `bg-sidebar`, `bg-subtle`, `bg-hover`, `bg-raised`, `bg-inverse`, `bg-scrim`. Text: `text-ink`, `text-ink-body`, `text-ink-secondary`, `text-ink-tertiary`, `text-ink-faint`. Lines: `border-line`, `border-line-soft`, `border-line-strong`, `border-control-border`. Accent: `bg-accent`, `hover:bg-accent-pressed`, `text-accent-text`, `bg-accent-soft`, `text-on-accent`. Plus `text-link`, `text-status-*`, `bg-priority-urgent`, `text-danger`, `bg-danger-soft`, `text-warning`, `text-success`, and `bg-label-<c>-bg` + `text-label-<c>-ink`.
- Each colour utility points at a CSS variable, so switching `data-theme` re-colours everything with no class changes. You rarely need `dark:`; it exists for the odd illustration or image swap and matches every `*-dark` theme.
- Type: `text-title-lg`, `text-title`, `text-heading`, `text-body`, `text-ui`, `text-caption`, `text-micro`, `text-id`, `text-code` (each sets size, line height and weight; add `font-medium` to change weight). Website: `text-hero`, `text-display`, `text-heading-1`, `text-heading-3`, `text-subtitle`, `text-body-lg`. Families: `font-sans` and `font-mono` (Inter and JetBrains Mono by default; both follow `data-font`).
- Spacing is Tailwind's 4px scale (`p-2` = 8px, `gap-1.5` = 6px). Fixed app sizes are named: `h-row`, `h-control`, `h-control-sm`, `h-control-lg`, `h-input`, `h-header`, `w-sidebar`, `w-column`, `w-panel` (they work with any spacing utility).
- Radius: `rounded-xs` 4, `rounded-sm` 6, `rounded-md` 8, `rounded-lg` 12, `rounded-xl` 16, `rounded-full`. Shadow: `shadow-subtle`, `shadow-card`, `shadow-modal`, `shadow-mockup`, and `focus-visible:shadow-focus` for the focus ring.
- Every component page ends with its Tailwind class recipes. In React, wrap a recipe in a component (`<Button tone="primary" size="sm">`) rather than repeating the string; merge variants with a helper such as `clsx`, and never put two sizes or two tones on one element.
- Icons come from `components/bundle.js` (`NotionLinear.icon(name)`, `.status(key)`, `.priority(key)`), which emits SVG with Tailwind classes. Port them into icon components when you build the app.

## Components

Written in Tailwind utility classes, with a small framework-free icon helper. Each has a guideline page, its class recipes, and a live preview.

- **Foundations:** Palettes, Fonts
- **Shell & navigation:** AppShell, Sidebar, ViewHeader, CommandPalette
- **Actions & inputs:** Button, Kbd, TextField, Checkbox, Switch, SegmentedControl, Menu, Tooltip
- **Issue primitives:** StatusIcon, PriorityIcon, LabelChip, Avatar
- **Issue views:** FilterBar, IssueRow, IssueCard, BoardColumn, IssueDetail
- **Conversation:** ActivityItem, Comment, CommentComposer, Mention
- **Overlays & feedback:** Dialog, Toast, EmptyState
- **Team & settings:** MemberRow, NotificationEmail

## Fixed product model

These are assumptions the components encode. Change them here first if the product differs.

- Statuses: Backlog, Todo, In progress, Done, Canceled, in that order.
- Priorities: Urgent, High, Medium, Low, No priority.
- Issue IDs: a short team prefix and a number (`TL-142`).
- Roles: Admin and Member. Only admins invite, remove and change roles.
- Notifications: by email, for mentions, assignments and status changes on subscribed issues; each type can be switched off.
