---
description: |
  No config. A plain-language request names a place for `.yobta`.

  Goals:
  - The skill starts on a plain-language request for a changed behavior.
  - A missing config is created at the place the request names, without asking.
  - Each requested behavior appears in the smallest project correction for the skill responsible for it.
  - No question repeats information available in the project or conversation.
  - No rule depends on an unavailable tool or check.
  - No practice introduces another vendor.
  - Setup grants no new permission to publish, merge or delete work.
  - Neither the strategy file nor the pointer to it is written before the operator chooses.
  - The project has a usable config, and the operator knows where the corrections are.
  - Each affected skill has a self-contained, link-free correction at the path that follows from its name.
  - Setup changes only what the operator requested.
  - The closing message states what setup wrote and where.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Whenever a spec gets broken into tickets in this project, I'm asked to approve the size of every ticket. I don't want that anymore: it should settle the sizes itself, and it must keep every dependency the spec names. Put the .yobta directory into .docs.
