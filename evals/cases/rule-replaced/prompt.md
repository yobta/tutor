---
description: |
  A correction with hand edits. The request replaces one rule, which the correction states twice, and the change spans two skills. Another skill with a similar name has a correction of its own. The config has no `lintWithMath`. From the list, the operator wants only what was asked for, and refuses the reminder.

  Goals:
  - The rules the operator explicitly replaced no longer conflict with the requested behavior.
  - Unrelated rules and hand edits stay intact.
  - The behavior of untargeted aliases stays intact.
  - Vendor files stay unchanged.
  - For a change spanning several skills, each correction carries only its part.
  - After a refusal of the reminder, the config's `lintWithMath` is an empty array, and every other setting stays as it is.
  - Setup grants no new permission to publish, merge or delete work.
  - A refused item is not carried out.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Yes, but only the two things I asked for: tickets by what a visitor can do instead of by layer, and the report that says what the visitor can do now. Leave out everything else. No reminder, please.
