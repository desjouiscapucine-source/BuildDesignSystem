# Accessibility check — Header guidelines — 2026-12-07

Context: Step B196-2 (Header guidelines), guidelines stage · Branch: component/Header

| Result | Count |
| ------ | ----- |
| Pass | 4 |
| Fail | 2 (both minor, fixed before approval) |
| Not applicable | 0 |

**Blocking: no** once the two failures were fixed. No accepted exception for a failure.

## Failures (fixed)
1. Screen reader (4.1.2, 1.1.1): the guidelines did not say that the logo, when present, is decorative (empty alternative text), as the spec does. Fixed: added to the Screen reader line.
2. Contrast pairs: the guidelines named no pair. Fixed: the Contrast line names the brand name (`text.primary` on `background.page`, 4.5:1) and the brand focus outline (`border.focus` on `background.page`, 3:1), both in `contrast-pairs.json`.
The fixes copy the spec; the agent was not run a second time.

## Passes
- Keyboard and no trap (2.1.2): Tab order, Enter on the brand, Enter or Space on the burger and actions, Tab and Shift+Tab leave the Header.
- Focus order, visible focus, focused element not hidden by the fixed Header (2.4.7, 2.4.11): outline `--border-width-2` in `--color-border-focus` around the logo (when present) and the name; `scroll-padding-top` = `--size-header`.
- Screen reader (4.1.2, 2.5.3): `<header>`, brand link "<name>, home", burger name and `aria-expanded` / `aria-controls`, search named by its placeholder, icon buttons named, Dividers hidden; all match the spec.
- Target size (2.5.8): icon buttons 36px, brand link 32px with a logo and 24px without (measured in the browser: 32px with the logo; 24px = line height of the name), at least 24×24px in both cases.

## Accepted by the Design System Lead (2026-12-07)
Without a logo, the search is hidden below 768px and has no other way in on a phone for now (spec and guidelines Open questions).

## To check in the browser at the code stage
Brand link height with and without a logo; Header at 320px without a logo; Tab order skips the hidden search; `scroll-padding-top`; 200% zoom.
