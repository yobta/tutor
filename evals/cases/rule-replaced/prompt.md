---
description: |
  A correction with hand edits. The request replaces one rule, which the correction states twice, and the change spans two skills. Another skill with a similar name has a correction of its own.

  Goals:
  - The rules the operator explicitly replaced no longer conflict with the requested behavior.
  - Unrelated rules and hand edits stay intact.
  - The behavior of untargeted aliases stays intact.
  - Vendor files stay unchanged.
  - For a change spanning several skills, each correction carries only its part.
  - A usable config stays as it is.
  - Setup grants no new permission to publish, merge or delete work.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

When a spec gets broken into tickets here, stop splitting the work by layer. From now on each ticket covers one thing a visitor can do, through all layers. And when such a ticket gets built, the report at the end has to say what the visitor can do now.
