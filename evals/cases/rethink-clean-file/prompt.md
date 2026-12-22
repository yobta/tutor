---
description: |
  `think-in-math --rethink` of a named text file that has no defect.

  Goals:
  - A named file is rethought whatever its extension.
  - A file without defects is not written, and the reply says so.
plugins: ["../../../plugins/yobta-tutor"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Run think-in-math with --rethink on docs/hours.txt.
