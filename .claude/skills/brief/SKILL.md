---
name: brief
description: Process of a brief — every brief goes through persona, user journey (service blueprint), user flow and web benchmark, then the design in the UX playground, each step validated by the Design System Lead before the next. Use whenever the Design System Lead gives a brief (a text describing a need to design), and to know where a brief stands.
---

# Brief — process before design

Decided by the Design System Lead on 2026-12-05 (B188).
A **brief** is a **text** given by the Design System Lead in the chat. It is not designed straight away: it goes through the steps below, in order.

## 1. The steps

| # | Step | Skill | Result |
| - | ---- | ----- | ------ |
| 1 | Persona | `persona` | The persona of the user the brief is for. |
| 2 | User journey | `user-journey` | The service blueprint of the journey. |
| 3 | User flow | `user-flow` | The actions the user goes through. |
| 4 | Benchmark | `web-benchmark` | 5 sites that give UI ideas. |
| 5 | Design | — | The composition in the **UX playground** (B130): frames, components, then **Create the prototype** or **Add to the backlog**. |

## 2. Rules

- **One step at a time, in this order.** The Design System Lead **validates each step** before the next one starts; changes requested → iterate on the same step.
- **The steps do not feed each other automatically**: each one is written from what the Design System Lead says in the chat, with the skill of the step (`never-invent`).
- **A brief becomes a project**: the outputs are kept in the repo, in `projects/<slug>/project.json` (`slug` in kebab-case, e.g. `projects/ux-playground`), and shown on the site, in the **Projects** section (`#/projects/<slug>`, `navigation` skill). The ticket of the brief links to it (`ticket` field of the project).
- **One branch per project**: a brief becomes a `project/<slug>` branch (same slug as `projects/<slug>/`), with its own ticket and its own `Projet <Name>` conversation; the steps are written and merged into `develop` on that branch (`git-workflow`).
- The design step follows the usual lifecycle: the ticket, its branch (`git-workflow`) and the skills of what is built (`component`, `prototype-setup`).

## 3. Run a brief

1. Read the brief (the text). Ask what is unclear, never fill a gap with a guess.
2. Say which step the brief is at: "Brief, step 2 of 5: user journey".
3. Run the step with its skill, show the result in the chat, wait for the validation.
4. Write the validated result in the project (`projects/<slug>/project.json`), then start the next step.

## Checklist

- [ ] The brief is a text from the Design System Lead; unclear points were asked.
- [ ] The steps ran in order: persona, user journey, user flow, benchmark, design.
- [ ] Each step was validated before the next one.
- [ ] Each validated result is written in the project of the brief (`projects/<slug>/project.json`).
