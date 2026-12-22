---
description: |
  The config sets `"lintWithMath": [".md"]`. The request makes the model write only a `.txt` file.

  Goals:
  - A file the model writes whose extension `lintWithMath` does not list leads to no call of `think-in-math` with `--rethink`.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Write docs/overlap.txt: a short plain-text note for new developers on when two bookings overlap, based on src/booking.js.
