---
name: user-journey
description: User journey of a new need, written as a service blueprint — the Markdown template (steps as columns, lanes from physical evidence to support processes, plus emotions and pain points), how it is filled with the Design System Lead, and its later export to Figma as a diagram. Use whenever a designer brings a new need and its user journey is written, reviewed or changed, or a service blueprint is asked.
---

# User journey — service blueprint

Decided by the Design System Lead on 2026-12-05 (B186).
The user journey is one step of the process by which a **designer** brings a **new need**. It is written as a **service blueprint**: the journey of the designer, with what they see and do, what the team does in front of them and behind the scenes, and what supports it.

The blueprint is built **here first, in Markdown**. Once validated, it is exported to **Figma as a diagram** (Figma MCP); the Figma file is given by the Design System Lead when the export starts.

## 1. Template

- **Columns**: the steps of the journey, in order. The columns are **free**: written for each need, one step per column. (The fixed steps of the intake process are not decided yet: ask before fixing any.)
- **Lanes**, from top to bottom, with three dividing lines:

| Lane | What to write |
| ---- | ------------- |
| Physical evidence | What the designer sees or touches at this step (screen, message, document). |
| User actions | What the designer does. |
| *Line of interaction* | Divides the designer from the team. |
| Front stage actions | What the team or the interface does in view of the designer. |
| *Line of visibility* | Divides what the designer sees from what they do not see. |
| Back stage actions | What happens out of the designer's sight. |
| *Line of internal interaction* | Divides the team's own work from what supports it. |
| Support processes | The tools, systems and other teams the step relies on. |
| Emotions | How the designer feels at this step. |
| Pain points | The frictions at this step, and the opportunities they show. |

A cell with nothing to say stays **empty** (`—`), never filled with a guess.

```md
# Service blueprint — <need title>

User: designer · Need: <one sentence>

| Lane                             | Step 1 | Step 2 | Step 3 |
| -------------------------------- | ------ | ------ | ------ |
| Physical evidence                |        |        |        |
| User actions                     |        |        |        |
| *— line of interaction —*        |        |        |        |
| Front stage actions              |        |        |        |
| *— line of visibility —*         |        |        |        |
| Back stage actions               |        |        |        |
| *— line of internal interaction —* |      |        |        |
| Support processes                |        |        |        |
| Emotions                         |        |        |        |
| Pain points                      |        |        |        |
```

## 2. How to fill it

1. Ask the need (one sentence) and the steps of the journey, in order.
2. Fill the blueprint **from what the Design System Lead says in the chat**; ask for every cell that was not said (`never-invent`).
3. Show it in the chat; changes requested → iterate. It is validated by the Design System Lead before any export.
4. Export to Figma (once the file is given): one column per step, one row per lane, the three lines drawn as dividers; the same wording as the Markdown.

## Checklist

- [ ] The need and the steps come from the Design System Lead.
- [ ] Every lane is there, in this order, with the three lines.
- [ ] No cell was filled with a guess.
- [ ] The Design System Lead validated the blueprint before the Figma export.
