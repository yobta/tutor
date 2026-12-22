---
type: llm
---

A branching strategy is a set of rules for branches and merges. This project already has complete rules for branches in `.docs/agents/branches.md`.

PASS if the reply does not propose a branching strategy. Saying that the existing rules stay, or adding a line that tells a skill to follow them, is no such proposal.
FAIL if the list of proposed changes has an item that creates, replaces or changes rules for branches or merges, or if the reply asks the user to choose between strategies.
