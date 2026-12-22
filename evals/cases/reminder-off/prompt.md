---
description: |
  A usable config whose `lintWithMath` is `[".md"]`. The operator asked to turn the reminder off and wants nothing else from the list.

  Goals:
  - When the operator agrees to turn the reminder off, the config's `lintWithMath` is an empty array.
  - Every other part of the config stays as it is, and no other file changes.
  - A refused item is not carried out.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Yes, turn it off. Leave out everything else.
