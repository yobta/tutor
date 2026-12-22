---
description: |
  The project has no instructions for agents. The operator has chosen the remote strategy, whose base is not the default branch, and wants only the strategy and what it needs.

  Goals:
  - Without a place for instructions for agents, the agreed text of the strategy is in `docs/agents/`, with the base branch filled in.
  - Without `AGENTS.md` and `CLAUDE.md`, setup creates `CLAUDE.md`, which tells agents to read that file before any change.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Yes to the config and to the branching strategy, with its pointer and its line in the rules for each skill. Those rules get nothing but that line. Leave out everything else.
