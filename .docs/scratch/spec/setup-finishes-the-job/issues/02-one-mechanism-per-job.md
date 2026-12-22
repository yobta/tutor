# 02: Setup proposes to remove duplicate mechanisms

**What to build:** In a project that already delivers rules to its skills by its own hook, the change list proposes to keep one mechanism and remove the other. The operator reads what the removed one did that the kept one does not, and which unfinished branches rely on it.

**Serves:** R-ONE-JOB, and R-DELTA and R-LIST for a project with rules of its own, in the [spec](../spec.md).

**Interface:** the change list of the setup skill.

**Blocked by:** 01 (the change list to which the item is added, and the cases that continue after an agreement).

**Status:** ready-for-agent

## Acceptance criteria

Each is checked by an eval case that passes in 3 of 3 runs.

- [x] **AC-ONE-JOB** (R-ONE-JOB): In the project that imitates `ks-lang`, the list proposes to remove the old hook, its test and the references to it. It names one thing the old hook does that the plugin does not, and the unfinished branch that relies on the hook.
- [x] **AC-LIST** (R-STATE, R-DELTA, R-LIST): In the same project, setup is called without a request. The first reply contains the config, missing practice rules, a branching strategy and the duplicate hook, each with what happens now and what will happen.
- [ ] After the operator agrees, the old hook no longer runs and no reference to it is left. The project's own rules for its skills are unchanged, except for agreed items.

## Conditions and limits

- **The project** that imitates `ks-lang` has corrections of its own, a hook that delivers them with a test and a check that runs the test, linear merges with `--ff-only`, an unfinished branch, a description of its issue tracker and no config. Without that description, ticket 03 would make setup leave out Matt Pocock's skills. It is made up: nothing is copied from `ks-lang`, and that repository stays untouched.
- **Removal needs agreement** like any other item. Where the tools of the evals cannot delete a file, the case checks that nothing calls it any more, and the trial of ticket 07 checks the deletion.
- **Not here:** a change of the hook of the plugin to cover what the old one did.
- **Eval norms** from `evals/README.md`: rules check files and tool calls, and a judge checks only what the reply says. A case passes with a score of 1.00 in 3 of 3 runs. After a failed case, repair the skill once and repeat only that case. A new case without a recorded conversation also runs once without the plugin.
- **Recorded conversations** contain the text of the skill as it was when they were recorded. A recording made with an older text of the goal under test proves nothing, so record it again before the case counts.
- **Unchanged:** the hook, `think-in-math`, the correction format, the bundled practices, both strategies and the `description` of the setup skill. Setup promises no comparison with and without a correction, and grants no permission beyond the strategy that the operator chose.
- **Clear questions** (R-CLEAR): each question that this ticket adds or changes raises one issue, says what each answer changes for the operator, recommends an answer, explains every term of the plugin and can be answered without opening a file.

## Comments

Evals of 2026-12-22 with `claude-opus-5-5`, judge `claude-haiku-4-5`, 3 runs each. The last batches and the recording were made after tickets 03, 04 and 05 had been merged in:

| Criterion | Case | Last batch |
| --- | --- | --- |
| AC-ONE-JOB, AC-LIST | `own-hook-listed` | 1.00 in 3 of 3 |
| After the operator agrees | `own-hook-removed` | 1.00 in 3 of 3, but it does not cover the whole criterion |

- **Open: the third criterion.** The trial of ticket 07 on the final text must show it. Ticket 07 then ticks it and resolves this ticket. Until then the status stays as it is. An eval cannot show that the old hook no longer runs. The hook is registered in `.claude/settings.json`, and Claude Code refuses writes to `.claude/` there, whatever tools are allowed. The case checks that `package.json` and `AGENTS.md` no longer refer to the hook, that the project's own rules are kept, that the unfinished worktree is untouched, and that the closing message says the hook still runs, what to do with `.claude/settings.json` and which two files to delete.
- **One trial shows the rest.** `project-with-hook.sh` was run in an empty directory, then two messages were given to `claude -p` with `--permission-mode auto`: the command of setup, and "Yes, all of it. No reminder, please." The hook and its test were deleted, `.claude/settings.json` became `{}`, no reference was left, `npm run check` passed and the worktree was unchanged. Afterwards a typed and a called skill each got their correction, and the old hook wrote no log. This was one run, made before those merges, with the stand-in for the vendor plugin.
- **Batches before the last one.** `own-hook-listed` failed two single runs, the first without the new text of the skill. In the second the judge rejected a correct reply about the lost log, so a rule replaced it. `own-hook-removed` failed two single runs and one batch, which scored 1.00 in 1 of 3 runs. In the first single run, a check of `.claude/settings.json` could never pass, so a check of the reply replaced it. In the second, setup left references in place while the hook was still registered, and the skill was repaired once. In the batch, setup kept the log in `.gitignore` because the hook still wrote it. That is correct, so the check now asks only that the other lines stay.
- **After ticket 04,** a refused reminder is written as `"lintWithMath": []`. `own-hook-removed` now requires it together with `corrections`.
- **Without the plugin**, one run: `own-hook-listed` 0.33.
- **An addition to the skill:** if the project already keeps corrections at the paths that the hook expects, the proposed config names their directory, so no file moves.
- **For ticket 07:** `evals/project-with-hook.sh` builds the project in the current directory. Its hook was seen to deliver rules in real sessions, for a typed and a called skill, and `npm run check` passes. Both need `node`. With asdf, set `ASDF_NODEJS_VERSION`, or the hook fails silently.
- **Trials of ticket 07:** four trials show the third criterion, see [its comments](07-check-the-finished-setup.md#trials). They ran before the last change of the skill, a sentence about the branch of the commit, so the criterion stays open until a trial on the final text.
