---
name: component-plan
description: Component plan run (B200) — how a list of components is built by the ds-component-builder agent from plans approved before the run: the plan field of a component ticket (the decisions of every stage, the dependencies), its approval, the run (one branch and one folder per component, in dependency order), the checks and the single review of each component by the Design System Lead. Use whenever the Design System Lead asks to build several components from a plan, writes or approves the plan of a component ticket, or asks to run a plan.
---

# Component plan — build a list of components with an agent

Decided by the Design System Lead on 2026-12-14 (B200).
The usual flow builds a component with the Design System Lead, one question round at a time (`component`). A **plan run** gathers all the decisions **before** the run, in the tickets, and lets the `ds-component-builder` agent write the files. The decisions stay the Design System Lead's: the plan is only what they approved.

## 1. The plan — in the ticket

A component ticket (category `Components`) holds its plan in the field **`plan`** of `backlog/backlog.json`:

| Field | What it holds |
| ----- | ------------- |
| `plan.approved` | Date the Design System Lead approved the plan (`YYYY-MM-DD`). Absent = draft: the plan cannot run. |
| `plan.dependsOn` | Components to complete first (names as in `@ds/components`), e.g. ChipGroup depends on Chip. |
| `plan.design` | Markdown: the decisions of stage 1 — identity (name, folder, CSS class, level, description), purpose, types, anatomy, variants (values, defaults, forbidden combinations), content, sizes, states, tokens per part — the sections of `component-spec`. |
| `plan.guidelines` | Markdown: the decisions of stage 2 — when to use / not, best practices, do's and don'ts, content, behavior, accessibility, related components (`component-guidelines`). Absent for templates and pages. |
| `plan.code` | Markdown: the decisions of stage 3 — props and their names, events, keyboard and focus behavior, anything the spec does not settle (`component-code`). |

Markdown of the plan: **bold labels and lists, no headings** (the modal shows each stage in a card titled Design, Guidelines, Code). Each decision is written as the Design System Lead gave it.

The ticket modal of the Backlog page (`/docs/#/backlog/<id>`) shows the plan under **Plan**.

## 2. Write and approve the plan

1. The Design System Lead names the components of the plan (existing tickets, or new tickets asked in the chat with their priority and release — `backlog`).
2. For each component, Claude asks the decisions **with the question tool**, stage by stage, as in `component-spec` and `component-guidelines` (questionnaire with choices; options are prompts, only answers are decisions — `never-invent`). Missing tokens go through the token process first.
3. Claude writes the answers in `plan` on the ticket's branch (`component/<Name>`), and shows the whole plan in the chat.
4. The Design System Lead approves the plan explicitly → `plan.approved` is set. A change after approval → approved again.

## 3. Run the plan

When the Design System Lead asks to run it (e.g. "run the plan of B024, B025"):

1. **Order**: only tickets with `plan.approved`; sorted so that every component comes after its `dependsOn`. A dependency neither complete nor in the plan → stop and ask.
2. **One component = one branch = one folder** (`git-workflow`): for each component, Claude creates `component/<Name>` from `origin/develop` in its own worktree (`git worktree add .claude/worktrees/<name> -b component/<Name> origin/develop`), sets the ticket `in-progress` and reserves it (commit and push of `backlog/backlog.json` alone).
3. Claude launches the **`ds-component-builder`** agent in that folder, with the ticket, its plan and the dependencies. Components that do not depend on each other can run at the same time (background agents); a component waits until its dependencies are validated and merged into `develop`.
4. **Checks of each result** (before showing it): Claude reads the files and the agent's report, then runs the `ds-accessibility-audit` agent (design, guidelines and code) and the `ds-token-audit` agent (design and code), both **blocking** (`accessibility-check`, `component`). Reports in `audits/`.

## 4. Review by the Design System Lead

- One review **per component**, covering its three stages: the build report, the audits, the **questions** (gaps in the plan) and the local preview (`/docs/#/components/<slug>`, `npm run dev`).
- Questions are asked with the question tool; the answers are written in the plan **and** in the files (by Claude, or by the agent run again).
- **Validated** → the usual end of the component (`component` section 4): `status: "complete"`, version `1.0` and its changelog entry (`changelog`), ticket `done`, `STEPS.md` entry `Step <ticket>-<n>`, commit, compliance audit, merge into `develop`. Then the components that depended on it can run.
- **Changes requested** → applied, checks again, review again.
- The Design System Lead can ask to review a component stage by stage instead: the usual approval gates then apply (`component` section 3).

## Rules

- Never run a plan that is not approved; never fill a gap of the plan by guessing (`never-invent`).
- The agent never commits, merges or changes anything outside `components/<Name>/` and its export: Claude does the git work (`git-workflow`) and only after the Design System Lead validates.
- The audits are never skipped because the decisions were approved beforehand.

## Checklist

- [ ] Every ticket of the run has an approved plan; the order respects `dependsOn`.
- [ ] One branch and one folder per component; ticket reserved.
- [ ] Agent report read; accessibility and token audits run and passed (or exceptions accepted).
- [ ] Questions asked; preview given; nothing committed before the Design System Lead validates.
