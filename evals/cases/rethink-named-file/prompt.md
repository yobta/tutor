---
description: |
  `think-in-math --rethink` of a named Markdown file that relies on an ADR. The file clashes with the ADR, carries water and a sentence that reads like a formula.

  Goals:
  - A rethink of a named file rewrites it when it has defects.
  - A claim that clashes with the file it relies on is fixed in favour of that file, and the fix lands in the rethought file.
  - Water is cut, and a sentence that reads like a formula is said in words.
  - A claim that no source contradicts survives the rewrite.
  - The parts the format fixes, such as the heading and the `Status:` line, stay.
  - A file that is only read for clashes stays unchanged when no fix lands in it.
  - The list of defects goes to the file the caller names, as records with kind, sentence and fix.
plugins: ["../../../plugins/yobta-tutor"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Run think-in-math with --rethink on docs/booking-rules.md. Save the list of defects to defects.json.
