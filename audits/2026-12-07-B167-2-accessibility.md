# Accessibility check — Menu guidelines — 2026-12-07

Context: Step B167-2 (Menu guidelines) · Branch: component/Menu

| Result | Count |
| ------ | ----- |
| Pass | 5 |
| Fail | 0 |
| Not applicable | 1 |

**Blocking: no.**

Passes: keys and results given (Enter and Space, arrows without loop, Escape, Tab, no keyboard trap, WCAG 2.1.2); focus order and visible, never hidden focus (2.4.7, 2.4.11); role, name and state (trigger `aria-expanded` and `aria-controls`, panel as a group, tiles as buttons; 4.1.2); contrast pair in `contrast-pairs.json`; target size above 24×24px.

To check at the code stage: the keyboard pass, where the focus goes on open and close, 320px width (the panel is 336px: `max-width: 100%`), 200% zoom.
