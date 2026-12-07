---
name: navigation
description: Navigation structure of the site — the navigation levels (Level 0 landing page to Level 4 component pages), where each page sits, and the navigation principles (logo, breadcrumb, depth and modals, anchors and timeline inside a page). Use whenever a page or a space is added, moved or removed, when the side navigation or the landing page changes, when a link goes deeper than Level 3, or when the logo, a breadcrumb, a modal or in-page navigation is built.
---

# Navigation

Approved by the Design System Lead on 2026-10-27. Shown on the **Navigation structure** page of the documentation site (`/docs/#/navigation`, `docs/src/pages/NavigationPage.tsx`).

The site follows this structure since B087 (2026-10-27), has the breadcrumb since B091 (2026-10-28), and opens the Backlog tickets in a modal since B114 (2026-10-29). Built from `docs/src/structure.ts`, which drives the header, the side navigation and the search.

## 1. Levels

Talk about the navigation in levels. **Level 0** is the landing page.

| Level | Content |
| ----- | ------- |
| **Level 0** | Landing page |
| **Level 1** | Spaces: Design system, Portfolio |
| **Level 2** | Sections of a space: Overview, Governance, Foundations, Components (Design system); Portfolio, Prototypes, Projects (Portfolio) |
| **Level 3** | Pages of a section (e.g. one prototype), or categories of components |
| **Level 4** | Component pages only |

## 2. Structure

```
Level 0   Landing page
Level 1   ├── Design system               → opens on Overview
Level 2   │   ├── Overview                (content: Description + Summary)
Level 2   │   ├── Governance
Level 3   │   │   ├── Backlog             (a ticket opens in a modal)
Level 3   │   │   ├── How to use skills
Level 3   │   │   ├── Agents
Level 3   │   │   ├── Git workflow        (organization diagram, link to the git-workflow skill)
Level 3   │   │   ├── Branches            (every branch, its conversation, the next release)
Level 3   │   │   ├── Changelog           (every version of every component)
Level 3   │   │   ├── Navigation structure
Level 3   │   │   └── Release planning    (the tickets of each release)
Level 2   │   ├── Foundations             (one page per category)
Level 3   │   │   └── Color · Typography · Spacing · Radius · Border width · Shadows · Motion
          │   │       Opacity · Size · Breakpoints · Layout grid · Z-index · Icons
Level 2   │   ├── Components              (one category per Atomic Design level)
Level 3   │   │   ├── Atoms · Molecules · Organisms · Templates · Pages
Level 4   │   │   └── one page per component, with its tabs
Level 1   └── Portfolio                   → opens on Portfolio
Level 2       ├── Portfolio               (experience, skills and education)
Level 2       ├── Prototypes
Level 3       │   └── one page per prototype
Level 2       └── Projects
Level 3           └── one page per project     (sections: User journey, then User flow, Prototype)
```

- Overview: Description and Summary are the **content** of the page, not navigation levels.
- Components: each category lists the components of its level (`level` in `meta.json`, see `component-structure`).

## 3. Navigation principles

| Principle | Rule |
| --------- | ---- |
| **Back to Level 0** | The site logo goes back to the landing page, from every level. |
| **Go back** | A breadcrumb shows where the page sits in the structure and goes back to any level above it. |
| **Depth** | Level 3 is the deepest level, except component pages (Level 4). The detail of a Level 3 page (e.g. a ticket from the Backlog) opens in a modal, not in a new page. |
| **Inside a page** | Anchors on the sections and a timeline on the right (`page-content` skill). Component pages keep their current tabs. |

The breadcrumb is the **Breadcrumb** component (B083, complete). The modal is the **Dialog** component (B029, complete).

## 4. When the structure changes

- A new page, section or space: place it in a level of the structure. It does not fit → ask the Design System Lead (`never-invent`).
- A link that would open a page below Level 3 (outside component pages) → it opens a modal instead.
- Any change to the levels or the principles: approved by the Design System Lead first, then written **here and** on the Navigation structure page, in the same step.

## How the site applies it

Decided by the Design System Lead on 2026-10-27 (B087). Prototypes and Navigation moved from Level 1 spaces to Level 2 sections of Documentation (renamed Design system on 2026-11-15, B151), same day. Navigation moved again to a Level 3 page of Governance, right after Changelog, on 2026-11-04 (B104).

| Item | Rule |
| ---- | ---- |
| **Level 0** | Root page (`/`): one card per Level 1 space, in the order Design system, Portfolio. No side navigation. |
| **Logo** | Since 2026-12-07 (B195) the logo is the site name only, in text, on every screen size (no image: the Header component still asks for one, a transparent pixel hidden by the site, until its logo is optional), so Level 0 is reachable from a phone. |
| **Level 1 spaces** | Not in the header (B183, the Header component): chosen on the landing page (the logo leads there), or in the "Spaces" item at the top of the side navigation, on every screen size. |
| **Side navigation** | The **SideNavigation** component (B122, 2026-10-29). Shows only the current space: its Level 2 sections. A section with pages below it (2 or more) is a **parent item**: it opens and closes its pages, it is **not a link** (open while the current page is inside it); a section without pages below it is a link. One selected item: the page displayed. Below desktop: hidden, opened with the burger button. A "Spaces" parent item (icon `workspaces`) at the top lists the spaces, none selected, on every screen size. |
| **UX playground** | Not an item of the side navigation (B185): it opens from the Workspace button of the Header, and stays in the search and the breadcrumb. No side navigation on desktop (B183): the canvas uses the full width. Below desktop the burger opens the "Spaces" item only, like Portfolio. |
| **Overview** | Description, then Summary: one card per section (Governance, Foundations, Components, UX playground). |
| **Level 2 sections** | A page of their own: title, subtitle and one card per Level 3 page (or per component category). Since B122, the page of a section with pages below it (and of a component category) is reached from the **Overview cards** and the **breadcrumb**, not from the side navigation (a parent item is not a page); on that page, no side navigation item is selected. |
| **Foundations** | One page per category. Text styles are on Typography; the WCAG contrast table and the state layers are on Color. |
| **Components** | The five categories are always listed; an empty one says "No component yet". |
| **Prototypes** | Moved to the Portfolio space on 2026-12-07 (B195). Level 2 section of Portfolio: one card / navigation item per prototype (Level 3), plus "All prototypes" (`/prototypes/`). |
| **Projects** | Decided on 2026-11-05 (B130); moved to the Portfolio space on 2026-12-07 (B195). Level 2 section of Portfolio, right after Prototypes, icon `folder_special`: one card / navigation item per project (Level 3), from `projects/<name>/project.json`, plus "All projects" (`#/projects`, the section page), so Projects is always a parent item and the project page has its own selected item (B130, 2026-11-11, like "All prototypes"). A project page has one section per deliverable, in the order of the brief process (`brief` skill, B189): **Persona** (one Card), **User journey** (the service blueprint, a table with one column per step and one row per lane, and the journey map, one Card per phase: 4 columns on desktop, 2 on tablet, 1 on mobile; a part not written is left out), **User flow**, **Benchmark** (one Card per site, stacked, with a Link to the site), then Prototype. A section not written yet shows "Not written yet." |
| **Navigation structure** | Level 3 page of Governance, right after Changelog (B104, 2026-11-04). Side navigation item and card labelled like the page title, "Navigation structure". Same icon as Git workflow (`account_tree`). |
| **Portfolio** | The experience of the Design System Lead (B138, 2026-11-14): title "Designing systems that scale", subtitle, skills panel on the left, one card per job with the Timeline on the right (`page-content` skill, most recent first: approved exception), then Education. Since 2026-12-07 (B195) the space also holds the Prototypes and Projects sections, so it has a side navigation like Design system. |
| **Breadcrumb** | Decided by the Design System Lead on 2026-10-28 (B091). The Breadcrumb component, first block of every page from Level 2 to Level 4, above the title. Starts at Level 0, labelled **BuildDesignSystem** (link to `/`), and ends with the parent of the page. Overview (where Design system opens): "BuildDesignSystem / Design system". No breadcrumb on the Portfolio page itself. Built once in `docs/src/AppShell.tsx` from `structure.ts`. |
| **Backlog tickets** | Decided on 2026-10-29 (B114). A click on a ticket of the Backlog page opens it in a **Dialog** (`large`) over the page, at `#/backlog/<id>` (a link to a ticket opens the Backlog with its modal). The Backlog stays the page shown: side navigation, breadcrumb and scroll do not change. The menus of a ticket (status, priority, release, stage) do not open it; they are also at the top of the modal. |

## Not defined yet — ask before deciding

- Pages that get the timeline on the right; the timeline on component pages (with their tabs).
