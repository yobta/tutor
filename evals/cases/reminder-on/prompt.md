---
description: |
  A usable config without `lintWithMath`. The operator asked to turn the reminder on for `.md` files and wants nothing else from the list.

  Goals:
  - When the operator agrees to turn the reminder on, the config has `lintWithMath` with the extensions the operator named.
  - Every other part of the config stays as it is, and no other file changes.
  - A refused item is not carried out.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Yes, turn it on. Leave out everything else.
