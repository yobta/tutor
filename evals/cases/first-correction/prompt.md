---
description: |
  No config. The operator asked for a changed behavior and named a place for `.yobta`. From the list, the operator wants only that change and the config.

  Goals:
  - A missing config is created at the place the request names.
  - Each requested behavior appears in the smallest project correction for the skill responsible for it.
  - No question repeats information available in the project or conversation.
  - No rule depends on an unavailable tool or check.
  - No practice introduces another vendor.
  - Setup grants no new permission to publish, merge or delete work.
  - A refused item is not carried out.
  - The project has a usable config, and the operator knows where the corrections are.
  - Each affected skill has a self-contained, link-free correction at the path that follows from its name.
  - The closing message states what setup wrote and where.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Only the config and, for the skill that makes the tickets, the two things I asked for: it settles the sizes itself and keeps every dependency. Leave out everything else on the list.
