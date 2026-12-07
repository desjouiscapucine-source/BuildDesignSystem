// Playground tab of the documentation site: the Menu live, with a control per prop.
import { definePlayground, jsx } from "../../docs/src/playground";
import { MenuItem } from "../MenuItem/MenuItem";
import { Menu } from "./Menu";

export const playground = definePlayground({
  minHeight: 360,
  controls: {
    icon: { type: "icon", default: "apps", description: "The icon of the trigger: a Material Symbols name, decorative." },
    label: { type: "text", default: "Open workspace", description: "The accessible name of the trigger: starts with a verb." },
    title: { type: "text", default: "", description: "Optional title above the grid: sentence case, no punctuation, 30 characters maximum." },
    align: { type: "select", options: ["right", "left"], default: "right", description: "Which edge of the panel lines up with the trigger." },
  },
  render: ({ icon, label, title, align }) => (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: align === "left" ? "flex-start" : "flex-end", padding: "var(--space-16)" }}>
      <Menu key={`${align}-${title}`} icon={icon || "apps"} label={label} title={title || undefined} align={align} defaultOpen>
        <MenuItem icon="mail">Mail</MenuItem>
        <MenuItem icon="calendar_month">Calendar</MenuItem>
        <MenuItem icon="folder">Files</MenuItem>
        <MenuItem icon="chat">Chat</MenuItem>
        <MenuItem icon="settings">Settings</MenuItem>
        <MenuItem icon="archive" disabled>
          Archive
        </MenuItem>
      </Menu>
    </div>
  ),
  code: ({ icon, label, title, align }) => jsx("Menu", { icon, label, title, align: align === "right" ? "" : align }, "{/* MenuItem tiles */}"),
});
