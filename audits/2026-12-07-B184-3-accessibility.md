# Accessibility check — MenuItem code — 2026-12-07

Context: Step B184-3 (MenuItem code), code stage · Branch: component/Menu

| Result | Count |
| ------ | ----- |
| Pass | 8 |
| Fail | 0 |
| Not applicable | 2 |

**Blocking: no.**

Passes: native `<button>` (Enter and Space), accessible name = visible label, no keyboard trap, icon `aria-hidden`, disabled with `aria-disabled` (stays focusable and announced), visible focus outline outside the tile, target size (tile 90px high), motion and sizes with tokens.

Measured in the browser: tile 90px high, 12px label, 32px icon, 16px / 8px padding, white on brand, disabled tile focusable and a click does nothing, ellipsis on a long label, no console error.

To confirm at the Menu stage (B167): arrow keys, focus order and Escape; the focus outline is not clipped by the panel; the 3-column grid at 320px and at 200% zoom.
