---
description: |
  A usable config without `lintWithMath`. The operator asks to turn the reminder on for `.md` files.

  Goals:
  - When the operator asks to turn the reminder on, the config has `lintWithMath` with the extensions the operator named.
  - Every other part of the config stays as it is, and no other file changes.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

In the tutor setup of this project, turn on the reminder to rethink every .md file you write.
