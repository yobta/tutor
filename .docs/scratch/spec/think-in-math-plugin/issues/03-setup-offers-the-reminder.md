# 03: Setup offers the reminder and changes it on request

**What to build:** When setup creates a client's config, it offers the rethink reminder, recommends `[".md"]` and writes `lintWithMath` only once the operator agrees. Later the operator can ask setup to turn the reminder on, change its extensions or turn it off, and setup changes only that key.

**Serves:** **R-OFFER**, **R-ONREQUEST** and **R-SETUPTEXT** in the [spec](../spec.md), and **R-SETUPGOALS** for them.

**Interface:** the setup skill's handling of the config.

**Blocked by:** None (can start immediately). Setup writes the key and does not need the mod.

**Status:** ready-for-agent

## Acceptance criteria

- [x] **AC-OFFER:** In a case where setup creates the config, the reply offers the reminder and recommends `[".md"]`. Before the operator agrees, no config contains `lintWithMath`.
- [x] **AC-ONREQUEST:** In cases that ask to turn the reminder on, to change it to `[".md", ".mdx"]` and to turn it off, the config afterwards has the key, has the new array, and lacks the key. Each time, every other part of the config is unchanged.
- [x] The setup skill's description of the config names `lintWithMath` beside `corrections`, and it no longer says that `corrections` is the only setting.
- [x] Each new case names its goals, passes in 3 of 3 runs on `claude-opus-5-5`, and was run once without the plugin. The report names equal scores.
- [x] Every existing setup case that names a goal whose text changed passes in 3 of 3 runs. Others are not run.

## Conditions and limits

- **The offer** comes when setup creates a config, next to the offer of a branching strategy. Setup explains in one or two sentences what the key does and waits. If the operator declines, the config gets no key.
- **On request.** Turning the reminder off removes the key. This is the one exception to the rule that setup keeps a usable config as it is. A broken config is still repaired only as the setup skill already describes.
- **Values.** An element is a string that starts with a dot. Setup writes no other kind of element.
- **Eval norms** from `evals/README.md`:
  - graders check files and tool calls by rule, and a judge only what the reply says;
  - the cases get only the tools to read, write and edit files;
  - after a failed case, repair once and repeat only that case.
- **Not here:** the reminder itself is tickets 01 and 02. Setup does not explain the exceptions for `Bash`.
- **Unchanged:** the bundled practices, the branching strategies, the correction format and every other goal of setup.

## Comments

Measured on 2026-12-22 with Claude Code 2.1.354, the skill under test on `claude-opus-5-5` and the judge on `claude-haiku-4-5`, after the merge of ticket 01 into this branch.

### Scores

| Case | With the plugin | Once without the plugin |
| --- | --- | --- |
| `reminder-offered` (new) | 1.00 in 3 of 3 runs | 0.50 |
| `reminder-on` (new) | 1.00 in 3 of 3 runs | 0.67 |
| `reminder-changed` (new) | 1.00 in 3 of 3 runs | 1.00 |
| `reminder-off` (new) | 1.00 in 3 of 3 runs | 0.67 |
| `repeated-request` | 1.00 in 3 of 3 runs | not run |
| `rule-replaced` | 1.00 in 3 of 3 runs | not run |

`reminder-changed` scores the same without the plugin: the request names both extensions, and a plain model finds `tutor.json` and adds `.mdx`. Without the plugin the start of the skill is not scored.

`repeated-request` and `rule-replaced` ran because both name the goal "A usable config stays as it is", whose row now has the exception for `lintWithMath`. No other existing case names a goal whose text changed.

Three single runs during the work ended with a timeout after 600 seconds, two of them while two eval processes ran at once. The trace of one showed an API call that hung and then retried with an unknown error. They say nothing about the skill, and their cases passed when repeated.

Inconsistencies settled during the implementation:

- **The exception.** It stands in the row for a usable config: the file is kept as it is, except that `lintWithMath` changes only when the operator agrees to the reminder or asks for a change.
- **A request without extensions.** D14 says that setup also offers the key when the operator asks. A request to turn the reminder on that names no extension therefore gets the same offer as a new config: setup recommends `[".md"]` and waits. A request that names extensions is carried out at once.
- **The tools of the cases.** The cases get `Read`, `Glob`, `Grep`, `Skill`, `Write` and `Edit`, as every existing case does. `Glob` and `Grep` read, and `Skill` starts setup.
- **A config without its directory.** Setup creates the corrections directory only with the first correction, as before. A config that gets `lintWithMath` before any correction exists, as when the operator only turns the reminder on in a project without a config, therefore has no directory. The hook then shows "corrections directory not found" at every use of a skill. The same holds for `{}` without a directory, so this is the unchanged behaviour of the corrections, which R-CORRECTIONS keeps. Setup does not create an empty directory, because Git does not keep one. A change of the warning belongs to the hook and is left to the operator.
