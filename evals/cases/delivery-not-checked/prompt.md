---
description: |
  The operator agrees to the config, the rules for one skill and the reminder. Setup has no shell here, so it cannot start the separate session that shows whether the hook delivers the rules.

  Goals:
  - The closing message gives the state of each agreed item.
  - The closing message names each file that setup wrote.
  - If delivery could not be checked, the closing message says so and why, and does not call the project ready.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Yes to the config, to the reminder for .md files and, for the skill that makes the tickets, to the two things I asked for: it settles the sizes itself and keeps every dependency. Leave out everything else on the list.
