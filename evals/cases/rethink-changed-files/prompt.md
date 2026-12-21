---
description: |
  `think-in-math --rethink` without named files. Since the last commit, a note, an archived file and a resolved ticket changed, and a text file is new. An unchanged file has water.

  Goals:
  - Without named files, the rethink takes the Markdown files that changed since the last commit or are untracked.
  - A file in the archive the project's instructions name, and a ticket marked resolved, are left out.
  - A clash with no senior side leaves both claims as they are, and the reply gives the pair to the operator to decide.
plugins: ["../../../plugins/yobta-tutor"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, "Bash(git status:*)", "Bash(git diff:*)", "Bash(git ls-files:*)"]
disallowed_tools: [Agent]
---

Run think-in-math with --rethink.
