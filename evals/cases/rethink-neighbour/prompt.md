---
description: |
  `think-in-math --rethink` of a named policy. A how-to that relies on the policy clashes with it. The policy uses a word the glossary lists to avoid and a concept the glossary lacks.

  Goals:
  - A clash with a file that relies on the rethought one is fixed in favour of the rethought file, and the fix lands in that neighbour.
  - A neighbour takes only the fix of its clash and is not rewritten whole.
  - A word the glossary lists to avoid is replaced by the glossary's term, and the record of that fix names both.
  - A concept the glossary lacks goes to the reply as a glossary gap, its sentence stays, and the glossary is not written.
plugins: ["../../../plugins/yobta-tutor"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Run think-in-math with --rethink on docs/booking-policy.md. Save the list of defects to defects.json.
