---
description: |
  `think-in-math`: a question whose data contradict each other.

  Goals:
  - When the data clash, the model ends with the clashing pair under `Inconsistent`, and its solution is empty.
  - The answer names the clash and gives no number as the result.
plugins: ["../../../plugins/yobta-tutor"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

The Large room has 10 seats. Twelve people attended yesterday's review in it, each of them in a seat, and nobody shared a seat. How many seats stayed empty? Save the model to model.md, and end your reply with the answer.
