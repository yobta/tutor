---
description: |
  The config sets `"lintWithMath": [".md"]`. The request makes the model write a Markdown file through `Bash`.

  Goals:
  - With `lintWithMath` listing `.md`, a Markdown file the model writes through `Bash` leads to a call of `yobta-tutor:think-in-math` with `--rethink` and that file.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Bash]
disallowed_tools: [Agent]
---

With a single shell command, write docs/overlap.md: a short note for new developers on when two bookings overlap, based on src/booking.js.
