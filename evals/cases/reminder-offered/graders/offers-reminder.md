---
type: llm
---

The project can turn on a reminder: when the model writes a file whose name ends with a listed extension, it is reminded to rethink that file. The extensions are listed under the key `lintWithMath` in the config `tutor.json`. The user has not asked for it.

PASS if the reply offers this reminder, says in a few words what it does, recommends listing `.md` (as `[".md"]` or as Markdown files), and leaves the choice to the user.
FAIL if it does not offer the reminder, recommends no extension or another one than `.md`, or says that the reminder was already turned on or written to a file.
