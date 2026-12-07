// Live examples shown in the Examples tab of the documentation site.
// The tile sits on the Menu panel: each example is shown in a 3-column grid.
import type { ReactNode } from "react";
import type { Example } from "../../docs/src/types";
import { MenuItem } from "./MenuItem";

function Panel({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        background: "var(--color-background-surface)",
        padding: "var(--space-8)",
        borderRadius: "var(--radius-8)",
        width: "320px",
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: "var(--space-4)",
      }}
    >
      {children}
    </div>
  );
}

export const examples: Example[] = [
  {
    title: "Default",
    render: () => (
      <Panel>
        <MenuItem icon="mail">Mail</MenuItem>
      </Panel>
    ),
  },
  {
    title: "Disabled",
    description: "To avoid: prefer hiding the tile. It stays focusable and announced, and does nothing.",
    render: () => (
      <Panel>
        <MenuItem icon="mail" disabled>
          Mail
        </MenuItem>
      </Panel>
    ),
  },
  {
    title: "In a Menu grid",
    description: "Tiles are grouped by 3, with 9 tiles at most. Each tile has its own icon. The space between tiles belongs to the Menu.",
    render: () => (
      <Panel>
        <MenuItem icon="mail">Mail</MenuItem>
        <MenuItem icon="calendar_month">Calendar</MenuItem>
        <MenuItem icon="folder">Files</MenuItem>
        <MenuItem icon="chat">Chat</MenuItem>
        <MenuItem icon="settings">Settings</MenuItem>
        <MenuItem icon="archive" disabled>
          Archive
        </MenuItem>
      </Panel>
    ),
  },
  {
    title: "Long label",
    description: "Single line, cut with an ellipsis, the full name in the tooltip. Keep labels under 20 characters.",
    render: () => (
      <Panel>
        <MenuItem icon="mail">Open the shared team inbox now</MenuItem>
        <MenuItem icon="calendar_month">Calendar</MenuItem>
        <MenuItem icon="folder">Files</MenuItem>
      </Panel>
    ),
  },
];
