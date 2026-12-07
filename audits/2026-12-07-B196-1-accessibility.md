# Accessibility check — Header design — 2026-12-07

Context: Step B196-1 (Header design), design stage, version 1.1 planned · Branch: component/Header

| Result | Count |
| ------ | ----- |
| Pass | 5 |
| Fail | 0 |
| Not applicable | 0 |

**Blocking: no.** No failure, no accepted exception.

## Passes
- **Contrast** (WCAG 1.4.3, 1.4.11): every pair of the Header is in `contrast-pairs.json` and passes: brand name `text.primary` on `background.page` (4.5), focus outline `border.focus` on `background.page` (3), IconButtons and TextInput pairs. The bottom border is decorative; the Header and the page share the same background.
- **Target size** (2.5.8): IconButton 36×36px, TextInput about 39px high, brand link 24px high (minimum).
- **Focus visible** (2.4.7): brand link outline `--border-width-2` in `--color-border-focus`; IconButton and TextInput keep their own focus.
- **Names and structure** (4.1.2, 2.5.3): `<header>`; brand link "<name>, home" (the logo, when present, is decorative); burger "Open navigation" / "Close navigation" with `aria-expanded` and `aria-controls`; search named by its placeholder; Dividers decorative; every IconButton named.
- **States and text size** (1.4.4): no state on the bar; the brand text uses `heading-5` in rem, with or without a logo.

## Observations (decided by the Design System Lead on 2026-12-07)
1. Search hidden below 768px without a logo: no other way to search on a phone. Accepted for now; reaching it is decided later (SideNavigation B197 or Menu B167). Kept in the spec Open questions.
2. Width at 320px without a logo (WCAG 1.4.10): about 340px counted, the bar may overflow. To check in the browser at the code stage.
3. The clock (Information) uses site styling: the site's responsibility (spec).
4. The sticky Header can hide a focused element (2.4.11): checked at the guidelines and code stages.
