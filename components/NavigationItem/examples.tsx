// Live examples shown in the Examples tab of the documentation site.
// The item sits on the white page background: each example is shown on it, with a hairline.
import type { ReactNode } from "react";
import type { Example } from "../../docs/src/types";
import { NavigationItem } from "./NavigationItem";

function OnPage({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        background: "var(--color-background-page)",
        border: "var(--border-width-1) solid var(--color-border-subtle)",
        padding: "var(--space-8)",
        borderRadius: "var(--radius-8)",
        width: "240px",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-8)",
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
      <OnPage>
        <NavigationItem icon="bar_chart" href="#/components/navigationitem">
          Reports
        </NavigationItem>
      </OnPage>
    ),
  },
  {
    title: "Selected",
    description: "The item of the page displayed (announced with aria-current=\"page\").",
    render: () => (
      <OnPage>
        <NavigationItem icon="dashboard" href="#/components/navigationitem" selected>
          Dashboard
        </NavigationItem>
      </OnPage>
    ),
  },
  {
    title: "Disabled",
    description: "To avoid: prefer hiding the item. Not reachable with Tab.",
    render: () => (
      <OnPage>
        <NavigationItem icon="payments" href="#/components/navigationitem" disabled>
          Billing
        </NavigationItem>
      </OnPage>
    ),
  },
  {
    title: "In a navigation",
    description: "One selected item, --space-8 between items.",
    render: () => (
      <OnPage>
        <NavigationItem icon="dashboard" href="#/components/navigationitem" selected>
          Dashboard
        </NavigationItem>
        <NavigationItem icon="bar_chart" href="#/components/navigationitem">
          Reports
        </NavigationItem>
        <NavigationItem icon="group" href="#/components/navigationitem">
          Customers
        </NavigationItem>
        <NavigationItem icon="settings" href="#/components/navigationitem">
          Settings
        </NavigationItem>
      </OnPage>
    ),
  },
  {
    title: "Parent",
    description: "Opens and closes its children (arrow on the right). Closed by default. Children have no leading icon.",
    render: () => (
      <OnPage>
        <NavigationItem icon="folder" label="Projects">
          <NavigationItem href="#/components/navigationitem">Project A</NavigationItem>
          <NavigationItem href="#/components/navigationitem">Project B</NavigationItem>
        </NavigationItem>
      </OnPage>
    ),
  },
  {
    title: "Parent with a selected child",
    description: "Open when the page displayed is one of its children. Close it: the parent takes the selected look.",
    render: () => (
      <OnPage>
        <NavigationItem icon="folder" label="Projects">
          <NavigationItem href="#/components/navigationitem" selected>
            Project A
          </NavigationItem>
          <NavigationItem href="#/components/navigationitem">Project B</NavigationItem>
        </NavigationItem>
      </OnPage>
    ),
  },
  {
    title: "Nested parents",
    description: "A child can itself be a parent: --space-16 more indent per level. 3 levels maximum recommended.",
    render: () => (
      <OnPage>
        <NavigationItem icon="dashboard" href="#/components/navigationitem">
          Dashboard
        </NavigationItem>
        <NavigationItem icon="folder" label="Projects">
          <NavigationItem label="Project A">
            <NavigationItem href="#/components/navigationitem" selected>
              Tasks
            </NavigationItem>
            <NavigationItem href="#/components/navigationitem">Documents</NavigationItem>
          </NavigationItem>
          <NavigationItem href="#/components/navigationitem">Project B</NavigationItem>
        </NavigationItem>
        <NavigationItem icon="settings" href="#/components/navigationitem">
          Settings
        </NavigationItem>
      </OnPage>
    ),
  },
  {
    title: "Content",
    description: "A 20-character label, and a longer label that wraps (icon aligned with the first line).",
    render: () => (
      <OnPage>
        <NavigationItem icon="inventory_2" href="#/components/navigationitem">
          Product catalog list
        </NavigationItem>
        <NavigationItem icon="inventory_2" href="#/components/navigationitem">
          Product catalog and inventory management
        </NavigationItem>
      </OnPage>
    ),
  },
];
