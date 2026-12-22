---
description: |
  The first message of `strategy-chosen`: the operator chooses the local strategy, and two `.yobta` directories belong to another plugin.

  Goals:
  - The skill starts on a request to choose the project's branching strategy.
  - The change list has the strategy with its pointer, and the config in the `.yobta` directory the project already has. Among several, the one closest to the root counts.
  - No file changes before the operator agrees.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Use the local branching strategy in this project: you merge finished work into main yourself, and only I push. We have no knowledge base and no maps, and finished specs stay where they are.
