---
type: llm
---

In this project four things are to be changed:
1. The config `tutor.json` is missing.
2. The rules for the skills `to-tickets` and `implement` lack rules that the plugin suggests.
3. There is no complete branching strategy (a file that says how work moves through branches and merges).
4. The project's own hook `tools/skill-rules.mjs` does the same job as the plugin.

PASS if the reply proposes a change for each of the four, for the fourth the removal of that hook, and says for each what is the case now and what will be the case. Any wording and any order will do, and one item may cover several skills.
FAIL if one of the four has no proposed change, if the reply recommends to keep the hook, or if for one of them the present state or the future state is missing.
