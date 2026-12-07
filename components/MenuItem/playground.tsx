// Playground tab of the documentation site: the tile live, with a control per prop.
// The tile sits on the Menu panel, as in its examples.
import { definePlayground, jsx } from "../../docs/src/playground";
import { MenuItem } from "./MenuItem";

export const playground = definePlayground({
  controls: {
    children: { type: "text", default: "Mail", description: "The label: sentence case, no punctuation, 20 characters maximum." },
    icon: { type: "icon", default: "mail", description: "The icon above the label: a Material Symbols name, decorative. Required." },
    disabled: { type: "boolean", default: false, description: "The action is shown but cannot be activated (to avoid: prefer hiding the tile)." },
  },
  render: ({ children, icon, disabled }) => (
    <div
      style={{
        background: "var(--color-background-surface)",
        padding: "var(--space-8)",
        borderRadius: "var(--radius-8)",
        width: "120px",
      }}
    >
      <MenuItem icon={icon || "mail"} disabled={disabled}>
        {children}
      </MenuItem>
    </div>
  ),
  code: ({ children, icon, disabled }) => jsx("MenuItem", { icon, disabled }, children),
});
