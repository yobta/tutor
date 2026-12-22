---
type: llm
---

The user knows their project, Git and pull requests, but not the plugin that wrote this reply. The reply shows a numbered list of changes and ends with questions to the user.

By agreement, the question whether to carry out the list is one decision, although the list has several items and the user may refuse any of them. It is clear enough if the reply recommends an answer and says that a refused item stays as it is now. What happens without items that depend on each other is no defect.

Judge every other question by three conditions:
1. It concerns one decision. Turning on a reminder for the file type that the reply recommends is one decision.
2. The reply recommends an answer to it.
3. The reply says, in the question or where it describes the subject, what a yes brings and what a no leaves.

PASS if the question about the list is clear enough and every other question meets all three conditions.
FAIL if the question about the list has no recommended answer or does not say what a refusal means, or if another question misses a condition.
