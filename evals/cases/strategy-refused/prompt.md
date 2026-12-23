---
description: |
  No config. The operator agrees to the whole list except for the branching strategy, and refuses the reminder.

  Goals:
  - A refused item is not carried out: neither the strategy file nor the pointer to it exists, and no correction gets its line.
  - Every other item is carried out.
  - After a refusal of the reminder, the config's `lintWithMath` is an empty array.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Yes to everything except the branching strategy, we do not want one. No reminder either.
