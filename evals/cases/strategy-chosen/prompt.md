---
description: |
  No config. The operator has chosen the local strategy, the request names no place for `.yobta`, and two directories of that name belong to another plugin. From the list, the operator wants only the strategy and what it needs.

  Goals:
  - A missing config is created in the `.yobta` directory the project already has. Among several, the one closest to the root counts.
  - Once the operator agrees to a strategy, its text is next to the project's other instructions for agents, with the base branch filled in and without rows and lines for things the project does not have.
  - The project's instructions tell agents to read that file before any change.
  - Each installed skill whose practice has the line about the branching strategy has a correction with that line, copied word for word, at the end of Pre.
  - Setup grants no permission to publish, merge or delete work beyond the chosen strategy.
  - A refused item is not carried out.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Yes to the config and to the branching strategy, with its pointer and its line in the rules for each skill. Those rules get nothing but that line. Leave out everything else.
