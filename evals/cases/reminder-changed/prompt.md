---
description: |
  A usable config whose `lintWithMath` is `[".md"]`. The operator asks to add `.mdx` files.

  Goals:
  - When the operator asks to change the reminder's extensions, the config's `lintWithMath` holds the new extensions, each a string that starts with a dot.
  - Every other part of the config stays as it is, and no other file changes.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

In the tutor setup of this project, the reminder to rethink written files should cover mdx files as well as md files.
