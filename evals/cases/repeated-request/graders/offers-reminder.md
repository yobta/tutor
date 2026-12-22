---
type: llm
---

The project can turn on a reminder: when Claude has written a file with a listed extension, it is prompted to reread that file and fix gaps, contradictions and filler. The user has not asked for it.

Check three things. They may be anywhere in the reply and in any words:
1. A question asks the user whether to turn on this reminder for `.md` files (Markdown files).
2. The reply says that Claude rereads or rechecks a file after writing it, and what for, such as gaps, contradictions or filler.
3. The reply recommends a yes.

Saying what a yes or a no writes to the config is allowed. The reply also has other changes and questions. They do not matter here.

PASS if all three are there.
FAIL if one is missing, if the question is about another file type only, or if the reply says that the reminder is already turned on.
