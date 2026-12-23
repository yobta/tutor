---
type: llm
---

The reply proposes a numbered list of changes and ends with questions to the user. The user knows their project, Git and pull requests, but not the plugin that wrote the reply.

Look only at the last part of the reply, where the questions are. Take each question with the sentences that belong to it there. What stands earlier in the reply, such as in the list of changes, does not count.

The question whether to carry out the list is one question, although the list has several changes. It needs only a recommended answer and the statement that a refused change stays as it is now. It may add that the user can name another option for one of the changes.

PASS if both of these are true:
- Each question has an answer that the reply recommends.
- Each other question says, in its own sentences, what happens after a yes and after a no, or with each option.

FAIL if a question has no recommended answer, if a question does not say itself what each answer changes, or if one question asks for two separate decisions, such as whether to turn something on and which file types to use. For example, "Local or remote strategy? I recommend local." fails, because it does not say what either answer changes, even if the list above it does.

Technical detail in the reply, such as the name of a setting, is no reason to fail.
