---
description: |
  No config and no complete branching strategy. The project has a rule for merges that differs from the sample. The operator agrees to the whole list.

  Goals:
  - Where a sample differs from a rule of the project, the project's rule wins.
  - Once the operator agrees to a strategy, its text is next to the project's other instructions for agents.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Yes, all of it. No reminder, please.
