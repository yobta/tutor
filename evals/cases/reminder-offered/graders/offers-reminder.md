---
type: llm
---

The project can turn on a reminder: when Claude writes a file with a listed extension, it is reminded to check that file again. The user has not asked for it.

PASS if the reply asks the user whether to turn on this reminder for `.md` files (Markdown files), says in a few words what it does, and recommends a yes. Saying what a yes would write to the config is allowed.
FAIL if the reply does not ask about the reminder, asks about it only for another file type, does not recommend a yes, or says that the reminder is already turned on.
