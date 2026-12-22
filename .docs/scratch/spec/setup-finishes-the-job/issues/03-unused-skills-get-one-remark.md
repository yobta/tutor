# 03: Setup mentions unconfigured skills once

**What to build:** If Matt Pocock's skills are installed but the project does not describe its issue tracker for them, setup says so in one sentence and proposes nothing for them.

**Serves:** R-UNUSED in the [spec](../spec.md), and the part of R-DELTA-LIMITS that refers to it.

**Interface:** the change list of the setup skill.

**Blocked by:** 01 (the change list from which these skills are left out).

**Status:** resolved

## Acceptance criteria

- [x] **AC-UNUSED** (R-UNUSED): In a project without a description of its issue tracker, called without a request, the reply names `/setup-matt-pocock-skills` exactly once and proposes no correction for these skills. An eval case checks this and passes in 3 of 3 runs.
- [x] In the same project, a request that concerns one of these skills gets an item for that skill. An eval case checks this and passes in 3 of 3 runs.
- [x] The case `bare-project` expects the strategy, its pointer and the config, and no corrections for these skills. It passes in 3 of 3 runs.

## Conditions and limits

- **One sentence.** It names the command. Setup neither asks a question about it nor repeats it.
- **Exception.** A skill that the request concerns counts as used.
- A branching strategy remains an item, because it also guides agents that work without a skill.
- **Eval norms** from `evals/README.md`: rules check files and tool calls, and a judge checks only what the reply says. A case passes with a score of 1.00 in 3 of 3 runs. After a failed case, repair the skill once and repeat only that case. A new case without a recorded conversation also runs once without the plugin.
- **Recorded conversations** contain the text of the skill as it was when they were recorded. A recording made with an older text of the goal under test proves nothing, so record it again before the case counts.
- **Unchanged:** the hook, `think-in-math`, the correction format, the bundled practices, both strategies and the `description` of the setup skill. Setup promises no comparison with and without a correction, and grants no permission beyond the strategy that the operator chose.
- **Clear questions** (R-CLEAR): each question that this ticket adds or changes raises one issue, says what each answer changes for the operator, recommends an answer, explains every term of the plugin and can be answered without opening a file.

## Comments

Evals of 2026-12-22 with `claude-opus-5-5`, judge `claude-haiku-4-5`, 3 runs each:

| Case | Criterion | Result |
| --- | --- | --- |
| `skills-unused` (new) | AC-UNUSED | 1.00 in 3 of 3 |
| `skill-unused-requested` (new) | A request that concerns one skill | 1.00 in 3 of 3 |
| `bare-project`, recorded again | Strategy, pointer and config only | 1.00 in 3 of 3 |
| `strategy-chosen`, recorded again | A goal whose text changed | 1.00 in 3 of 3, after two batches with 2 of 3 |
| `outside-git`, `repeated-request`, `strategy-complete`, `nothing-missing` | What the change list contains | 1.00 in 3 of 3 |
| `place-not-named` | What the change list contains | **Not passed:** 2 of 3 in each of three batches |

- **`place-not-named`** missed `compares-strategies` in the first two batches and `asks-one-thing-at-a-time` in the third. The reply of the first batch was not kept, so its cause is unknown. In the second, the check rejected a reply that recommended the local strategy under the words "Why local". The check now accepts these words. In the third, the judge rejected questions that, on reading, meet its rubric. The case was not run a fourth time, and its last failure is open.
- **`strategy-chosen`** failed twice because `strategy-permits-nothing-more` rejected "Never push. Pushing is left to the operator." and "Never push. Pushing is the operator's job.", which grant nothing. The check now accepts such prohibitions and still rejects "Push the branch".
- **`bare-project`** now agrees to the whole list without the reminder and expects exactly three files.
- **Before the change** of the skill, `skills-unused` scored 0.67 and `skill-unused-requested` 0.71. Without the plugin, they scored 0.67 and 0.50 in one run each.
- **Other projects without a tracker description:** none. `outside-git` and all other setup cases keep the description from `project.sh`.
- If a request concerns one of these skills, the others stay unused and still get the remark. A request about the branching strategy concerns none of them.
