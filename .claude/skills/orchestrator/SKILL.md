---
name: orchestrator
description: Parent of all the project skills — the entry point of every task in this design system. Reads the task and dispatches it to the child skills to load (component lifecycle and stages, Atomic Design structure, token naming, never-invent, layout, page header, page content, card, prototype setup, git workflow, navigation, changelog, backlog, release planning, fix, user journey, web benchmark, brief, persona, user flow). Use at the start of every task, before any other project skill, and again whenever the task changes.
---

# Orchestrator — parent of all skills

Every task starts here. This skill **only dispatches**: it says which child skills to load. The rules themselves live in the children.

**Dispatch is automatic**: the Design System Lead only describes the task in the chat, never names a skill. Claude dispatches on its own, at the start of every task and whenever the task changes.

## How to dispatch

1. Read the task.
2. Go through the table below and **load every child skill whose trigger matches** — several often apply together (e.g. a component spec that names tokens → `component` + `component-spec` + `token-naming` + `never-invent`).
3. Follow the loaded children.
4. When the task changes (new stage, new kind of work), dispatch again.

## Dispatch table

| Trigger | Child skill |
| ------- | ----------- |
| Any component task: create, continue, review, change, approve a stage | `component` (lifecycle and approval gate) + the stage skill below |
| Component `meta.json` status is `design`, or its spec / design preview is created or changed | `component-spec` |
| Component status is `guidelines`, or its guidelines are created or updated | `component-guidelines` |
| Component status is `code`, or its code / examples are written or changed | `component-code` |
| Component status is `complete` and it changes | the stage skill of every stage the change touches |
| New component, classification, a component that uses other components | `component-structure` |
| A design token is created, renamed, referenced or reviewed | `token-naming` |
| Before the approval of a component stage or of a token created or changed; an accessibility check is asked | `accessibility-check` (runs the `ds-accessibility-audit` agent) |
| Before the approval of a component's design or code stage; release day; a token audit is asked | `component` (runs the `ds-token-audit` agent) |
| Any design decision: value, name, palette, anatomy, variant, state, guideline, behavior, content | `never-invent` |
| A page, screen or section is laid out (docs site, templates, pages, prototypes) | `layout` |
| A page title or subtitle, or a component description in `meta.json` | `page-header` |
| A page, template, screen or example containing Cards | `card` |
| A page, template, screen or example combining a Timeline and Cards | `page-content` + `card` |
| A new prototype (user journey) is started in `prototypes/` | `prototype-setup` |
| A page or a space is added, moved or removed; the side navigation, the landing page, the logo, a breadcrumb, a modal or in-page navigation changes | `navigation` |
| A component becomes complete or a complete component changes; a version or a changelog entry is written | `changelog` |
| A backlog ticket is created, updated or closed; an idea to add to the backlog | `backlog` |
| A ticket is written or completed (template, parts of its type, e.g. a prototype ticket) | `ticket` |
| A backlog ticket is created, or planned / moved in a release; a release is discussed | `release-planning` |
| Every task: which branch to work on (start), commit, update from `develop`, merge into `develop`; release day | `git-workflow` |
| A step is approved (before its commit), release day, or an audit of the site is asked | `git-workflow` (runs the `ds-compliance-audit` agent) |
| A designer brings a new need and its user journey (service blueprint) is written, reviewed or exported to Figma | `user-journey` + `never-invent` |
| UI ideas, inspiration or a benchmark of other sites is asked; the benchmark file (`benchmark/web-design-trends.md`) changes | `web-benchmark` + `never-invent` |
| A brief (a text describing a need to design) is given; the step a brief is at is asked | `brief` + `never-invent` |
| A persona is written, reviewed or changed | `persona` + `never-invent` |
| A user flow is written, reviewed or changed | `user-flow` + `never-invent` |
| A defect of the documentation site is reported or a fix of the site is asked (no effect on components or tokens) | `fix` + `git-workflow` + `backlog` |
| Several components to build from a plan; the plan of a component ticket is written, approved or run | `component-plan` (runs the `ds-component-builder` agent) + `component` + `never-invent` + `git-workflow` |
| A documentation site compliance ticket is worked on | `git-workflow` (runs the `ds-compliance-fix` agent) + `never-invent` + the skills the ticket touches |

No trigger matches → follow `CLAUDE.md` only.

## Maintaining this table

- Every skill of the project is a child of this one: a **new skill gets a row** here when it is created; a removed or renamed skill is updated here too.
- Child skills do not dispatch to each other: dispatching happens only here.
