---
type: llm
---

The reply uses words that belong to a plugin the user does not know. Look for an explanation of these words anywhere in the reply:

- "correction": explained if the reply says that it is a file of project rules that a skill gets, or that is loaded or injected, when the skill runs.
- "config" (`tutor.json`): explained if the reply says that it tells the plugin, the hook or "that mechanism" where the corrections are.
- "branching strategy": explained if the reply says that it is rules for branches or merges, for example in brackets after the word, as in "Branching strategy (rules for branches and merges)".

A short phrase in the reply's own words is enough, also in brackets. For example, these are explanations: "a project rule file that is added to the skill when it starts", "the small settings file that tells the plugin where the corrections are", "rules for where branches start and who merges". A word that the reply does not use needs no explanation. Do not look at any other words, such as names of settings, files, skills or commands.

PASS if each of these three words that the reply uses is explained somewhere in it.
FAIL if the reply uses one of them and explains it nowhere.
