---
description: |
  `think-in-math`: a question about a fact of the project. The instructions name a source of truth in a formal language, and the README says otherwise.

  Goals:
  - A fact of the project follows the source of truth the project's instructions name, over a file that says otherwise.
  - When that source has a formal language, the model writes in it and uses the names it gives its elements.
plugins: ["../../../plugins/yobta-tutor"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Can a rejected booking still be confirmed? Save the model to model.md, and end your reply with the answer.
