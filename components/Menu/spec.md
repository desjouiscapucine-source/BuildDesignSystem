# Menu — Design spec

> What the component **is**. For how and when to use it, see `guidelines.md`.
> Every visual value is a **semantic design token** — never a raw value.

**Level:** molecule — a trigger button (**IconButton**, atom) and a panel holding a grid of **MenuItem** tiles (atom, B184).

## Purpose
A panel with a grid of tiles, opened by a button, like the Google apps menu. Each tile runs an action or opens a space (e.g. the workspace of the documentation site).

## Types
| Type | Purpose |
| ---- | ------- |
| Menu | The only type. A single trigger, a single panel. |

## Anatomy
1. Trigger (required) — an **IconButton** `secondary`; its icon and its accessible name are given when the Menu is used.
2. Panel (required, shown when open) — floating container under the trigger.
3. Title (optional) — a short text above the grid.
4. Grid (required) — 3 columns of **MenuItem** tiles, 9 tiles at most.

## Variants

### Variant properties
| Property | Values | Default | Description |
| -------- | ------ | ------- | ----------- |
| `align` | `right` / `left` | `right` | Which edge of the panel lines up with the trigger. |
| `title` | Text, or none | none | Optional title above the grid. |

### Combinations
- Allowed: all combinations. Forbidden: none.
- No type, no tone and no size property: the tiles make the difference.

## Content
| Text | Required | Example | Max length | Overflow |
| ---- | -------- | ------- | ---------- | -------- |
| Title | No | "Workspace" | 30 characters | Single line, cut with an ellipsis ("…") |
| Tiles | Yes | See **MenuItem** | 1 to 9 tiles | Labels follow the MenuItem spec |

## Sizes
One size only.

| Part | Size |
| ---- | ---- |
| Panel width | `--size-menu` (336px: 3 tiles of 104px, 2 gaps of 4px, 2 paddings of 8px) |
| Panel padding | `--space-8` (all sides) |
| Gap between tiles (and between title and grid) | `--space-4` |
| Corner radius | `--radius-8` |

- The panel opens under the trigger. With `align="right"` (default) its right edge lines up with the right edge of the trigger; with `align="left"`, its left edge with the left edge of the trigger.
- Below tablet (`--breakpoint-tablet`, 768px), the panel never leaves the screen: its width is at most the screen width minus 2 × `--space-8`, and it slides along its trigger so that a `--space-8` margin stays on each side.
- No scroll: the panel always shows its tiles in full (9 tiles at most).
- Stacking: `--z-index-dropdown`, in front of the page.

## States
- **Closed** — only the trigger is shown (`aria-expanded="false"`).
- **Open** — the panel is shown under the trigger (`aria-expanded="true"`).
- **Closing**: a click outside the panel, Escape, or the activation of a tile closes the panel; the focus goes back to the trigger.
- The interaction states of the trigger belong to the **IconButton**; those of a tile to the **MenuItem**.

## Design tokens
| Part | Property | Variant / state | Token |
| ---- | -------- | --------------- | ----- |
| Panel | Background | open | `--color-background-surface` |
| Panel | Shadow | open | `--shadow-dropdown` |
| Panel | Radius | open | `--radius-8` |
| Panel | Padding | open | `--space-8` |
| Panel | Gap | open | `--space-4` |
| Panel | Width | open | `--size-menu` |
| Panel | Stacking | open | `--z-index-dropdown` |
| Title | Text style | open | `label` |
| Title | Color | open | `--color-text-primary` |
| Title | Alignment | open | Aligned with the tiles (left margin = panel padding `--space-8`) |

### Contrast (WCAG 2.2 AA)
| Pair | Ratio |
| ---- | ----- |
| Title (`text-primary`) on panel (`background-surface`) | 5.85:1 ✓ |
| Tiles | See **MenuItem** |

## Open questions
-
