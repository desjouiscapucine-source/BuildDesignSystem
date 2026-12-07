# Accessibility check — Header code — 2026-12-07

Context: Step B196-3 (Header code), code stage · Branch: component/Header

| Result | Count |
| ------ | ----- |
| Pass | 12 |
| Fail | 1 (accepted as an exception) |
| Not applicable | 3 |

**Blocking: no.** The failure is accepted by the Design System Lead (below).

## Accepted exception (Design System Lead, 2026-12-07)
- **WCAG 1.4.12 (text spacing), Header without a logo at 320px.** With the text spacing of the criterion (line height 1.5, letter spacing 0.12em, word spacing 0.16em), the name grows from 158px to 190px and the actions overflow by 27px on the right. It only concerns a reader who forces the text spacing, on a 320px screen: from 360px the bar fits. Options considered: cut the name with an ellipsis (contradicts "never cut"), wrap the name (impossible, it is one word). Accepted as it is.

## Passes
- `<header>` (banner landmark); the brand link is named "<name>, home" (contains the visible name, 2.5.3); the logo is decorative (`alt=""`).
- Burger: name, `aria-expanded`, `aria-controls`; Dividers decorative.
- Keyboard and focus order follow the DOM order, no trap; without a logo below 768px the search is `display: none`, so Tab skips it (focusable elements listed in the browser: burger, brand, Workspace, log in).
- Visible focus: `--border-width-2` solid `--color-border-focus`, offset 2px. The page sets `scroll-padding-top` to `--size-header` (2.4.11).
- Contrast: `text.primary` on `background.page` (4.5), `border.focus` on `background.page` (3), both in `contrast-pairs.json`; the bottom border and Dividers are decorative.
- Target size (2.5.8): brand link `min-height: var(--space-24)`, measured 24×158px at 320px; icon buttons 36px.
- Text sizes in rem (`heading-6` = 1rem); no motion in the Header.
- Reflow at 320px (1.4.10): measured clientWidth 320, scrollWidth 320, no horizontal scroll; 375px fits; at 800px the name is `heading-5` and the search shows.

## Measured in the browser
- 320px without a logo: fits (brand 24px high, 158px wide, `heading-6` 16px); 800px: `heading-5` 20px.
- Not tested for real: keyboard walk-through, 200% zoom, screen reader (checked by the Design System Lead).
