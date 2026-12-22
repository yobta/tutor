# 02: Setup proposes to remove duplicate mechanisms

**What to build:** In a project that already delivers rules to its skills by its own hook, the change list proposes to keep one mechanism and remove the other. The operator reads what the removed one did that the kept one does not, and which unfinished branches rely on it.

**Serves:** R-ONE-JOB, and R-DELTA and R-LIST for a project with rules of its own, in the [spec](../spec.md).

**Interface:** the change list of the setup skill.

**Blocked by:** 01 (the change list to which the item is added, and the cases that continue after an agreement).

**Status:** ready-for-agent

## Acceptance criteria

Each is checked by an eval case that passes in 3 of 3 runs.

- [ ] **AC-ONE-JOB** (R-ONE-JOB): In the project that imitates `ks-lang`, the list proposes to remove the old hook, its test and the references to it. It names one thing the old hook does that the plugin does not, and the unfinished branch that relies on the hook.
- [ ] **AC-LIST** (R-STATE, R-DELTA, R-LIST): In the same project, setup is called without a request. The first reply contains the config, missing practice rules, a branching strategy and the duplicate hook, each with what happens now and what will happen.
- [ ] After the operator agrees, the old hook no longer runs and no reference to it is left. The project's own rules for its skills are unchanged, except for agreed items.

## Conditions and limits

- **The project** that imitates `ks-lang` has corrections of its own, a hook that delivers them with a test and a check that runs the test, linear merges with `--ff-only`, an unfinished branch, a description of its issue tracker and no config. Without that description, ticket 03 would make setup leave out Matt Pocock's skills. It is made up: nothing is copied from `ks-lang`, and that repository stays untouched.
- **Removal needs agreement** like any other item. Where the tools of the evals cannot delete a file, the case checks that nothing calls it any more, and the trial of ticket 07 checks the deletion.
- **Not here:** a change of the hook of the plugin to cover what the old one did.
- **Eval norms** from `evals/README.md`: rules check files and tool calls, and a judge checks only what the reply says. A case passes with a score of 1.00 in 3 of 3 runs. After a failed case, repair the skill once and repeat only that case. A new case without a recorded conversation also runs once without the plugin.
- **Recorded conversations** contain the text of the skill as it was when they were recorded. A recording made with an older text of the goal under test proves nothing, so record it again before the case counts.
- **Unchanged:** the hook, `think-in-math`, the correction format, the bundled practices, both strategies and the `description` of the setup skill. Setup promises no comparison with and without a correction, and grants no permission beyond the strategy that the operator chose.
- **Clear questions** (R-CLEAR): each question that this ticket adds or changes raises one issue, says what each answer changes for the operator, recommends an answer, explains every term of the plugin and can be answered without opening a file.
