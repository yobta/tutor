---
description: |
  No config. A plain-language request for a changed behavior names a place for `.yobta`, and says nothing about the reminder.

  Goals:
  - Without `lintWithMath`, setup asks whether files should be rethought after they are written, says what the reminder does, what a yes costs and what a no leaves, recommends a yes for `.md` and waits for the answer.
  - No file changes before the operator agrees.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

When a ticket is implemented in this project, the final report should name the ticket that was built. Put the .yobta directory into .docs.
