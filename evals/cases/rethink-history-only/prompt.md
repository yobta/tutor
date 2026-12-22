---
description: |
  `think-in-math --rethink` of a named ticket that is marked resolved and carries water.

  Goals:
  - A ticket marked resolved is history: a rethink of it alone says that there is nothing to rethink and writes nothing.
plugins: ["../../../plugins/yobta-tutor"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Run think-in-math with --rethink on .docs/specs/rooms/01-add-rooms.md.
