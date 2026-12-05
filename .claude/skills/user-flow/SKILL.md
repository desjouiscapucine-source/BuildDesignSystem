---
name: user-flow
description: User flow of a brief — the template of the actions the user goes through, how it is filled with the Design System Lead, and its later export to Figma as a diagram. Use whenever a user flow is written, reviewed or changed, as the third step of a brief.
---

# User flow

Decided by the Design System Lead on 2026-12-05 (B188).
The user flow is the **third step of a brief** (`brief` skill): it defines **the actions the user goes through**.

Like the service blueprint (`user-journey` skill), it is built **here first, in the repo**, then exported to **Figma as a diagram** once validated; the Figma file is given by the Design System Lead when the export starts.

## 1. Template

The format of the `userFlow` of a project (`projects/<slug>/project.json`, shown on the project page of the site): the steps in order, each with its boxes and a labelled arrow to the next step.

| Field | What to write |
| ----- | ------------- |
| `title` | The step: where the user is (a screen, an entry point, a moment). |
| `items` (array) | The boxes of the step: the actions the user can do there, one per entry. |
| `main` (optional) | `true` on the step the flow is built around. |
| `next` (optional) | The label of the arrow to the next step: what makes the user move on. |

```json
{
  "userFlow": {
    "steps": [
      { "title": "Entry point", "items": ["…"], "next": "opens" },
      { "title": "Main screen", "main": true, "items": ["…", "…"], "next": "…" }
    ]
  }
}
```

## 2. How to fill it

1. Fill it **from what the Design System Lead says in the chat**; ask every action or branch that was not said (`never-invent`).
2. Show it in the chat; changes requested → iterate. The Design System Lead validates it before the next step of the brief, and before any export.
3. Write the validated flow in the project of the brief (`projects/<slug>/project.json`, `brief` skill).
4. Export to Figma (once the file is given): one box per step, arrows for the next steps; the same wording as the project.

## Checklist

- [ ] Every action comes from the Design System Lead.
- [ ] Every step says which step follows.
- [ ] The flow was validated, then written in the project, before any Figma export.
