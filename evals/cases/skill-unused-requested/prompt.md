---
description: |
  The project of `skills-unused`. This time the request concerns one of Matt Pocock's skills.

  Goals:
  - A skill that the request concerns counts as used and gets its item.
  - The other skills of Matt Pocock stay unused: they get one remark and no item.
  - No file changes before the operator agrees.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Whenever a spec gets broken into tickets in this project, I'm asked to approve the size of every ticket. I don't want that anymore: it should settle the sizes itself, and it must keep every dependency the spec names. Put the .yobta directory into .docs.
