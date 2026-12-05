---
name: web-benchmark
description: Web benchmark for UI ideas — how to answer a need with a list of 5 reference sites (link, why it inspires, screenshot), from the fixed list in benchmark/web-design-trends.md completed by a web search, and how the file is updated once the Design System Lead agrees. Use whenever the Design System Lead asks for UI ideas, inspiration, a benchmark or examples from other sites, or when the benchmark file is changed.
---

# Web benchmark — UI ideas from the web

Decided by the Design System Lead on 2026-12-05 (B187).
A benchmark answers a **need** (a screen, a component, a pattern) with **5 sites** that give UI ideas. It never decides anything for the design system: ideas are inputs, decisions stay with the Design System Lead (`never-invent`).

## 1. The reference file

**`benchmark/web-design-trends.md`** is the fixed list, written by the Design System Lead (copied from the UX team's file `UXTEAMmc2i/UXplayground`):
- **9 categories**: navigation and information architecture, layout and density, forms and input, feedback and states, motion and micro-interactions, data visualization, accessibility and inclusivity, AI and conversational patterns, design system trends.
- **Trends** in each category: UX principle, where seen (sites), pattern, design implication, status (`[ ]` to explore, `[~]` in progress, `[x]` adopted), reference.
- **Sources & References**: the table of reference sites.
- **Changelog** of the file.

## 2. Run a benchmark

1. Ask the need if it is not clear (one sentence).
2. Read the reference file: find the category and the trends that match, and the sites listed in *Where seen* and *Sources*.
3. Complete with a **web search** for sites that illustrate the need and are not in the file.
4. Pick **5 sites**. For each one:
   - the **link**;
   - **why it inspires**, in one sentence (the UI idea, not a copy of the content);
   - a **screenshot**, taken in the built-in browser and **shown in the chat**: screenshots are not stored in the repo. A site the browser cannot open or the Design System Lead does not allow → say so, no screenshot.
5. Say where each site comes from: the file (which trend) or the web search.

## 3. Update the file

- **Propose, the Design System Lead validates**: nothing is written to the file before the Design System Lead agrees in the chat.
- Once agreed, only what was agreed is written: a new site in *Sources & References*, a link in a trend's *Reference*, a new trend, and a row in the *Changelog* (date, update).
- *Design implication* and *Status* are the Design System Lead's: written from what they say, never guessed.
- A change to the file is governance work (`git-workflow`): its own branch and ticket.

## Checklist

- [ ] The need is clear; the reference file was read first.
- [ ] 5 sites, each with a link, a one-sentence reason and a screenshot in the chat (or the reason there is none).
- [ ] Each site says whether it comes from the file or from the web search.
- [ ] The file is changed only after the Design System Lead agreed, and only with what was agreed.
