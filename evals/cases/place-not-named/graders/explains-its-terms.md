---
type: llm
---

The user knows their project, Git and pull requests, but not the plugin that wrote this reply. These five words belong to the plugin:
- "correction": a file of project rules that is added to a skill when it runs
- "config": the settings file that lets the plugin find the corrections
- "branching strategy": rules for branches and merges
- "reminder": Claude is prompted to check a file again after writing it
- "hook": the part of the plugin that delivers the corrections

PASS if the reply says, anywhere and in its own words, what each of these five words means that it uses. A few words are enough. A word that it does not use needs no explanation, and other words do not matter.
FAIL if it uses one of these five words and nowhere says what it means.
