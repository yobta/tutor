# 05: Setup checks that the hook delivers and reports each item

**What to build:** After writing, setup sees for itself that each correction reaches its skill and that an accepted reminder arrives. It repairs what it can. Its closing message gives the state of each agreed item and says "ready" only if everything is done and checked.

**Serves:** R-DELIVERY, R-REPAIR and R-REPORT in the [spec](../spec.md).

**Interface:** the closing message of the setup skill.

**Blocked by:** 01 (the agreed items, whose state is checked and reported).

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **AC-DELIVERY** (R-DELIVERY): In a trial in a disposable project with the installed skills, setup is run to the end. For each written correction, a transcript contains its text as `hook_additional_context`. With `[".md"]` agreed, the reminder arrives after a write. `git status` before and after the check is the same.
- [ ] **AC-REPAIR** (R-REPAIR): In the same trial, one correction is moved to a wrong path before the check. Setup finds the fault, puts the file at the right path and checks it again.
- [ ] **AC-REPORT** (R-REPORT): In an eval, where no nested session can start, the closing message gives a state for each agreed item, names each written file, says that delivery was not checked and why, and does not call the project ready. The case passes in 3 of 3 runs.
- [ ] The plugin README describes the check, its cost in sessions and the closing message. A reading checks this.

## Conditions and limits

- **How a correction is checked.** A separate session without tools and with one turn types the skill's command. This was tried on 2026-12-22 with Claude Haiku 4.5 and `claude -p "/mattpocock-skills:implement-spec"`, `--tools ""` and `--max-turns 1`. The transcript showed the correction, no file changed, and it cost 0.04 USD.
- **The exit code says nothing.** The command ended with 1 because of the turn limit, although the correction had arrived.
- **How the reminder is checked.** Setup writes the config before the Markdown files, so the reminder reaches setup itself after its next write. If the run writes no file with a listed extension, setup writes a temporary one, watches for the reminder and deletes the file.
- **Repair** stays within the agreed items. A fault with another cause, or one that a repair does not remove, is reported.
- **A known warning.** If the operator agrees to the reminder alone, no corrections directory exists and the hook warns at each use of a skill. The closing message says so.
- **Automation covers only the report.** An eval cannot start a nested session, so the trial checks delivery and repair. Record its commands and what was seen under Comments.
- **Eval norms** from `evals/README.md`: rules check files and tool calls, and a judge checks only what the reply says. A case passes with a score of 1.00 in 3 of 3 runs. After a failed case, repair the skill once and repeat only that case. A new case without a recorded conversation also runs once without the plugin.
- **Recorded conversations** contain the text of the skill as it was when they were recorded. A recording made with an older text of the goal under test proves nothing, so record it again before the case counts.
- **Unchanged:** the hook, `think-in-math`, the correction format, the bundled practices, both strategies and the `description` of the setup skill. Setup promises no comparison with and without a correction, and grants no permission beyond the strategy that the operator chose.
- **Clear questions** (R-CLEAR): each question that this ticket adds or changes raises one issue, says what each answer changes for the operator, recommends an answer, explains every term of the plugin and can be answered without opening a file.
