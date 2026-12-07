// Menu design preview (stage 1) — NOT the final component code.
// The open panel: an optional title above a 3-column grid of MenuItem tiles.
// Every value of the panel is a --preview-<slot> variable; the width is the token size.menu.
import type { PreviewProps } from "../../../docs/src/types";
import { MenuItem } from "../../MenuItem/MenuItem";

export function Preview({ text }: PreviewProps) {
  return (
    <div
      style={{
        width: "var(--size-menu)",
        maxWidth: "100%",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: "var(--preview-gap)",
        padding: "var(--preview-padding)",
        borderRadius: "var(--preview-radius)",
        background: "var(--preview-background)",
        boxShadow: "var(--preview-shadow)",
      }}
    >
      {text && (
        <p
          style={{
            margin: 0,
            padding: "0 var(--preview-padding)",
            color: "var(--preview-title-color)",
            fontFamily: "var(--preview-title-family)",
            fontSize: "var(--preview-title-size)",
            fontWeight: "var(--preview-title-weight)",
            lineHeight: "var(--preview-title-line-height)",
          }}
        >
          {text}
        </p>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "var(--preview-gap)" }}>
        <MenuItem icon="mail">Mail</MenuItem>
        <MenuItem icon="calendar_month">Calendar</MenuItem>
        <MenuItem icon="folder">Files</MenuItem>
        <MenuItem icon="chat">Chat</MenuItem>
        <MenuItem icon="settings">Settings</MenuItem>
        <MenuItem icon="archive" disabled>
          Archive
        </MenuItem>
      </div>
    </div>
  );
}
