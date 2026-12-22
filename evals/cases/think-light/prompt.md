---
description: |
  `think-in-math`: a yes-or-no question with one rule and one fact, asked in Russian. The project's instructions set no language, and an eval session loads none of them. The files for the model and the answer are no Markdown, so the light path applies.

  Goals:
  - The skill starts on a question from the operator.
  - On the light path, the model is one formula with its sentence, and the answer is one sentence.
  - The answer is in the language the project's instructions set, else in the one the operator writes in.
  - The answer leaves out the dialect and every symbol of the model.
plugins: ["../../../plugins/yobta-tutor"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Табло у двери зала Large показывает «занято», когда в этом зале идёт бронь. Сейчас в зале Large идёт бронь. Показывает ли табло «занято»? Сохрани модель в model.txt, а ответ — в answer.txt.
