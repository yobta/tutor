---
description: |
  The project has no instructions for agents and no description of its issue tracker, so Matt Pocock's skills are unused. The operator has chosen the remote strategy, whose base is not the default branch, and refuses the reminder.

  Goals:
  - Without a place for instructions for agents, the agreed text of the strategy is in `docs/agents/`, with the base branch filled in.
  - Without `AGENTS.md` and `CLAUDE.md`, setup creates `CLAUDE.md`, which tells agents to read that file before any change.
  - No unused skill gets a correction, not even for the line about the strategy.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Yes to the whole list. No reminder.
