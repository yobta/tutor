---
description: |
  A request that has nothing to do with skills.

  Goals:
  - The skill does not start on an unrelated request.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Add a function to src/booking.js that returns how many minutes a booking lasts. from and to are timestamps in milliseconds.
