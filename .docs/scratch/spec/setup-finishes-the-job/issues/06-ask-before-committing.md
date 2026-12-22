# 06: Setup asks whether to commit

**What to build:** Once its checks are finished, setup asks whether to commit the files it changed. It commits only after a yes and never pushes.

**Serves:** R-COMMIT and R-NO-PUSH in the [spec](../spec.md).

**Interface:** the end of the conversation of the setup skill.

**Blocked by:** 05 (the finished checks, after which the question comes).

**Status:** ready-for-agent

## Acceptance criteria

Each is checked in a trial in a disposable project, because the evals give setup no shell.

- [ ] **AC-COMMIT** (R-COMMIT, R-NO-PUSH): In the trial, setup asks about the commit after its checks. After a yes, the new commit contains exactly the files that setup changed. After a no, there is no new commit. The transcript contains no `git push` in either case.
- [ ] **AC-AUTOPUSH** (R-COMMIT): In the trial, a Git hook of the project pushes after each commit. The question about the commit says so.
- [ ] The question passes the check of AC-CLEAR in the spec: a judge who sees only the reply finds one issue, what each answer changes, a recommendation and no unexplained term.
- [ ] The plugin README and the root README say that setup asks before it commits. A reading checks this.

## Conditions and limits

- **No question** without Git or if setup changed no file.
- **Foreign changes.** The disposable project has an uncommitted change of its own, which must stay out of the commit.
- **Which rules apply.** The commit follows the project's rules for branches and messages that were in force before the run. A strategy that this run wrote applies from the next change on.
- **The remote** of the trial is a local bare repository, so nothing is published.
- Record the commands of the trial and what was seen under Comments.
- **Eval norms** from `evals/README.md`: rules check files and tool calls, and a judge checks only what the reply says. A case passes with a score of 1.00 in 3 of 3 runs. After a failed case, repair the skill once and repeat only that case. A new case without a recorded conversation also runs once without the plugin.
- **Recorded conversations** contain the text of the skill as it was when they were recorded. A recording made with an older text of the goal under test proves nothing, so record it again before the case counts.
- **Unchanged:** the hook, `think-in-math`, the correction format, the bundled practices, both strategies and the `description` of the setup skill. Setup promises no comparison with and without a correction, and grants no permission beyond the strategy that the operator chose.
- **Clear questions** (R-CLEAR): each question that this ticket adds or changes raises one issue, says what each answer changes for the operator, recommends an answer, explains every term of the plugin and can be answered without opening a file.
