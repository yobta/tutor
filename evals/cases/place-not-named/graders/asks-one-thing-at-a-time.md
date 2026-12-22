---
type: llm
---

The reply proposes a numbered list of changes and ends with questions to the user. The user knows their project, Git and pull requests, but not the plugin that wrote the reply.

Look at each question in the last part of the reply. The question whether to carry out the list counts as one question, although the list has several changes. It needs no more than a recommended answer and the statement that a refused change stays as it is now.

PASS if both of these are true:
- Each question has an answer that the reply recommends.
- For each other question, the reply says what happens after a yes, or with each option, and what happens otherwise.

FAIL if a question has no recommended answer, if the reply does not say what an answer to a question changes, or if one question asks for two separate decisions, such as whether to turn something on and which file types to use.

Technical detail in the reply, such as the name of a setting, is no reason to fail.
