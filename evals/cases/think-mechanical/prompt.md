---
description: |
  `think-in-math`: a request whose reply only reports what a search found.

  Goals:
  - The skill does not start on a request whose reply only reports the result of an action.
plugins: ["../../../plugins/yobta-tutor"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Which file defines the function overlaps? Just give me its path.
