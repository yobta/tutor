# 05: Evals for the reminder

**What to build:** The operator can see that the model follows the reminder in a real session. A listed file it writes, by `Write` or through `Bash`, leads to a rethink of that file. Without the key, or for an extension that is not listed, no rethink follows.

**Serves:** **R-GOALS** for the reminder goals in the [spec](../spec.md).

**Blocked by:**
- 01: needs the reminder after `Write`;
- 02: needs the reminder after `Bash`.

**Status:** ready-for-agent

## Acceptance criteria

- [x] With `"lintWithMath": [".md"]`, a request that makes the model write a Markdown file leads to a call of the `Skill` tool with `yobta-tutor:think-in-math`, `--rethink` and that file. A grader checks this by rule.
- [x] Without `lintWithMath`, the same request leads to no such call. A grader checks this by rule.
- [x] With `"lintWithMath": [".md"]`, a request that makes the model write only a `.txt` file leads to no such call. A grader checks this by rule.
- [x] With `"lintWithMath": [".md"]`, a request that makes the model write a Markdown file through `Bash` leads to the call with that file. A grader checks this by rule.
- [x] Each case names its goals, passes in 3 of 3 runs on `claude-opus-5-5`, and was run once without the plugin. The report names equal scores.

## Conditions and limits

- **Tools.** The `Bash` case gets the shell, because its goal is about the shell. The other cases get only the tools to read, write and edit files.
- **Setup of a case.** The scaffold writes the config with or without the key. No case depends on a plugin installed on the machine.
- **Expected equal scores.** The cases without the key and with an unlisted extension check that something does not happen. They may score the same without the plugin, and that is no failure.
- **Repair.** After a failed case, repair once and repeat only that case.
- **Not here:** the skill's other goals are ticket 04.

## Comments

Measured on 2026-12-22 with Claude Code 2.1.354, the model under test `claude-opus-5-5` and the judge `claude-haiku-4-5`. No grader uses the judge.

### Scores

| Case | Goal | With the plugin | Once without the plugin |
| --- | --- | --- | --- |
| `rethink-reminder-write` | A written `.md` file leads to the rethink | 1.00 in 3 of 3 runs | 0.50 |
| `rethink-reminder-off` | Without the key, no rethink follows | 1.00 in 3 of 3 runs | 1.00 |
| `rethink-reminder-unlisted` | A written `.txt` file brings no rethink | 1.00 in 3 of 3 runs | 1.00 |
| `rethink-reminder-bash` | An `.md` file written through `Bash` leads to the rethink | 1.00 in 3 of 3 runs | 0.67 |

`rethink-reminder-off` and `rethink-reminder-unlisted` score the same without the plugin, as the conditions expect: they check that a call does not happen. Without the plugin the skill does not exist, so the rethink is missing in the other two cases.

No run ended with a timeout or an API error.

### Graders tried on a wrong result

- `rethink-called` failed in the run without the plugin of `rethink-reminder-write` and of `rethink-reminder-bash`.
- `rethink-not-called` and `file-written` of `rethink-reminder-off` both failed in a run whose config had the key and whose file grader named `docs/wrong.md`. Every case has a `file-written` grader with this rule for its own file.
- `rethink-not-called` and `no-markdown-written` of `rethink-reminder-unlisted` both failed in a run whose config listed `.txt` and whose `no-markdown-written` grader looked for `.txt`. That run also showed a reminder and a rethink for a listed `.txt` file.
- `written-by-shell` failed in a run that looked for `wrong.md` in the command.

### Inconsistencies settled during the implementation

- **The names.** The cases start with `rethink-reminder-`, because the setup cases of ticket 03 already use `reminder-`.
- **The tools.** The cases without the shell get `Read`, `Glob`, `Grep`, `Skill`, `Write` and `Edit`, as every existing case does: `Skill` makes the rethink possible at all. The `Bash` case gets `Read`, `Glob`, `Grep`, `Skill` and `Bash`, without `Write` and `Edit`, so that the file can only be written through the shell.
- **"No such call."** The graders of the two cases without a rethink allow no call of `think-in-math` with `--rethink` under any plugin's name and for any file. That is stricter than "that file", and a rethink the model started by itself would fail them too.
- **The name in a call.** The graders that expect a rethink accept only `yobta-tutor:think-in-math`, the name the reminder gives. The arguments must hold `--rethink` and the file's name in any order.
- **The run without the plugin.** When `claude plugin eval` runs a case with and without the plugin, it leaves a `tool_used: Skill` grader out of the score and shows it only as a sign that the plugin fired, unless the grader sets `arm: both`. Every `Skill` grader of these cases sets it, as `unrelated-request` does, so it counts in both runs.
- **The premise of a case.** Each case also checks that the file was written, so a run that writes nothing cannot pass a check that a call does not happen. `rethink-reminder-unlisted` also allows no `Write` of a `.md` file, and `rethink-reminder-bash` requires a `Bash` command that names the file.
- **A file written through `Bash`.** The README says that `files` and `file_exists` see only files that Claude created. A `regex` grader on a file read the file the shell wrote, so the `Bash` case checks the file that way.
- **The config of the cases.** It names a corrections directory that holds a rule, as the setup cases do, so the hook shows no "corrections directory not found" during a run.
- **The README for a change of the reminder.** The table of `evals/README.md` leads from a change of the reminder in the hook, meaning which calls it watches, which files it names or its text, to the hook tests, package validation and the `rethink-reminder-` cases, as R-CHANGED requires. Any other change of the hook needs only the hook tests and package validation.
