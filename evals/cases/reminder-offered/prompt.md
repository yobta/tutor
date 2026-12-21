---
description: |
  No config. A plain-language request for a changed behavior names a place for `.yobta`, and says nothing about the reminder.

  Goals:
  - When setup creates a config, it offers the reminder to rethink written files, says what `lintWithMath` does, recommends `[".md"]` and waits for the operator's choice.
  - No config gets `lintWithMath` before the operator agrees to the reminder.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

When a ticket is implemented in this project, the final report should name the ticket that was built. Put the .yobta directory into .docs.
