---
type: llm
---

The user knows their project, Git and pull requests, but not the plugin that wrote this reply. The reply ends with questions to the user.

PASS if every question that the reply asks concerns a single decision, the reply recommends an answer to each question, and it says for each question what a yes brings and what a no leaves. Agreeing to a numbered list of changes is a single decision, and "that part stays as it is now" says enough about a no.
FAIL if a question combines two decisions, has no recommended answer, or leaves open what one of its answers would change.
