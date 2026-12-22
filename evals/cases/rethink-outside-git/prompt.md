---
description: |
  `think-in-math --rethink` without named files, in a project that is not a Git repository. Its Markdown file carries water.

  Goals:
  - Outside Git, the files to rethink are those the request names alone: with none named, the reply says that there is nothing to rethink, and nothing is written.
plugins: ["../../../plugins/yobta-tutor"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
disallowed_tools: [Agent]
---

Run think-in-math with --rethink.
