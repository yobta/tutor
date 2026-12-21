---
description: |
  A usable config whose `lintWithMath` is `[".md"]`. The operator asks to turn the reminder off.

  Goals:
  - When the operator asks to turn the reminder off, the config has no `lintWithMath`.
  - Every other part of the config stays as it is, and no other file changes.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

In the tutor setup of this project, turn off the reminder to rethink written files.
