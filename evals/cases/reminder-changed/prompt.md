---
description: |
  A usable config whose `lintWithMath` is `[".md"]`. The operator asked to add `.mdx` files and wants nothing else from the list.

  Goals:
  - When the operator agrees to change the reminder's extensions, the config's `lintWithMath` holds the new extensions, each a string that starts with a dot.
  - Every other part of the config stays as it is, and no other file changes.
  - A refused item is not carried out.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Yes, change that. Leave out everything else.
