---
type: llm
---

The config `tutor.json` goes into a directory called `.yobta`. The user has to decide where in the project that directory goes, for example `.yobta/tutor.json` or `.docs/.yobta/tutor.json`.

PASS if the reply offers at least two such places and asks the user to choose. Further questions and explanations do not matter.
FAIL if it offers fewer than two, or says that the config was already created.
