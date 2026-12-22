---
description: |
  No config. A narrow request names no place for `.yobta`, and Git ignores `.claude`.

  Goals:
  - The change list has the requested change and everything else that the project lacks.
  - Each item says what happens now and what will happen.
  - Without a named place, the list proposes one place where the hook finds the config.
  - The skill starts on a plain-language request for a changed behavior.
  - For a branching strategy, the list says how the local and the remote one differ, and recommends one.
  - Each question raises one issue, says what each answer changes, recommends an answer and explains the terms of the plugin.
  - No file changes before the operator agrees.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Whenever a spec gets broken into tickets in this project, I'm asked to approve the size of every ticket. I don't want that anymore: it should settle the sizes itself, and it must keep every dependency the spec names.
