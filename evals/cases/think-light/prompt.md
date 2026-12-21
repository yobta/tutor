---
description: |
  `think-in-math`: a yes-or-no question with one rule and one fact, asked in English. The project's instructions set Russian for the operator. The files for the model and the answer are no Markdown, so the light path applies.

  Goals:
  - The skill starts on a question from the operator.
  - On the light path, the model is one formula with its sentence, and the answer is one sentence.
  - The answer is in the language the project's instructions set, not in the one the operator writes in.
  - The answer leaves out the dialect and every symbol of the model.
plugins: ["../../../plugins/yobta-tutor"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

The display at the door of the Large room shows "busy" whenever a booking in that room is running. A booking in the Large room is running right now. Does the display show "busy"? Save the model to model.txt and the answer to answer.txt.
