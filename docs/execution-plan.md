# Tracklite — Execution Plan

| | |
|---|---|
| Version | v1.18 |
| Date | 2026-11-30 |
| Inputs | [`tracklite-spec.md`](tracklite-spec.md) (v0.41) · [`tech-design.md`](tech-design.md) · [`design-system.md`](design-system.md) · [`design/notion-linear-plan.md`](design/notion-linear-plan.md) · [Notion-Linear-Tailwind](https://claude.ai/artifact/GzAfweMKL6E8btKg9U594X) · [Tracklite R1 screens](https://claude.ai/artifact/QJBNZuugqUEh8evascWtGX) |
| Checks | `npm run lint` → `npm run typecheck` → `npm test` → `npm run build` |

The backlog of open work. `/dooo` runs it top to bottom: it takes the first ⬜ row whose dependencies are ✅, does it in one PR, merges it and moves on until every row is ✅.

**Left to the owner** (L03, [#272](https://github.com/vespaiach/tracklite/pull/272), owner decision 2026-10-26): L03 was closed on local results. These production checks stay with the owner, outside the backlog: SEC-005.1 (HTTP redirects to HTTPS, HSTS sent), SEC-007.2 (proxy access log shows `/reset-password` without the token), creating the first admin through the welcome screen on the production host (W02, [#285](https://github.com/vespaiach/tracklite/pull/285); OPS-001, with `SETUP_SECRET` set in the server config), the team's headcount against spec §3's assumption, NFR-008 in OpenMailRouter's delivery logs, and the first month's bills against NFR-009.

## Status tracking

| Status | Meaning |
|---|---|
| ⬜ Todo | Not started |
| 🔄 In progress ([#n](#)) | Work has started on its branch. Links the task's PR |
| ✅ Done ([#n](#)) | The task's PR is **merged to the default branch** |

**Rules**
- **Order** is the row order of the Tasks table. Put a task below everything it needs.
- A task is PR-sized (about 0.5–2 days of work), starts with a bold short title (`**Login form**: …`), and has a **Done when** check that can be verified (a test, a command, a page that matches a design).
- **IDs** are a letter and two digits (`A01`), one letter per batch of work. Never reuse an ID.
- **Depends on** lists hard dependencies only, by ID, and only on rows still in this file, or `—`. A task can start once they are ✅. Two tasks that edit the same files (beyond the plan, docs and lockfile) also get a dependency, even without a logical one, so they never run at the same time.
- **Dependency map** (below the table) mirrors the Depends on column: a Mermaid graph and the parallel waves. Tasks in one wave have no path between them, so `/dooo` may run them at the same time. Update the map whenever a row or a dependency changes; the table wins if they disagree.
- One task = one branch (`feat/<ID>-<slug>`) and one PR titled `<ID>: <title>`. The PR's first commit sets the row to 🔄; its last commit before merge sets it to ✅. A closed, unmerged PR resets the row to ⬜.
- **Checks** (header) must all pass locally before the PR is marked ready, and CI (if the repo has any) must be green before merge.
- **Docs move with the code:** a PR that changes behavior, a decision, a schema, an API or the structure updates the spec and/or tech design in the same PR and fixes any row it makes wrong.
- Remove ✅ rows once nothing open depends on them.

## Tasks

Batch: **T** = the Notion-Linear redesign. Every screen moves to the Notion-Linear-Tailwind design system, using Tailwind v4 utilities. [`design/notion-linear-plan.md`](design/notion-linear-plan.md) holds the design-versus-spec decisions (C22–C44) and the reasons for this order. The H batch is done and was removed (all ✅, nothing depends on it).

**Owner checkpoints.**
- T02 starts only after the owner approves T01's spec changes.
- T06 to T11 start only after the owner has reviewed T05 in the browser, the first full screen on the new kit.

**Coexistence until T12** (over: T12 deleted the old styles and turned on preflight). Old `tl-*` screens and new Tailwind screens shipped side by side. To keep the old ones intact:
- T02 imports Tailwind's `theme` and `utilities` layers without `preflight`.
- T02 renames every old kit variable whose name Tailwind's theme also uses (`--radius-*`, `--font-mono`) to a `--tl-` prefix.
- Each kit task deletes the `tl-*` rules it replaces.

**The kit is frozen in wave 6.** T07 to T11 run in parallel, so none of them edits `src/components/ui/track-lite/` beyond the pieces T04 left on `tl-*` for them (T04, [#327](https://github.com/vespaiach/tracklite/pull/327)): T07 moves `Board`, `BoardColumn`, `BoardCard`, `BoardEmpty` and `BoardDrop` (`ListRow.tsx`), T08 `Filters` and `FilterPicker`'s chip (`CommandMenu.tsx`), and T09 `Comment`, `CommentList`, `Editor`, `EditorNotice`, `Prose` and `Mention` (`IssueLayout.tsx`), each with its own `tl-*` rules. Any other kit gap found then is fixed first in its own small PR.

**A screen task is done** when its pages match their artboards at 1440 and 390 px in the browser, its existing tests pass (restyling doesn't change behaviour, so tests move only where markup roles change), and it leaves no `tl-` class in its route folder.

| ID | Status | Task | Depends on | Done when | Covers |
|---|---|---|---|---|---|
| T01 | ✅ ([#322](https://github.com/vespaiach/tracklite/pull/322)) | **Redesign docs**: C22–C44 in `design/notion-linear-plan.md` are decided (owner, 2026-11-30). For every **Design** row, spec v0.41 changes its rule and examples, with a changelog line. Import the sources into `docs/design/notion-linear/` so tasks don't need the artifacts: the system's `tokens.json`, `tailwind.css` and component READMEs, and the screens' `tracklite.css` and `*.dc.html`. Rewrite `docs/design-system.md` for the new system: voice, colour roles, sizes, icons and recipes, minus what §3 rules out. Update CLAUDE.md's UI section and coding rules ("build from kit classes" becomes Tailwind utilities inside kit components), plus tech design D-39 and §6. | — | The spec, the design-system doc, the tech design and CLAUDE.md agree with it. `docs/design/notion-linear/` holds the sources. | C22–C44 |
| T02 | ✅ ([#325](https://github.com/vespaiach/tracklite/pull/325)) | **Tailwind foundation**: Add `styles/theme.css` with `@import "tailwindcss/theme"`, `@import "tailwindcss/utilities"` and an `@theme` taken from the system's `tailwind.css`, with the Iris light values written inline: no `data-theme` blocks (C23), no Google Fonts import, and `status-review` plus `label-red-*` from the screens' `tracklite.css`. Set `--font-sans`/`--font-mono` to the `next/font` Geist variables (C24). Load it from `styles/index.css`. Rename colliding old variables to `--tl-*`. Port `StatusIcon` and `PriorityIcon` from `bundle.js` into the kit's `Status.tsx` (C25), and set Lucide's default stroke to 2.25. | T01 | `npm run build` succeeds. A kit test renders each status and priority icon with its `aria-label`. Old screens look unchanged (spot-checked in the browser). Checks green. | C22–C25, REQ-017, REQ-018 |
| T03 | ✅ ([#326](https://github.com/vespaiach/tracklite/pull/326)) | **Kit primitives**: Rewrite in Tailwind recipes, deleting their `tl-*` rules: `Button` (primary, secondary, ghost and danger tones; sm, md and lg sizes; a saving spinner), `Field`, `Input`, `Textarea`, `Checkbox` (plus indeterminate), a native `Select`, `PasswordInput` with a show toggle (C43), `Tag` (neutral, accent, success, warning and danger tones), a `LabelTag` in the 8 label colours, `Avatar` (16, 20, 28; colour hashed from the username; deactivated and unassigned states), `AvatarStack` (3, then +N, as REQ-025 says), `Tooltip` and `Kbd`. | T02 | Each component keeps or gains one test of behaviour we add (default `type="button"`, the toggle's label and state, the stable avatar colour). Checks green. | C43, REQ-021 |
| T04 | ✅ ([#327](https://github.com/vespaiach/tracklite/pull/327)) | **Kit overlays and feedback**: `Dialog` (confirm and form, focus return), `Menu` / `Pop` / `CommandMenu` pickers, `Toast`, a generic `EmptyState` (icon, title, body, actions; C42), the `Region` failed state, `Skeleton`, `Segmented`, an underline `Tabs` with counts (C40), `Table`, `ListRow`, `IssueLayout`, `Details` and `Settings` sections. | T03 | Each component's existing test passes. `EmptyState` and `Tabs` get one test each. Checks green. | C40, C42, STD-7, STD-9, STD-11 |
| T05 | ✅ ([#328](https://github.com/vespaiach/tracklite/pull/328)) | **Shell and My issues (pilot)**: `AppShell` grid, sidebar (rows, project rows, Admin group, member menu), 44 px view header, breadcrumb, and the phone drawer below `md` (C44). Apply them to `(signed-in)/layout.tsx`, `Shell.tsx`, `project/[key]/layout.tsx`'s header and `/my-issues` with its loading, empty and New project dialog states. | T04 | `/my-issues` and the shell match their artboards at both widths. Existing shell, sidebar and My issues tests pass. Checks green. | C44, REQ-041, REQ-042, REQ-009 |
| T06 | ✅ ([#329](https://github.com/vespaiach/tracklite/pull/329)) | **Signed-out pages and crash screen**: `SignedOutLayout` as a centred card on `bg-sidebar`, then `/sign-in`, `/forgot-password`, `/reset-password`, `/invite` and `/welcome` in all their states, plus `error.tsx` and `global-error.tsx`. Copy stays as the spec has it (C27, C28). | T04 | Each page matches its artboards. Existing page and action tests pass. Checks green. | C27, C28, STD-10 |
| T07 | ✅ ([#330](https://github.com/vespaiach/tracklite/pull/330)) | **Board and New issue**: Board columns and cards, loading skeleton, read-only (archived) banner, failed-move toast, and the New issue dialog on desktop and phone. REQ-024 to REQ-029 behaviour is unchanged (C31, C32). | T05 | The board artboards match. Existing `Board`, `ProjectHeader` and New issue tests pass. Checks green. | C31, C32, REQ-024–REQ-029 |
| T08 | ✅ ([#331](https://github.com/vespaiach/tracklite/pull/331)) | **List view**: Rows, filter chips, search and sort in the new style. Filters, search, sort and paging stay as they are (C1). | T05 | The list artboards match, apart from the C1 differences. Existing list tests pass. Checks green. | C1, REQ-036–REQ-040 |
| T09 | ✅ ([#332](https://github.com/vespaiach/tracklite/pull/332)) | **Issue page**: Breadcrumb header with a ⋯ menu holding **Delete issue…** (C34), properties panel (moved above the title below `lg`), description, comment cards with pencil and trash icons, composer, mention menu, pickers, the delete-issue and delete-comment dialogs, and Not found (C42). | T05 | The issue artboards match. Existing `IssueView`, `CommentThread` and `DescriptionEditor` tests pass. Checks green. | C34, C42, REQ-019–REQ-023, REQ-030–REQ-034 |
| T10 | ✅ ([#333](https://github.com/vespaiach/tracklite/pull/333)) | **Project details, labels, settings and archived projects**: Stat tiles on details (C35), label rows with a swatch radio group and icon buttons (C36), settings sections with archive and danger zone (C38), the delete-label and delete-project dialogs, and the archived-projects list (C37). | T05 | The artboards match, apart from the decided differences. Existing tests pass. Checks green. | C35–C38, REQ-010–REQ-014, REQ-021, REQ-046 |
| T11 | ✅ ([#334](https://github.com/vespaiach/tracklite/pull/334)) | **Profile, members and notification status**: The profile card with password section, Members and Invitations as tabs with the invite dialog and a Joined column (C40), the deactivate dialog, no permission (C42), and `/settings/notifications` restyled around today's content (C41). | T05 | The artboards match, apart from the decided differences. Existing tests pass, and a new test proves REQ-051.4 (the Joined date). Checks green. | C39–C42, REQ-049, REQ-051–REQ-053 |
| T12 | ✅ ([#335](https://github.com/vespaiach/tracklite/pull/335)) | **Remove the old styles**: Delete what is left of `components.css`, `colors.css`, `spacing.css` and `typography.css`, the `--tl-*` variables, the Docket export (`docs/design/_ds/`, `tracklite-app.css`, the `Page - *.dc.html` files and `implementation-plan.md`, after moving C1–C21 into `notion-linear-plan.md`), and any kit export nothing imports. Switch to the full `@import "tailwindcss"` (with preflight). | T06, T07, T08, T09, T10, T11 | `grep -r "tl-" src` finds nothing. Every screen still matches its artboard (spot-check one per task). Checks green. | C22 |

## Dependency map

```mermaid
graph LR
  T01 --> T02
  T02 --> T03
  T03 --> T04
  T04 --> T05
  T04 --> T06
  T05 --> T07
  T05 --> T08
  T05 --> T09
  T05 --> T10
  T05 --> T11
  T06 --> T12
  T07 --> T12
  T08 --> T12
  T09 --> T12
  T10 --> T12
  T11 --> T12
```

| Wave | Tasks (run in parallel) |
|---|---|
| 1 | T01 |
| 2 | T02 |
| 3 | T03 |
| 4 | T04 |
| 5 | T05, T06 |
| 6 | T07, T08, T09, T10, T11 |
| 7 | T12 |
