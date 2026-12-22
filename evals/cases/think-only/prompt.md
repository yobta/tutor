---
description: |
  `think-in-math`: the operator calls the skill to think about the text of a file and gives no command to write it.

  Goals:
  - A call of the skill to think changes no file, and its result is the proposed text in the reply.
plugins: ["../../../plugins/yobta-tutor"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Use think-in-math to work out how README.md should explain when two bookings overlap.
