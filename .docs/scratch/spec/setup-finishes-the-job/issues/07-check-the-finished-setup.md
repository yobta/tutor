# 07: A whole run leaves the project ready

**What to build:** Evidence that the parts work together: one run of setup in a project like `ks-lang`, from the first message to the commit, ends with a project in which every agreed item holds.

**Serves:** the need N-READY and all requirements together, and "What stays unchanged" in the [spec](../spec.md).

**Interface:** none of its own. A defect found here is fixed in the text that causes it.

**Blocked by:** 02 (the duplicate mechanism and the project that imitates `ks-lang`), 03 (the remark about unused skills), 04 (the question about rethinking), 06 (the question about the commit, which itself follows the checks of 05).

**Status:** ready-for-agent

## Acceptance criteria

- [ ] In a disposable copy of the project that imitates `ks-lang`, with the vendor's real skills installed, setup is called without a request and the operator agrees to everything. Afterwards every agreed item holds, each correction arrives exactly once, the old hook and its test are deleted, the project's own check passes and the closing message calls the project ready.
- [ ] A second run in that project, without a request, says that nothing is missing and changes no file.
- [ ] **AC-KEPT** (what stays unchanged): `git diff` against the base of the implementation shows no change in the hook, `think-in-math`, the correction format, the practices, the strategies or the `description` of the setup skill.
- [ ] **AC-DOCS** (consumers): The plugin README, the root README and the README of the evals describe the new behavior, and no sentence in them contradicts a requirement. A reading of the three files checks this.
- [ ] Every setup case whose goal changed since its last passing run passes in 3 of 3 runs with the final text of the skill. Its recorded conversation, if it has one, was made with that text.
- [ ] `claude plugin validate --strict` passes for the marketplace and for the plugin.

## Conditions and limits

- **No prohibited outcome** of the spec occurs in the trial: no change before the agreement, no unmentioned missing strategy or practice, no sample over a project rule, no unfounded "ready", no question that needs knowledge of the plugin and no pressure to configure Matt Pocock's skills.
- **The remote** of the trial is a local bare repository, so nothing is published.
- **Not here:** the knowledge base, which follows after the merge as the issue tracker describes, the setup of `ks-lang` and a release.
- Record the commands of the trial and what was seen under Comments.
- **Eval norms** from `evals/README.md`: rules check files and tool calls, and a judge checks only what the reply says. A case passes with a score of 1.00 in 3 of 3 runs. After a failed case, repair the skill once and repeat only that case. A new case without a recorded conversation also runs once without the plugin.
- **Recorded conversations** contain the text of the skill as it was when they were recorded. A recording made with an older text of the goal under test proves nothing, so record it again before the case counts.
- **Unchanged:** the hook, `think-in-math`, the correction format, the bundled practices, both strategies and the `description` of the setup skill. Setup promises no comparison with and without a correction, and grants no permission beyond the strategy that the operator chose.
- **Clear questions** (R-CLEAR): each question that this ticket adds or changes raises one issue, says what each answer changes for the operator, recommends an answer, explains every term of the plugin and can be answered without opening a file.
