# MenuItem — Guidelines

> **How and when** to use the component. For what it is, see `spec.md`.

## When to use
- Inside a **Menu** only: one MenuItem per action or space the Menu opens.

## When not to use
- **On its own**, outside a Menu: one action alone is a **Button** or an **IconButton**.
- To **go from one page to another** in the navigation: use a **NavigationItem**.
- To **choose a value**: use a **Select** and its **SelectOption**. A tile runs an action, it is not a choice.

## Usage best practices
- **Grouped by 3**: tiles sit in the 3 columns of the Menu grid.
- **9 tiles at most** in one Menu (3 rows of 3).
- **One icon per tile**: every tile has its own icon, never the same icon twice, and the icon illustrates its action.
- **Prefer hiding to disabling**: remove a tile that is not available; disable it only when the user needs to know the action exists.

## Do's and don'ts
| Do | Don't |
| -- | ----- |
| Use a short label: "Mail". | Use a long sentence: "Open the shared team inbox now". |
| Give every tile its own icon. | Put the same icon on every tile. |
| Place the tiles inside a Menu grid, 9 at most. | Use a lone tile as a button. |

## Content guidelines
- **Sentence case**: capital letter on the first word only.
- **A short noun or verb**: "Mail", "Calendar", "Open workspace" if it fits.
- **No punctuation**.
- **20 characters maximum** (see `spec.md`).

## Behavior
- A click (or Enter, or Space) on a tile **runs its action and closes the Menu**.
- **Long label**: single line, cut with an ellipsis ("…"); the full name is in the tooltip (`title`). Keep labels under 20 characters so this does not happen.
- **Disabled**: the tile cannot be activated; a click, Enter or Space does nothing. It stays announced by the screen reader.
- The arrow keys that move between tiles are handled by the Menu.

## Accessibility
- **Keyboard:** Enter and Space activate the tile. The arrow keys (up, down, left, right) move between the tiles of the grid, handled by the Menu. The focus order (left to right, top to bottom), Tab and Shift+Tab, and Escape to leave the grid are also handled by the Menu, so the keyboard never gets trapped.
- **Focus:** the outline `--border-width-2` solid `--color-border-focus` is drawn outside the tile, on the Menu surface. The focused tile always stays visible: the Menu panel never hides it.
- **Screen reader:** the accessible name is the label, announced as "Mail, button"; the icon is hidden (`aria-hidden`). A disabled tile is announced as unavailable (`aria-disabled`).
- **Contrast:** label and icon in white on the brand background, 6.10:1 (checked in the spec); the disabled state is exempt.
- **Touch target:** the whole tile, well above 24×24px (WCAG 2.5.8).

## Related components
- **Menu** (not in the design system yet, B167): the parent that holds the grid of tiles.

## Open questions
-
