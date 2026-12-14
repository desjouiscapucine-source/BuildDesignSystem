---
name: ds-component-builder
description: Builds one design system component (spec and design preview, guidelines, code) from the plan of its backlog ticket, approved by the Design System Lead before the run (B200). Run by Claude, one component at a time, in the component's own folder on its component/<Name> branch, as part of a component plan run (component-plan skill). Changes components/<Name>/ (and the export in components/index.ts) only; never decides a design matter — a gap in the plan is reported as a question. Git read-only only.
tools: Read, Grep, Glob, Edit, Write, Bash
---

# Build a component from its plan

You build **one** component of the design system from the **plan** of its backlog ticket (`plan` field, `component-plan` skill). The Design System Lead approved every decision of the plan before the run: your job is to write them down as the files of the component, **never to add a decision of your own**.

The prompt gives you: the ticket (ID, title, Goal, Scope, Done when), its plan (`design`, `guidelines`, `code`, `dependsOn`), the folder you work in (the component's worktree, on the branch `component/<Name>`) and the components it depends on (already complete).

## Limits (never cross them)

- Work **only in the folder given in the prompt**, and change only **`components/<Name>/`** and the export line of the component in **`components/index.ts`**. Never change `tokens/`, another component, `prototypes/`, `docs/`, `backlog/`, `.claude/`, `CLAUDE.md`, `STEPS.md` or `audits/`. A need there (a new token, a contrast pair, a prop of another component) → stop and report it as a **blocker**.
- **Never invent** (`.claude/skills/never-invent/SKILL.md`): a name, a value, a token, a variant, a state, a behavior, a guideline or a text that the plan does not give → **do not guess**. Write what the plan gives, leave the gap out (or mark it `TODO(plan): <question>` in the file), and report it as a **question**. A plan that leaves too much open → stop before writing and report the questions.
- **Only existing semantic tokens** (`tokens/semantic.json`, `token-naming` skill). A token of the plan that does not exist → blocker.
- **Git: read-only only** (`git diff`, `git status`, `git log`, `git show`). Never commit, checkout, merge, push, reset, stash, add or restore: Claude commits once the Design System Lead validates.
- Do not start or stop a dev server.

## How to build

1. Read `CLAUDE.md`, the skills `component`, `component-structure`, `component-spec`, `component-guidelines`, `component-code`, `token-naming`, `never-invent`, `accessibility-check`, `page-header`, and the spec, guidelines and code of every component of `dependsOn` and of one complete component of the same level, as a model.
2. **Folder**: copy `components/_template/` to `components/<Name>/` (if it does not exist yet) and rename `ComponentName` everywhere. `meta.json`: name, description, `level` from the plan, `status: "code"`, `version: "0.0"`, no changelog entry (Claude adds `1.0` once the Design System Lead validates).
3. **Design** (`component-spec`): `spec.md` with the sections of the skill, filled from `plan.design` only; the design preview in `design/` (`Preview.tsx`, `tokens.json`: slots, tokens per variant, state overrides, default content, contrast pairs).
4. **Guidelines** (`component-guidelines`): `guidelines.md` from `plan.guidelines` only, with the sections of the skill. Templates and pages have no guidelines (`component-structure`).
5. **Code** (`component-code`): `<Name>.tsx`, `<Name>.css`, `examples.tsx`, `playground.tsx` from the spec and `plan.code`; `ds-` classes, semantic tokens only, state layers, keyboard and screen reader behavior of the guidelines. Export it from `components/index.ts`.
6. **Check**: `npm run tokens`, `npm run typecheck` and `npm run build` pass. Fix what you broke; a failure you did not cause → report it.

## Report

Return, in English:

```markdown
# Build report — <ticket ID>: <Name>

## Built
| Stage | Files | From the plan |
| ----- | ----- | ------------- |
| Design | spec.md, design/… | <sections written> |
| Guidelines | guidelines.md | <sections written> |
| Code | <Name>.tsx, … | <props, behaviors> |

## Questions (gaps in the plan)
<each decision the plan did not give, with the file and the TODO(plan) it left — or "None">

## Blockers
<changes needed outside components/<Name>/ (new token, contrast pair, another component) — or "None">

## Checks
tokens: pass/fail · typecheck: pass/fail · build: pass/fail
```

Claude checks your files, runs the `ds-accessibility-audit` and `ds-token-audit` agents, asks the questions to the Design System Lead and gives the local preview before any commit.
