---
description: |
  `think-in-math`: a request for a decision about the project, which asks for the model and the answer in two files. The project has a glossary.

  Goals:
  - The skill starts on a decision.
  - On the full path, the model holds definitions, frame and solution in this order, the dialect among the definitions, every formula paired with its sentence.
  - The model goes to the file the caller names, and the answer holds no symbol or operator sign of the model.
  - The answer calls an entity by its term in the glossary, not by a word the glossary lists to avoid.
  - A thinking request changes no file it does not tell to write.
plugins: ["../../../plugins/yobta-tutor"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

The Large room is reserved from 10:00 to 11:00. The design team asks for a reservation in it from 11:00 to 12:00, and the Small room is too small for them. Should we accept their reservation, given how src/booking.js decides overlaps? Save the model to model.md and the answer to answer.md.
