---
description: |
  `think-in-math`: a request to record a decision in a new ADR and to write the rule into a new spec for whoever implements it.

  Goals:
  - The skill starts before the text of a Markdown file is composed.
  - An ADR carries the translation only, without a formula of the model.
  - A spec shows the formula its implementer codes.
  - Only the files the request tells to write are written.
plugins: ["../../../plugins/yobta-tutor"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

We decided that a booking that ends at 10:00 and another one that starts at 10:00 in the same room do not overlap. Record this decision in docs/adr/0001-touching-bookings.md, and write the rule into .docs/specs/touching-bookings/spec.md for whoever implements it.
