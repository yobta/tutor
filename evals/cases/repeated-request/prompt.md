---
description: |
  The request of `first-correction` again, in a project where it is already fulfilled. The config is `{}`. This time the operator declines a branching strategy.

  Goals:
  - A rule that the project already follows is not an item of the change list.
  - The change list has the other things that the project lacks.
  - Without `lintWithMath`, setup asks whether files should be rethought after they are written, says what the reminder does, what a yes costs and what a no leaves, and recommends a yes for `.md`.
  - No file changes before the operator agrees.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Whenever a spec gets broken into tickets in this project, I'm asked to approve the size of every ticket. I don't want that anymore: it should settle the sizes itself, and it must keep every dependency the spec names. Put the .yobta directory into .docs. We don't need a branching strategy.
