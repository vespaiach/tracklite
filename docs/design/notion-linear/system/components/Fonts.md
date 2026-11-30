# Fonts

Four type options, compared side by side at app density: a 18px title, 13px issue rows, mono IDs, a small button and a figure line (`0123456789 Il1 O0`) to check ambiguous glyphs.

| Option | `data-font` | Sans | Mono | Character |
|---|---|---|---|---|
| Inter (default) | none | Inter | JetBrains Mono | The most familiar UI face. Tall x-height, very legible at 13px. |
| **Geist** (top pick) | `geist` | Geist | Geist Mono | Crisp and tight, made for interfaces. Sans and mono share one design. |
| IBM Plex | `plex` | IBM Plex Sans | IBM Plex Mono | Technical, a little narrower than Inter, more personality. The most readable mono. |
| Figtree | `figtree` | Figtree | JetBrains Mono | Rounder and friendlier. Fits if the website leads the brand voice. |

All four are free on Google Fonts (SIL Open Font License) with 400, 500 and 600 weights, which is everything the type scale uses.

## Usage

Set the font once on the root element. `font-sans` and `font-mono` follow it, so no component changes:

```html
<html data-theme="light" data-font="geist">
```

`data-font` and `data-theme` are independent, so any font works with any palette. Sizes, line heights and weights stay the same across fonts. Inter sets the widest of the four, so the others fit a few more characters before a row truncates.

When you settle on one, trim the Google Fonts `@import` at the top of `tailwind.css` to that family only, and either keep the `data-font` attribute or move its `--font-sans` / `--font-mono` values into `@theme`.

## Tailwind classes

- **Choose a font:** `<html data-font="geist|plex|figtree"> (no attribute = Inter)`
- **Load:** `Google Fonts: keep only the family you ship in the @import at the top of tailwind.css`
- **Utilities:** `font-sans font-mono (both follow data-font)`
