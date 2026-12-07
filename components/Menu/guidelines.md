# Menu — Guidelines

> **How and when** to use the component. For what it is, see `spec.md`.

## When to use
- To **group several actions or spaces behind a single button**, for example the workspace of the documentation site.

## When not to use
- For **a single action**: use a **Button** or an **IconButton**.
- To **navigate between the pages** of the site: use the **SideNavigation**.
- To **choose a value**: use a **Select**.
- For **more than 9 actions**: group them or rethink them; the panel has no scroll.

## Usage best practices
- **From 2 to 9 tiles**, the most used first. A menu with one tile is a button.
- **One Menu open at a time**: opening a Menu closes the other.
- **A title only when the panel needs context** (for example "Workspace"); never a title that repeats the name of the trigger.
- **The trigger stays in the same place on every page**, for example in the actions of the Header.
- **Align the panel with its trigger**: `align="right"` (default) when the trigger is at the right edge, `align="left"` when it is at the left edge.
- **Tiles**: see the **MenuItem** guidelines (one icon per tile, short label, hide rather than disable).

## Do's and don'ts
| Do | Don't |
| -- | ----- |
| Keep a short grid: 9 tiles at most, every tile visible. | Put 10 tiles or more in a panel. |
| Align the panel with its trigger (right edge for a trigger at the right edge). | Let the panel float away from its button. |
| Name the trigger with a verb: "Open workspace". | Leave the icon button with no name, or a vague one: "Menu". |

## Content guidelines
- **Title**: a short name, sentence case, no punctuation, **30 characters maximum**.
- **Trigger name** (the accessible name of the IconButton): starts with a verb, as for every IconButton ("Open workspace").
- **Tiles**: labels follow the **MenuItem** guidelines.

## Behavior
- **Open**: a click, Enter or Space on the trigger opens the panel under it (`aria-expanded="true"`), and the focus goes to the first tile.
- **Close**: a click outside the panel, Escape, or the activation of a tile closes it, and the focus goes back to the trigger.
- **Tab** closes the panel and moves to the next element of the page.
- **Narrow screen** (below tablet): the panel never leaves the screen; it slides along its trigger and keeps a margin of `--space-8` on each side, its width at most the screen width minus those margins.
- **Panel**: no scroll, the tiles are always shown in full. The panel floats in front of the page (`--z-index-dropdown`).
- **Disabled tile**: stays in the grid and reached with the arrows; it does nothing (see **MenuItem**).

## Accessibility
- **Keyboard:**
  - Enter and Space on the trigger open the panel; the focus goes to the first tile.
  - The arrow keys (up, down, left, right) move between the tiles and stop at the edges of the grid (no loop).
  - Enter and Space on a tile activate it and close the panel.
  - Escape closes the panel and the focus goes back to the trigger; Tab closes it and moves on. The keyboard is never trapped (WCAG 2.1.2).
- **Focus:** the order of the tiles is left to right, top to bottom. The outline of a tile is drawn outside the tile, on the panel surface, so the padding of the panel and the space between tiles never hide it (WCAG 2.4.7, 2.4.11).
- **Screen reader:** the trigger announces its name and its state (`aria-expanded`, with `aria-controls` pointing to the panel); the panel is a group named by its title, or by the name of the trigger when there is no title; each tile is a button announced by its label.
- **Contrast:** title `text-primary` on `background-surface`, 5.85:1; the tiles are checked in **MenuItem**.
- **Touch target:** the tiles are 104px wide, well above 24×24px (WCAG 2.5.8).

## Related components
- **MenuItem**: the tile of the grid.
- **IconButton**: the trigger.
- **Select**: to choose a value rather than run an action.

## Open questions
-
