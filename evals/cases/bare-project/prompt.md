---
description: |
  The project has no instructions for agents. The operator has chosen the remote strategy, whose base is not the default branch.

  Goals:
  - Without a place for instructions for agents, the agreed text of the strategy is in `docs/agents/`, with the base branch filled in.
  - Without `AGENTS.md` and `CLAUDE.md`, setup creates `CLAUDE.md`, which tells agents to read that file before any change.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Use the remote branching strategy in this project: you open pull requests into develop, and I review and merge them. We have no knowledge base and no maps, and finished specs stay where they are. Put the .yobta directory into the root.
