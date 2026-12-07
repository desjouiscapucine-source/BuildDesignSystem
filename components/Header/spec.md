# Header — Design spec

> What the component **is**. For how and when to use it, see `guidelines.md`.
> Every visual value is a **semantic design token** — never a raw value.

## Purpose
The top bar of a page: it shows the brand, the search and the actions available on every page, and gives access to the navigation below desktop.

## Types
A single type: the bar.

## Anatomy
1. Burger (required below desktop, absent on desktop) — an IconButton `primary` that opens and closes the side navigation.
2. Brand (required) — the name, with an optional logo before it, one link to the landing page.
3. Divider after the brand (Divider, vertical).
4. Search (optional) — a TextInput of type `search`.
5. Information (optional) — a content of the site (e.g. the time-spent clock), with its own look.
6. Divider before the actions (Divider, vertical).
7. Actions (optional) — IconButtons, from left to right: the Workspace button (`primary`; it will open a Menu of widgets, e.g. the UX playground; B167), the other transverse actions and the log in / log out button, always last (`tertiary`; one button, its icon changes with the state).

The spaces links are not in the Header: the brand leads to the landing page, where the space is chosen.

## Variants

### Variant properties
None: the Header has a single look.

### Combinations
- Allowed: every optional part can be present or absent, and the brand can have a logo or not (the name alone).
- Forbidden: none.

## Content
| Text | Required | Example | Max length | Overflow |
| ---- | -------- | ------- | ---------- | -------- |
| Brand name | Yes | BuildDesignSystem | One line | Not cut: the name never wraps (one line) |
| Logo | No | An image, decorative | — | — |
| Search placeholder | If the search is present | Search pages | One line | Cut with an ellipsis (TextInput) |
| Information | No | Time spent building 00:00:00 | One line | Hidden below desktop |
| Action labels (accessible names) | Yes, one per IconButton | Open workspace, Log in | — | Not visible (icon only) |

## Props
| Prop | Description | Required |
| ---- | ----------- | -------- |
| `brand` | `{ logo?, name, href }`: the name, the destination of the link and, optionally, the logo image | Yes |
| `menuOpen` | State of the burger (open or closed) | Yes |
| `onMenuClick` | What the burger does when it is pressed | Yes |
| `menuControls` | The id of the side navigation the burger opens (`aria-controls`) | No |
| `search` | The search field | No |
| `info` | The content of the site shown next to the search | No |
| `actions` | The list of IconButtons, with no fixed limit | No |

## Sizes
One size.

| Part | Dimension | Token |
| ---- | --------- | ----- |
| Header | Height | `--size-header` |
| Logo (when present) | Width and height | `--size-logo` |
| Search field | Width on desktop | `--size-search-field` |
| Divider | Height | `--space-32` |
| Padding (horizontal) | Desktop · below desktop | `--space-24` · `--space-16` |
| Gap between the parts | Desktop · below desktop | `--space-16` · `--space-8` |

## Responsive
- Below desktop (1024px, `--breakpoint-desktop`): the burger appears at the left, the information is hidden with its Divider, the search takes the remaining width, the padding and the gap are smaller (table above).
- Below tablet (768px, `--breakpoint-tablet`), **with a logo**: the brand name is hidden, the logo stays, and the search keeps showing (unchanged from version 1.0).
- Below tablet (768px, `--breakpoint-tablet`), **without a logo**: the brand name stays on every screen size (it is the whole brand) and the search is hidden, with the Divider that comes before it, so the burger, the name and the actions fit on a phone (down to 320px). The name then uses the text style `heading-6` (16px) instead of `heading-5` (20px).
- A Divider disappears with the part it separates; the Divider before the actions stays.

## Position
The Header is fixed at the top of the page while the content scrolls (`position: sticky`), above the content: `--z-index-sticky`.

## States
None on the bar itself. The IconButtons and the TextInput keep their own states.

The brand is a link of the Header (the logo and the name, without underline; the Link component does not fit, it is text only and always underlined). Its states:
- Focus: a visible outline, `--border-width-2` in `--color-border-focus`, around the logo (when present) and the name (the pair `border.focus` on `background.page` is checked in `contrast-pairs.json`).
- Hover, pressed: not defined (no state layer on the brand).

## Accessibility
- A `<header>` element.
- The brand link, focusable with the keyboard (Enter follows it), has the accessible name "<name>, home"; the logo, when present, is decorative (empty alternative text).
- The burger has the accessible name "Open navigation" / "Close navigation", and the attributes `aria-expanded` and `aria-controls`.
- The search field is named by its placeholder (the TextInput gives it an `aria-label`), e.g. "Search pages".
- The Dividers are decorative (hidden from screen readers).
- The bottom border only separates the bar from the content: it is decorative, no contrast requirement (WCAG 1.4.11). The bar has the same background as the page.
- The Information is a content of the site: the site makes it meet WCAG 2.2 AA (contrast 4.5:1 for text); the Header only sets its place.
- Every IconButton has an accessible name; the log in / log out button names the action it does.

## Design tokens
| Part | Property | Variant / state | Token |
| ---- | -------- | --------------- | ----- |
| Header | Background | all | `--color-background-page` |
| Header | Bottom border color | all | `--color-border-default` |
| Header | Bottom border width | all | `--border-width-1` |
| Header | Height | all | `--size-header` |
| Header | Horizontal padding | desktop | `--space-24` |
| Header | Horizontal padding | below desktop | `--space-16` |
| Header | Gap between the parts | desktop | `--space-16` |
| Header | Gap between the parts | below desktop | `--space-8` |
| Header | Stacking order | all | `--z-index-sticky` |
| Brand | Text color | all | `--color-text-primary` |
| Brand | Text style | tablet and above (below tablet with a logo, the name is hidden) | `heading-5` (`--typography-heading-5-*`) |
| Brand | Text style | below tablet, without a logo | `heading-6` (`--typography-heading-6-*`) |
| Brand | Link minimum height | all | `--space-24` |
| Brand | Focus outline width | focus | `--border-width-2` |
| Brand | Focus outline color | focus | `--color-border-focus` |
| Logo (when present) | Size | all | `--size-logo` |
| Search | Width | desktop | `--size-search-field` |
| Divider | Height | all | `--space-32` |

## Open questions
- **Search on a phone, without a logo**: the search is hidden below tablet and the Header offers no other way to search there. Accepted for now (decided 2026-12-07); how to reach the search on a phone is decided later, e.g. with the SideNavigation (B197) or the Menu (B167).
- **Width at 320px, without a logo**: measured at the code stage, the bar overflowed by 34px with `heading-5`; the Design System Lead chose a smaller name below tablet, the new text style `heading-6` (16px, same family, weight and line height as `heading-5`), 2026-12-07.
- The Menu (B167) is not in the design system yet: the Workspace button does not open anything until it exists.
- The chatbot (B105): where it opens is decided with the Chatbot component.
