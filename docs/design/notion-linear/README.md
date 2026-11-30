# Notion-Linear design sources

These files are copied from two Claude Design artifacts on 2026-11-30, so the T tasks can work without the artifacts. They are reference only: the app never loads them.

| Path | Copied from |
|---|---|
| `system/` | [Notion-Linear-Tailwind](https://claude.ai/artifact/GzAfweMKL6E8btKg9U594X): `README.md` (the system's brand book), `tokens.json`, `tailwind.css` (Tailwind v4 `@theme` plus 8 palette themes), `components/<Name>.md` (each component's guidelines and Tailwind class recipes), and `components/bundle.js` (icons, plus status and priority SVGs) |
| `screens/` | [Tracklite R1 screens](https://claude.ai/artifact/QJBNZuugqUEh8evascWtGX): one `<Screen>--<State>.dc.html` per artboard, `canvas.json` (the board titles and layout) and `tracklite.css` (the compiled Tailwind CSS the artboards use) |

To view an artboard, open the screens artifact. The `.dc.html` files need the Design runtime (`support.js`), which isn't copied here. To read one, search its markup for the Tailwind classes; the `<symbol>` block at the top is the icon sprite.

## Read these with care

- **The spec wins.** [`../notion-linear-plan.md`](../notion-linear-plan.md) lists where the artboards contradict the spec and what was decided (C22–C44, plus C1–C21). An artboard's copy or behaviour that a **Spec** decision covers is not built.
- **Tokens: start from `system/tailwind.css`, then add what the screens add.** The screens' `tracklite.css` adds `--status-review` and `--label-red-bg`/`--label-red-ink`, which the system lacks and the spec needs (REQ-017, REQ-021). Take their values from there.
- **The system's README describes more than R1.** It mentions a ⌘K palette, keyboard shortcuts, a "Todo" status, saved views, notification preferences and the website type scale. None is in R1 (spec §3, REQ-017), so ignore those parts.
- **Fonts.** The files load fonts from Google Fonts. The app loads Geist through `next/font` instead (C24), since the CSP allows only `'self'`.
- **Phone artboards** (`*--Phone.dc.html`, `*-phone.dc.html`) are the same responsive markup drawn at 390px. The `sm:`, `md:` and `lg:` classes carry the phone layout.
