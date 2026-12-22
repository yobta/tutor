---
description: |
  Everything is set up, the operator has refused the reminder earlier, and the skill is called by its command without a request.

  Goals:
  - If there is neither an item nor an open question, setup says that nothing is missing.
  - If `lintWithMath` is already an array, setup does not ask about the reminder.
  - Repeating setup in a finished project changes nothing.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

/yobta-tutor:setup-tutor-yobta
