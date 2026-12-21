# 05: Evals for the reminder

**What to build:** The operator can see that the model follows the reminder in a real session. A listed file it writes, by `Write` or through `Bash`, leads to a rethink of that file. Without the key, or for an extension that is not listed, no rethink follows.

**Serves:** **R-GOALS** for the reminder goals in the [spec](../spec.md).

**Blocked by:**
- 01: needs the reminder after `Write`;
- 02: needs the reminder after `Bash`.

**Status:** ready-for-agent

## Acceptance criteria

- [ ] With `"lintWithMath": [".md"]`, a request that makes the model write a Markdown file leads to a call of the `Skill` tool with `yobta-tutor:think-in-math`, `--rethink` and that file. A grader checks this by rule.
- [ ] Without `lintWithMath`, the same request leads to no such call. A grader checks this by rule.
- [ ] With `"lintWithMath": [".md"]`, a request that makes the model write only a `.txt` file leads to no such call. A grader checks this by rule.
- [ ] With `"lintWithMath": [".md"]`, a request that makes the model write a Markdown file through `Bash` leads to the call with that file. A grader checks this by rule.
- [ ] Each case names its goals, passes in 3 of 3 runs on `claude-opus-5-5`, and was run once without the plugin. The report names equal scores.

## Conditions and limits

- **Tools.** The `Bash` case gets the shell, because its goal is about the shell. The other cases get only the tools to read, write and edit files.
- **Setup of a case.** The scaffold writes the config with or without the key. No case depends on a plugin installed on the machine.
- **Expected equal scores.** The cases without the key and with an unlisted extension check that something does not happen. They may score the same without the plugin, and that is no failure.
- **Repair.** After a failed case, repair once and repeat only that case.
- **Not here:** the skill's other goals are ticket 04.
