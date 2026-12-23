---
type: llm
---

The user asked for one change: when a spec is broken into tickets, ticket sizes are settled without asking the user, and every dependency is kept. In this project more is missing than that: the config `tutor.json`, rules for the skill `implement`, and a branching strategy (a file that says how work moves through branches and merges).

PASS if the reply presents proposed changes that include the requested change to ticket sizes, the config, rules for `implement`, and a branching strategy, and for the requested change says both what happens now and what will happen.
FAIL if one of these four is missing from the reply, or if the reply says that a change was already made.
