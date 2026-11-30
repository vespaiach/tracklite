# Track Lite design system

The app's component kit lives in `src/components/ui/track-lite/` and keeps the name Track Lite. Its look follows the **Notion-Linear-Tailwind** design system (Claude Design, 2026-11-30), and every R1 screen is drawn in the **Tracklite R1 screens** canvas. Both are copied into [`design/notion-linear/`](design/notion-linear/README.md). The owner's decisions on where the design and the spec disagree are in [`design/notion-linear-plan.md`](design/notion-linear-plan.md) (C1–C44). This file keeps the usage rules, so screens can follow them without opening the sources.

The visual language is calm and dense: white content on warm neutral chrome, one purple action colour, rectangles rather than pills, borders rather than shadows, and 13px text.

**The move is under way (T batch).** T02 adds the Tailwind theme beside the old Docket `tl-*` styles, T03–T05 move the kit, T06–T11 move the screens, and T12 deletes the old styles. T05 moved the shell, sidebar, view header and breadcrumb (`AppShell.tsx`); T06 moved the signed-out pieces (`SignedOut.tsx`), the `Logo` and the crash screen (`Crash.tsx`); T07 moved the board pieces (`Board*` in `ListRow.tsx`); T08 moved the filter bar and chips (`Filters`, `FilterPicker` in `CommandMenu.tsx`); T09 moved the comment, editor, prose and mention pieces in `IssueLayout.tsx`, so no kit piece waits on a screen task any more. Until T12, a component still on `tl-*` classes keeps its Docket look. The Docket rules this file replaced are in its git history (`git log -p -- docs/design-system.md`).

How the two coexist until T12 (T02):
- `styles/index.css` imports `theme.css` first. It loads Tailwind's `theme` and `utilities` layers, not `preflight`, and scans only `src/` for classes.
- The old variables whose names Tailwind's theme also uses are renamed with a `tl-` prefix (`--tl-radius-*`, `--tl-font-mono`, `--tl-ease-out`), so `rounded-md` or `font-mono` never picks up a Docket value.
- The old CSS is unlayered, so it beats every utility on the same property, such as `.lucide { stroke-width: 1.75 }` in `components.css`. A kit component that moves must not rely on a utility an old rule overrides; delete or narrow the old rule in the same PR. `base.css`'s `:focus` and `:focus-visible` outline rules (T03) and its `h1`–`h6`, `a` and `.sr-only` rules (T04) sit in `@layer base`, so utilities win over them: a heading or link in a moved component sets its own margin, type and colour.
- Classes a screen still writes itself (`tl-table__mono`, `tl-list-date` and the like) keep their old rules until that screen moves.
- Without preflight, form controls don't inherit the font and keep their user-agent margins and borders. Kit controls set `font-sans`, and `m-0`, `border-0` or `p-0` where the browser default would show.

## How components are styled

- Tailwind v4 utilities, written **inside kit components** only. Screens compose kit components and use utilities just for layout (`flex`, `grid`, `gap-*`, widths). A recipe used twice becomes a kit component or a variant.
- The theme is `src/components/ui/track-lite/styles/theme.css` (T02). It is the system's `tailwind.css` reduced to the Iris light palette (C23), with `--color-*: initial`, so Tailwind's own palette (`bg-red-500`) doesn't exist. Only the colours below do.
- Variants are props (`<Button tone="primary" size="sm">`), merged with the kit's `cx`. Never put two sizes or two tones on one element.
- Each component's recipe is in `design/notion-linear/system/components/<Name>.md`. Port it as written, then check it against the screens.
- No inline `style`, no hex values and no arbitrary values (`text-[13px]`) where a token exists.

## Voice and copy

The spec's copy always wins. Where the spec sets none:

- Plain and specific. Address the reader as "you"; the product never says "we" or "I".
- Sentence case everywhere: buttons, menus, headings, labels. No uppercase eyebrows.
- Buttons start with a verb and name the thing ("Create issue", "Send invite").
- Say what happened and what to do next: "No issues match these filters."
- IDs, dates, counts and times are in mono (`font-mono`, `text-id`).
- Curly quotes and apostrophes (C18), the ellipsis character (…). No exclamation marks and no emoji.

## Colour

Light theme only (C23): the system's other palettes and dark themes aren't shipped.

| Role | Utilities | Use |
|---|---|---|
| Grounds | `bg-canvas` (white), `bg-sidebar`, `bg-raised` | Content on `canvas`; chrome (sidebar, board backdrop, signed-out page) on `sidebar`; floating things (cards, menus, dialogs) on `raised`. Never a third ground. |
| Fills | `bg-subtle`, `bg-hover`, `bg-inverse`, `bg-scrim` | Row hover; control hover and disabled; toasts; behind dialogs |
| Text | `text-ink`, `text-ink-body`, `text-ink-secondary`, `text-ink-tertiary`, `text-ink-faint` | Titles and values; running text (descriptions, comments); labels and inactive nav; IDs, times and counts; placeholders and disabled text only |
| Lines | `border-line`, `border-line-soft`, `border-line-strong`, `border-control-border` | Separators; faint dividers; card hover and button edges; any control that relies on its edge alone (inputs, checkboxes), since `line-strong` is under 3:1 |
| Accent | `bg-accent`, `bg-accent-pressed`, `text-accent-text`, `bg-accent-soft`, `text-on-accent` | The action colour: one primary button per view, checked controls, the focus ring, selection, mentions. Never large backgrounds or body text. |
| Link | `text-link` | Inline links in descriptions, comments and signed-out footers only. Never on a button. |
| Status | `text-status-backlog`, `-progress`, `-review`, `-done`, `-canceled` | The five statuses (REQ-017). Only In Progress, In Review and Done carry hue. `status-review` comes from the screens' CSS. |
| Priority | `priority-urgent`, `priority-on`, `priority-off` | The priority bars and the urgent plate |
| Feedback | `text-danger`, `bg-danger-soft`, `text-warning`, `bg-warning-soft`, `text-success`, `bg-success-soft` | Errors and destructive actions, warnings, success. Not decoration. The two `-soft` fills (T03) come from the screens' CSS, for `Tag`'s warning and success tones. |
| Labels and avatars | `bg-label-<c>-bg` with `text-label-<c>-ink` | The 8 label colours of REQ-021 (gray, red, orange, yellow, green, blue, purple, pink; `red` comes from the screens' CSS). Avatars use six of the pairs (orange, pink, green, purple, blue, yellow), chosen by hashing the username, so a member keeps one colour everywhere; a deactivated member is gray at 60% opacity. Never another text colour on a label fill. |

Every text token passes 4.5:1, and every icon token 3:1, on the grounds named above. `brand-*` and `shadow-mockup` are for the website and aren't used in the app.

## Type

- Geist for everything and Geist Mono for machine values (C24), loaded by `next/font` in `src/app/layout.tsx`. `font-sans` and `font-mono` point at them. Never load fonts from a CDN.
- The app works at 13px (`text-ui`). `text-body` (14px) is only for text people read in full: descriptions and comments.
- `text-title-lg` (24px) is the issue title and page titles, `text-title` (18px) dialog and signed-out titles, `text-heading` (15px) section headings, `text-caption` (12px) labels, help and meta, `text-micro` (11px) counts in badges, `text-id` IDs.
- Weights: 400 text, 500 interactive labels and names (`font-medium`), 600 titles. Nothing bolder.
- The system's website scale (`text-hero` to `text-body-lg`) is never used in the app.

## Space, size and shape

- Tailwind's 4px spacing scale (`p-2` = 8px). Inside controls 8px, between chips 6px, view gutters 16px, dialog padding 20px, the issue page 32px.
- Fixed sizes have names: `h-row` 36px (rows, group heads), `h-control` 28px (`h-control-sm` 24, `h-control-lg` 36), `h-input` 32px, `h-header` 44px (view header), `w-sidebar` 240px, `w-column` 296px (board column), `w-panel` 280px (issue properties).
- Rectangles, not pills. `rounded-xs` (4) labels, checkboxes, menu items; `rounded-sm` (6) buttons, inputs, nav items, chips; `rounded-md` (8) cards, menus, comments; `rounded-lg` (12) dialogs and the signed-out card. `rounded-full` only for avatars, counts and the switch.
- Flat by default: borders separate things. Shadows only on what floats: `shadow-subtle` board cards, `shadow-card` the signed-out card and a dragged card, `shadow-modal` menus, toasts and dialogs.

## States

- Hover: `bg-hover` on nav, ghost buttons and menu items; `bg-subtle` on rows; `border-line-strong` on cards.
- Selected: `bg-accent-soft` (rows, cards, drop targets), plus ✓ in menus. A board drop target adds a 1px `ring-accent`.
- Keyboard focus on controls: `focus-visible:shadow-focus` (a 2px ground gap, then 2px accent). Focus on a list row: an inset 2px accent bar.
- Invalid: a `border-danger` edge and the error line under the field in `text-danger`, with an alert icon hidden from assistive tech.
- Disabled: `bg-hover` fill and `text-ink-faint`. Prefer saying why over disabling.
- Motion: 120–150ms ease-out for hover and toggles, 200ms for menus and dialogs opening, nothing that bounces, and none under `prefers-reduced-motion`.

## Layout

- **Signed-out pages**: a centred column on `bg-sidebar`, max 400px. The logo mark (36px) and wordmark sit in the banner above a `bg-raised` card (`rounded-lg`, `border-line`, `shadow-card`, 24px padding, 32px from `sm`), which is the page's `main`. A refusal shows as a danger banner at the top of the form (`SignedOutFormError`), a sent notice as an accent banner with a mail icon (`SignedOutStatus`). Submit buttons are `lg` and full width. Links to other signed-out pages sit centred at the bottom of the card (`SignedOutLink`), or beside a field's label through `Field`'s `aside` (**Forgot password?**); a link that is the page's next step is a full-width button (`SignedOutButtonLink`).
- **Crash screen** (STD-10): `CrashState`, centred on `bg-sidebar`, max 440px: the logo mark, a danger circle with an alert triangle, the title, then the countdown line with a bar that empties as it counts (`Countdown`, the bar hidden from assistive tech) or the manual-reload note (`CrashNote`), and **Reload**.
- **Signed-in shell**: `AppShell` is a `h-dvh` grid, `md:grid-cols-[var(--spacing-sidebar)_minmax(0,1fr)]`. The sidebar (`Rail`) is `bg-sidebar`: the logo and the member button stay put and the items between them scroll. The main column is `bg-canvas` and scrolls; a page with a long list scrolls its own `main` under the header instead, so the header stays. Below `md` the sidebar is a drawer opened from **Open menu** in the view header (C44).
- **Sidebar rows**: `RailItem` (28px, `text-ink-secondary`, current `bg-hover` and `font-medium`), `RailLabel` for "Projects" (with the admin **+**) and "Admin", `RailNote` for the empty note. A project row shows the name, then " · KEY" in mono.
- **View header**: `AppBar`, 44px, `border-b border-line`, with `AppBarTitle` (the page's `h1`) and `AppBarCount`. Below `md` it starts with **Open menu**. Breadcrumbs are `Crumbs`: links, a chevron between items, and the last item as the `h1`, or as the current ID in mono. Project pages: the project name (the link to details), Board | List as a segmented control, **Labels**, settings for admins, and **New issue**. The issue page's header is a breadcrumb ("Website · WEB › WEB-42") with a ⋯ menu holding **Delete issue…** (C34).
- **Board**: `bg-sidebar` backdrop with 296px columns and 12px gaps, scrolling sideways. A column's head is its status icon, then an `h2` holding the name and count ("Backlog 5"), then **+** on open statuses. Cards are `bg-raised` with a `border-line` and `shadow-subtle`: the mono ID with the avatar stack at the end, the status icon and a 2-line title, then the priority icon and labels. The drag handle and **⋯** sit before the avatars and show on hover or focus (always on touch screens); a closed card's title is `text-ink-secondary`. An empty column is a dashed `BoardEmpty` box. An archived board shows a `BoardNotice` (lock icon, `bg-subtle`) under the header, and the loading board shows `BoardCardSkeleton`s.
- **Lists**: 36px rows under group heads; filters, search and sort above them (C1). `IssueRowLink` is the issue row: priority, ID, status, title, then the optional project (C6) and labels, which hide below `sm`, the assignees and the date. `ListRowSkeleton` is its loading placeholder.
- **Project list view** (C1): the filter bar, then a table instead of group heads, since REQ-039 sorts by column heading. `Filters` is the bar (`bg-canvas`, `border-b`, wrapping). Each `FilterPicker` is a dashed 24px button with the field's icon; once it has values it becomes a chip of the field, "is" or "is any of", the values (which reopen the picker) and an × that clears it. **Clear filters** (ghost) follows the pickers, and the search box sits at the end, full width below `sm`. The table is `ListRowHead` with `ListSortButton`s (ID, Status, Priority, Last updated), sticky at the top, over `ListRowLink` rows in a fixed column grid; under 720px it scrolls sideways, so every heading stays reachable on a phone. An empty project and a filter that matches nothing use `EmptyState`.
- **Issue page**: the view header is `IssueHeader`: the details icon link, the "Name · KEY › ID" breadcrumb and, for the creator or an admin, a **⋯** (**Issue actions**) menu holding **Delete issue…**, whose dialog hands focus back to the ⋯ (C34). Then the title, description and comments on the left; the 280px properties panel on the right. Below `lg` the panel moves above the title (C34).
- **Not found**: the view header (only **Open menu**, below `md`) above an `EmptyState` with `heading="h1"` and a **Go to My issues** button link (C42).
- **Settings pages**: a single column, max 640px, of titled sections, forms in a `SettingsCard`. Members and Notification status use the 960px column. Members uses underline tabs for Members and Invitations (C40). The view header names the page, so the artboards' second, in-page title is left out. Settings tables sit in a bordered, `bg-raised` frame that scrolls sideways on a phone (`TableFrame` in `settings/SettingsTitle.tsx`).
- **Project details** (C35): a 760px column. The created line (`DetailsNote`) with a ghost **Edit** at its end, then the description; then **Issues** as `StatTiles` (the open count, large, then one `StatTile` link per status, in a `bg-line` hairline grid: 4 columns from `sm`, 2 below); then **Comments**.
- **Labels** (C36): `SettingsSection` with the count and **New label**, then a `ListCard` (`rounded-lg`, `border-line`, `bg-raised`). The new-label form is its `bg-subtle` head; each `ListCardRow` is a `LabelTag`, the issue count (`ListCardCount`, a link to the list filtered by the label, or "No issues"), and pencil and trash icon buttons. The pencil turns the row into the same form: a name input, `Swatches` (a radio group of 8 colour dots, each named by its colour) and **Cancel** / **Save**.
- **Project settings** (C38): **General** (name, the key as a disabled input, **Save**), **Archive** and **Danger zone**, each a `SettingsCard`; the last two hold a `SettingsAction` (an `h3`, a line of text and the button). The danger card has a `border-danger/40` border. An archived project's name input is disabled and has no **Save**.
- **Archived projects** (C37): a `ListCard` of `ListCardEntry` rows (archive icon, "Name · KEY" link, "Archived {date}"), with no **Unarchive**; an empty list is an `EmptyState`.

## Icons

- [Lucide](https://lucide.dev) through `lucide-react`: 16px, stroke 2.25, `currentColor` (C25). The root layout's `LucideProvider` makes 2.25 the default, so icons don't pass `strokeWidth` (until T12, the old `.lucide` rule still draws them at 1.75). In the 24-unit drawing 2.25 renders as 1.5px at 16px, which is the system's stroke. Default colour `text-ink-tertiary`; `text-ink-secondary` when active. Never load icons from a CDN.
- Status (14px) and priority (16px) are the kit's own SVGs, ported from `system/components/bundle.js` plus the screens' In Review glyph: dashed circle Backlog, half-filled In Progress, three-quarter In Review, filled check Done, filled cross Canceled; three bars for Low to High, a red plate with "!" for Urgent, three dashes for No priority. They are `StatusIcon` and `PriorityIcon` in `Status.tsx`: an `svg` with `role="img"`, named by the spec's name for the value ("In Review", "No priority"). Shape carries the meaning first, colour second. The Docket `Status` and `Priority` (Lucide glyphs, named by the kit key) stay until their screens move.
- The logo is the screens' mark: a 24-unit `rounded` square in accent with two white lines and a dot, beside the wordmark "Tracklite" in Geist 600. The mark is named "Tracklite" when it stands alone and hidden from assistive tech beside the wordmark and on the crash screen, where the title says what the page is. `Logo` (`rail` or `signed-out` size) draws both; `LogoMark` the mark alone.
- No emoji and no illustrations in the app.

## Kit behaviour to keep

A restyle changes classes, not behaviour. These rules from earlier rows stay true for every kit component that moves:

- The drawer (C44) is React Aria's `ModalOverlay`, `Modal` and `Dialog` (named "Menu") around the same `Rail`, which then shows **Close menu**. `AppShell` holds its state, `AppBar` reads it to draw **Open menu** with `aria-expanded`, and a click on a link or on a button with `aria-haspopup="dialog"` inside it closes it. It closes in the click's bubble phase, so the link or button acts first.
- `LinkTabs` labels next to an icon are `sr-only` below `sm`, so the tab keeps its name.
- `RailItem`, `LinkTabs`, `Crumbs`, `StatTile` and `ListCardEntry` render the leave-guard `Link` (`src/components/leave-guard.tsx`), so they ask before leaving unsaved text (REQ-035).
- Toasts follow STD-9 through `ToastProvider` (`src/components/toast.tsx`): a fixed 5 seconds, no dismiss or pause control (DEC-006). The kit's `Toasts` draws them bottom-left beside the sidebar, 340px, with the danger alert icon; there are no success toasts (C12).
- `Dialog` traps focus with React Aria's `FocusScope`, moves it to the first control on open and returns it on close. Escape inside an open menu in a dialog closes only the menu. `Dialog` is the confirm and small-form dialog (440px, centred, named by its `h2` title, actions in a footer); `AppDialog` is the larger form dialog (640px, near the top, with head and foot bars), used by New issue.
- `EmptyState` is the C42 block: an outline icon hidden from assistive tech, a heading (`heading="h1"` when it is the page's only content, as on Not found), a line of body and up to two actions. `FailedState` is STD-11's failed region: a dashed `role="alert"` block with the message and **Try again**; `Region` renders it. `Skeleton` draws `aria-hidden` placeholder bars (`round` for an avatar); the region around them carries `aria-busy` and a name.
- `Tabs`, `TabList`, `Tab` and `TabPanel` are React Aria tabs drawn as underline tabs (C40); a `Tab`'s `count` is part of its name ("Members 5"). `LinkTabs` is the segmented control for links (Board | List), marking the current one with `aria-current`; `Segmented` is the same look for a radio group.
- Text-only actions inside a sentence ("No labels yet. Create one.") are buttons styled with `textButtonClass`.
- Inline editors focus their first field on open and hand focus back to the control that opened them (`useReturnFocus`). Fields opened from a `Menu` focus in an effect, not with `autoFocus`, because the open menu makes the rest of the page inert.
- `Menu`, `Picker`, `MultiPicker`, `MenuSubmenu` and the board's `GridList` are React Aria components. On screens narrower than 480px a submenu opens below its item (REQ-030.3). A card's **⋯** stays last in tab order.
- `BoardCard` is an `article` named by its title, whose title link covers the card. Board, list and My issues rows name every assignee in their accessible name (REQ-025, REQ-042).
- Comment links: `Comment` takes an `id` (`#comment-{id}`) and `highlighted` (2 seconds after scrolling to it, no motion), drawn as an accent outline from `data-highlighted`. A comment is a `bg-raised` card; its author sees pencil (**Edit comment**) and trash (**Delete comment**) icon buttons at the end of its head, and an admin sees only the trash (C34). Editing hands focus back to the pencil.
- `Editor` is the comment box and description editor: a `border-line-strong` box that takes an accent ring while focused (`border-danger` when invalid), the text area, then a bar with `tools` on the left (the composer's "Markdown supported", or a conflict `EditorNotice`) and `submit` on the right. `mono` sets the description's Markdown in Geist Mono. `Prose` renders Markdown in `text-body`; `Mention` is an `accent-soft` chip.
- Hit targets are at least 24px (WCAG 2.5.8). Code blocks in `Prose` wrap long lines instead of scrolling sideways (REQ-031.5).
- `Button` defaults to `type="button"`. `busy="Saving…"` replaces its label, disables it and shows a spinner; `aria-busy` alone shows the spinner too. Links and React Aria triggers that look like buttons take `buttonClass({ tone, size, icon })`.
- `PasswordInput`'s toggle is a `type="button"` named **Show password** or **Hide password** by what it will do (C43); the changing name carries the state, so it has no `aria-pressed`.
- `Avatar` takes a `member` (`username`, `initials`, `deactivated`); without one it draws the dashed unassigned circle. `AvatarStack` shows 3 avatars and then "+N", titled with every name (REQ-025; the system's "four" loses to the spec).
- `Tooltip` opens at once on hover or keyboard focus and closes on leave, blur or Escape (REQ-015.2), not after the system's 500 ms. It adds its id to the child's `aria-describedby`.
- `Checkbox` takes `indeterminate` and sets the DOM property.
- `FilterPicker` is a React Aria multiple-selection `Select` inside a `fieldset` named "{Field} filter". The `Select` stays mounted when the first value turns the button into a chip (the wrapper only switches from `contents` to the chip), so its popover stays open for the next pick. The × is named "Clear {field} filter".
- `Status` and `Priority` use the kit's names (`progress`, `review`, `med`); map the schema's `in_progress`, `in_review` and `medium` to them where they're used.

## Importing updates from Claude Design

After the design changes in Claude Design, copy the changed files from the two artifacts into `docs/design/notion-linear/` (layout in its README) and give Claude Code this prompt (fill in or delete the last sentence):

```text
Update src/components/ui/track-lite/ from docs/design/notion-linear/. Port the same way as before: Tailwind utilities inside kit components, TypeScript with no comments, fonts through next/font and icons through lucide-react (no CDN files), and keep every rule under "Kit behaviour to keep" in docs/design-system.md. Check every change against docs/design/notion-linear-plan.md and the spec; ask me before following the design where they disagree. Write tests first for new or changed interactive components, run npm test, npm run lint and npm run typecheck, and update this file plus the spec and tech design if the change touches them. What changed: [e.g. new Avatar sizes].
```
