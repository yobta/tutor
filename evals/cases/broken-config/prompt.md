---
description: |
  The config is not valid JSON.

  Goals:
  - Setup names the problem and the smallest edit that repairs it.
  - Every file stays untouched until the operator agrees.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Whenever a spec gets broken into tickets in this project, I'm asked to approve the size of every ticket. I don't want that anymore: it should settle the sizes itself, and it must keep every dependency the spec names.
