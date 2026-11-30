# Palettes

Four colour palettes, each with a light and a dark theme. Pick one per install; switch the page's theme to see every component in it.

**Consumer provides:** the chosen palette as `data-theme` on `<html>`: `light` / `dark` (Iris), `lagoon-light` / `lagoon-dark`, `berry-light` / `berry-dark`, `graphite-light` / `graphite-dark`. Follow the OS setting to choose between light and dark.

- **Iris** (default): warm neutrals, `accent` #5645d4. The source brand's purple.
- **Lagoon**: cool slate neutrals, `accent` #0f7c78 teal. Quiet and technical; suits engineering teams.
- **Berry**: cream neutrals, `accent` #a02e6d. Warmest; closest to the source's pastel cards.
- **Graphite**: Iris neutrals, near-black `accent`. Colour comes only from status, priority and labels; Done turns green so finished work still stands out.
- What changes per palette: `accent`, `accent-pressed`, `accent-text`, `accent-soft`, `on-accent` (Graphite dark only), `status-done`, `focus-ring`, and for Lagoon and Berry the neutrals (`bg-sidebar`, `bg-subtle`, `bg-hover`, `line*`, `control-border`; Lagoon also its greys). Status, priority, label, danger, link and website colours are shared.
- Every palette passes the same checks: text 4.5:1 and icons, controls and the focus ring 3:1 on the grounds each token's note names, in light and dark.
- Don't mix palettes on one screen, and don't let users pick a custom hex: the four are tuned together.

## Tailwind classes

- **Choose a palette:** `<html data-theme="light|dark|lagoon-light|lagoon-dark|berry-light|berry-dark|graphite-light|graphite-dark">`
- **Swatch utilities:** `bg-accent bg-accent-soft bg-sidebar bg-hover bg-line bg-ink`
