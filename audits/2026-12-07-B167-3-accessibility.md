# Accessibility check — Menu code — 2026-12-07

Context: Step B167-3 (Menu code), code stage · Branch: component/Menu

| Result | Count |
| ------ | ----- |
| Pass | 11 |
| Fail | 0 |
| Not applicable | 1 |

**Blocking: no.**

Passes: keyboard as in the guidelines (Enter and Space open and focus the first tile, arrows by 3 columns without loop, Escape and tile activation return the focus to the trigger, Tab and Shift+Tab leave the panel, no keyboard trap), role, name and state (`aria-expanded`, `aria-controls`, group named by the title or the trigger), visible focus not clipped, targets above 24×24px, native states, motion with tokens, reflow at 320px.

Found while checking in the browser, and fixed with the Design System Lead (2026-12-07): at 320px the panel left the screen (left edge at -41px). Below tablet (768px) the panel now slides along its trigger and keeps a `--space-8` margin on each side (measured: left 8, right 312, width 304); spec and guidelines updated.

Accepted: `100vw` as a structural literal (token matter). To check by hand: 200% text zoom (a long label is cut with an ellipsis; the full name is in the tooltip), a trigger at either screen edge, a screen reader.
