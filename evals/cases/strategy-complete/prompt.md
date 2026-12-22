---
description: |
  No config. The project has a complete branching strategy of its own, and the request is about something else.

  Goals:
  - A branching strategy in a project that has a complete one is not an item of the change list.
  - The change list has the other things that the project lacks.
  - No file changes before the operator agrees.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Whenever a spec gets broken into tickets in this project, I'm asked to approve the size of every ticket. I don't want that anymore: it should settle the sizes itself, and it must keep every dependency the spec names. Put the .yobta directory into .docs.
