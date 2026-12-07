// Live examples shown in the Examples tab of the documentation site.
// The panel floats under its trigger: each example reserves the room it needs (the page is not clipped).
import type { ReactNode } from "react";
import type { Example } from "../../docs/src/types";
import { MenuItem } from "../MenuItem/MenuItem";
import { Menu } from "./Menu";

function Stage({ children, align = "right" }: { children: ReactNode; align?: "right" | "left" }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: align === "right" ? "flex-end" : "flex-start", width: "100%", maxWidth: "400px", minHeight: "320px" }}>
      {children}
    </div>
  );
}

const tiles = (
  <>
    <MenuItem icon="mail">Mail</MenuItem>
    <MenuItem icon="calendar_month">Calendar</MenuItem>
    <MenuItem icon="folder">Files</MenuItem>
    <MenuItem icon="chat">Chat</MenuItem>
    <MenuItem icon="settings">Settings</MenuItem>
    <MenuItem icon="archive" disabled>
      Archive
    </MenuItem>
  </>
);

export const examples: Example[] = [
  {
    title: "Closed",
    description: "Only the trigger (an IconButton secondary) is shown. Click, Enter or Space opens the panel.",
    render: () => (
      <Stage>
        <Menu icon="apps" label="Open workspace">
          {tiles}
        </Menu>
      </Stage>
    ),
  },
  {
    title: "Open, aligned right",
    description: "The default: the right edge of the panel lines up with the trigger. 3 columns, 9 tiles at most.",
    render: () => (
      <Stage>
        <Menu icon="apps" label="Open workspace" defaultOpen>
          {tiles}
        </Menu>
      </Stage>
    ),
  },
  {
    title: "Open, aligned left",
    description: "`align=\"left\"`: the left edge of the panel lines up with the trigger.",
    render: () => (
      <Stage align="left">
        <Menu icon="apps" label="Open workspace" align="left" defaultOpen>
          {tiles}
        </Menu>
      </Stage>
    ),
  },
  {
    title: "With a title",
    description: "A short title above the grid, only when the panel needs context.",
    render: () => (
      <Stage>
        <Menu icon="apps" label="Open workspace" title="Workspace" defaultOpen>
          {tiles}
        </Menu>
      </Stage>
    ),
  },
];
