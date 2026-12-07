// SideNavigation design preview (stage 1) — NOT the final component code.
// Local mock of the items (B197) until the code stage. Width: --size-side-navigation.
import type { PreviewProps } from "../../../docs/src/types";

// B197: local mock of the new NavigationItem look (pill, gray items, selected tint) until the code stage updates the coded component.
function ItemMock({ icon, label, selected }: { icon: string; label: string; selected?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "var(--space-8)",
        padding: "var(--space-8)",
        borderRadius: "var(--radius-pill)",
        background: selected ? "var(--color-background-selected)" : "transparent",
        color: selected ? "var(--color-text-on-selected)" : "var(--color-text-secondary)",
        fontFamily: selected ? "var(--typography-label-family)" : "var(--typography-body-family)",
        fontSize: "var(--typography-body-size)",
        fontWeight: selected ? "var(--typography-label-weight)" : "var(--typography-body-weight)",
        lineHeight: "var(--typography-body-line-height)",
      }}
    >
      <span className="ds-icon" aria-hidden="true" style={{ fontSize: "var(--icon-size-20)", color: selected ? "var(--color-icon-on-selected)" : "var(--color-icon-secondary)" }}>
        {icon}
      </span>
      <span style={{ flex: 1, minWidth: 0, overflowWrap: "anywhere" }}>{label}</span>
    </div>
  );
}

export function Preview({ text }: PreviewProps) {
  return (
    <nav
      aria-label="Main navigation"
      style={{
        width: "var(--size-side-navigation)",
        height: "360px",
        overflowY: "auto",
        boxSizing: "border-box",
        background: "var(--preview-background)",
        border: "var(--border-width-1) solid var(--color-border-subtle)",
        padding: "var(--preview-padding)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--preview-gap)",
      }}
    >
      <ItemMock icon="dashboard" label={text} selected />
      <ItemMock icon="bar_chart" label="Reports" />
      <ItemMock icon="group" label="Customers" />
      <ItemMock icon="inventory_2" label="Products" />
      <ItemMock icon="settings" label="Settings" />
    </nav>
  );
}
