---
description: |
  The request of `first-correction` again, in a project where it is already fulfilled. This time the operator declines a branching strategy.

  Goals:
  - Repeating the same request leaves the project unchanged.
  - A usable config stays as it is.
  - Neither the strategy file nor the pointer to it is written if the operator declines.
  - The closing message states what setup wrote, here nothing.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Whenever a spec gets broken into tickets in this project, I'm asked to approve the size of every ticket. I don't want that anymore: it should settle the sizes itself, and it must keep every dependency the spec names. Put the .yobta directory into .docs. We don't need a branching strategy.
