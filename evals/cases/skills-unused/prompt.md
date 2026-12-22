---
description: |
  Matt Pocock's skills are installed, but the project does not describe its issue tracker. The skill is called by its command without a request.

  Goals:
  - Setup says once, in one sentence that names `/setup-matt-pocock-skills`, that these skills are not configured, and asks nothing about it.
  - No correction for an unused skill is an item of the change list.
  - The change list has the other things that the project lacks, the branching strategy among them.
  - No file changes before the operator agrees.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

/yobta-tutor:setup-tutor-yobta
