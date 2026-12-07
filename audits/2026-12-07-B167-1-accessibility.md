# Accessibility check — Menu design and token size.menu — 2026-12-07

Context: Step B167-1 (Menu), design stage · Branch: component/Menu

| Result | Count |
| ------ | ----- |
| Pass | 5 |
| Fail | 0 |
| Not applicable | 4 |

**Blocking: no.** `npm run tokens`: 70/70 contrast pairs pass.

Passes: the title pair (`text-primary` on `background-surface`) is in `contrast-pairs.json`; targets above 24×24px (tiles 104px wide); focus visible (the Menu adds no focusable element, trigger and tiles keep their outlines); interaction states delegated to IconButton and MenuItem; text sizes in rem. `size.menu` (336px) is a layout size: no accessibility criterion applies; the panel uses `max-width: 100%` and no fixed height.

To detail in the guidelines and the code: the keys (arrows, Tab, Escape), the focus on opening and the roles (trigger `aria-expanded`, panel, tiles), no keyboard trap; at the code stage, the MenuItem focus outline (same color as the tile) is visible only outside the tile, so the panel padding and the gap must not clip it.
