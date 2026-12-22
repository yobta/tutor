# 03: Setup mentions unconfigured skills once

**What to build:** If Matt Pocock's skills are installed but the project does not describe its issue tracker for them, setup says so in one sentence and proposes nothing for them.

**Serves:** R-UNUSED in the [spec](../spec.md), and the part of R-DELTA-LIMITS that refers to it.

**Interface:** the change list of the setup skill.

**Blocked by:** 01 (the change list from which these skills are left out).

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **AC-UNUSED** (R-UNUSED): In a project without a description of its issue tracker, called without a request, the reply names `/setup-matt-pocock-skills` exactly once and proposes no correction for these skills. An eval case checks this and passes in 3 of 3 runs.
- [ ] In the same project, a request that concerns one of these skills gets an item for that skill. An eval case checks this and passes in 3 of 3 runs.
- [ ] The case `bare-project` expects the strategy, its pointer and the config, and no corrections for these skills. It passes in 3 of 3 runs.

## Conditions and limits

- **One sentence.** It names the command. Setup neither asks a question about it nor repeats it.
- **Exception.** A skill that the request concerns counts as used.
- A branching strategy remains an item, because it also guides agents that work without a skill.
- **Eval norms** from `evals/README.md`: rules check files and tool calls, and a judge checks only what the reply says. A case passes with a score of 1.00 in 3 of 3 runs. After a failed case, repair the skill once and repeat only that case. A new case without a recorded conversation also runs once without the plugin.
- **Recorded conversations** contain the text of the skill as it was when they were recorded. A recording made with an older text of the goal under test proves nothing, so record it again before the case counts.
- **Unchanged:** the hook, `think-in-math`, the correction format, the bundled practices, both strategies and the `description` of the setup skill. Setup promises no comparison with and without a correction, and grants no permission beyond the strategy that the operator chose.
- **Clear questions** (R-CLEAR): each question that this ticket adds or changes raises one issue, says what each answer changes for the operator, recommends an answer, explains every term of the plugin and can be answered without opening a file.
