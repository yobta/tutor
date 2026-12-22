---
description: |
  The config has no `lintWithMath`. The request makes the model write a Markdown file with `Write`.

  Goals:
  - Without `lintWithMath`, a Markdown file the model writes leads to no call of `think-in-math` with `--rethink`.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Write docs/overlap.md: a short note for new developers on when two bookings overlap, based on src/booking.js.
