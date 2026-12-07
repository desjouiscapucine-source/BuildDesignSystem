# Accessibility check — MenuItem guidelines — 2026-12-07

Context: Step B184-2 (MenuItem guidelines) · Branch: component/Menu

| Result | Count |
| ------ | ----- |
| Pass | 5 |
| Fail | 0 |

**Blocking: no.** The first check found 2 failures (keyboard exit and focus order; focused tile never hidden). Fixed, with the wording chosen by the Design System Lead: Tab, Shift+Tab, Escape and the focus order are handled by the Menu, and the focused tile stays visible.

To check at the Menu stage (B167): no keyboard trap, and the panel never hides the focused tile.
