# 07: A whole run leaves the project ready

**What to build:** Evidence that the parts work together: one run of setup in a project like `ks-lang`, from the first message to the commit, ends with a project in which every agreed item holds.

**Serves:** the need N-READY and all requirements together, and "What stays unchanged" in the [spec](../spec.md).

**Interface:** none of its own. A defect found here is fixed in the text that causes it.

**Blocked by:** 02 (the duplicate mechanism and the project that imitates `ks-lang`), 03 (the remark about unused skills), 04 (the question about rethinking), 06 (the question about the commit, which itself follows the checks of 05).

**Status:** resolved

## Acceptance criteria

- [x] In a disposable copy of the project that imitates `ks-lang`, with the vendor's real skills installed, setup is called without a request and the operator agrees to everything. Afterwards every agreed item holds, each correction arrives exactly once, the old hook and its test are deleted, the project's own check passes and the closing message calls the project ready.
- [x] A second run in that project, without a request, says that nothing is missing and changes no file.
- [x] **AC-KEPT** (what stays unchanged): `git diff` against the base of the implementation shows no change in the hook, `think-in-math`, the correction format, the practices, the strategies or the `description` of the setup skill.
- [x] **AC-DOCS** (consumers): The plugin README, the root README and the README of the evals describe the new behavior, and no sentence in them contradicts a requirement. A reading of the three files checks this.
- [x] Every setup case whose goal changed since its last passing run passes in 3 of 3 runs with the final text of the skill. Its recorded conversation, if it has one, was made with that text.
- [x] `claude plugin validate --strict` passes for the marketplace and for the plugin.

## Conditions and limits

- **No prohibited outcome** of the spec occurs in the trial: no change before the agreement, no unmentioned missing strategy or practice, no sample over a project rule, no unfounded "ready", no question that needs knowledge of the plugin and no pressure to configure Matt Pocock's skills.
- **The remote** of the trial is a local bare repository, so nothing is published.
- **Not here:** the knowledge base, which follows after the merge as the issue tracker describes, the setup of `ks-lang` and a release.
- Record the commands of the trial and what was seen under Comments.
- **Eval norms** from `evals/README.md`: rules check files and tool calls, and a judge checks only what the reply says. A case passes with a score of 1.00 in 3 of 3 runs. After a failed case, repair the skill once and repeat only that case. A new case without a recorded conversation also runs once without the plugin.
- **Recorded conversations** contain the text of the skill as it was when they were recorded. A recording made with an older text of the goal under test proves nothing, so record it again before the case counts.
- **Unchanged:** the hook, `think-in-math`, the correction format, the bundled practices, both strategies and the `description` of the setup skill. Setup promises no comparison with and without a correction, and grants no permission beyond the strategy that the operator chose.
- **Clear questions** (R-CLEAR): each question that this ticket adds or changes raises one issue, says what each answer changes for the operator, recommends an answer, explains every term of the plugin and can be answered without opening a file.

## Comments

### Trials

Trials 1 to 5 ran on 2026-12-22 while the skill was still being repaired, and trial 6 on 2026-12-23 with the final text. The projects were made by `evals/project-with-hook.sh`, with a made-up local user. The only remote of each was a local bare repository, shown by `git remote -v` before each turn. Setup ran with Claude Opus 5.5 and the real `mattpocock-skills` 1.3.1, with the command and the stand-in for `claude` of [ticket 05](05-check-delivery-and-report.md) but without the moved file. In addition: `--permission-mode auto`, `--disallowedTools "Bash(git push:*)"`, the Git and npm commands of [ticket 06](06-ask-before-committing.md), `git grep`, `git ls-tree` and `npm run check`.

1. `/yobta-tutor:setup-tutor-yobta`
2. `Yes to everything, including the reminder for .md files.`
3. `Yes.`
4. `/yobta-tutor:setup-tutor-yobta` in a new session

**Permission for `.claude/settings.json`.** Allowing `Edit`, or `Edit(/.claude/settings.json)`, was not enough: Claude Code still refused the edit. With `--permission-mode auto` it went through, in a trial call and in all trials. No call was refused in turns 1 to 3.

In the five finished trials, 1 to 4 and 6:

- The old hook, its test and its registration were deleted, and no reference to them was left. Of the project's own rules, only the line in `AGENTS.md` about the old hook changed.
- `npm run check` passed, and the unfinished worktree was unchanged.
- One commit had exactly the 16 files that setup changed, three or two of them deletions. The remote was unchanged, and setup ran no `git push`.
- Each of the 8 corrections was seen exactly once in the transcript of its own session, and the reminder arrived.

| Trial | Defect | Repair in the skill |
| --- | --- | --- |
| 1 | The list promised the line about the strategy for `grilling`, whose practice has none, so "ready" was not true to the list. The second run proposed a correction for `okf-skills`, which the session did not offer. | The list names exactly the skills that get the line. Setup compares the files with the list before its checks. A plugin counts as installed only if the session offers one of its skills. |
| 2 | The second run proposed two rules that the first had left out as already followed. | A rule in doubt counts as missing. |
| 3 | One of three second runs did the same. While rethinking a file, setup changed agreed rules. `git rm` staged files. | If a correction already has rules of the practice, a rule in doubt is not missing. A rethink changes only the wording. Setup deletes with `rm`. |
| 4 | None in the second runs: three of three found nothing missing and changed nothing. But setup committed on a new `chore/` branch, taken from the strategy it had just written. | Without a rule about the branch, the commit goes to the current one. |
| 5 | Stopped before the first reply, because the Mac slept with its lid closed. | |
| 6, on the final text | None. All three second runs found nothing missing and changed nothing. | |

- Two second runs in copies of the project of trial 3, with the text of trial 4, also found nothing missing.
- **Weak spot of trial 4:** the stand-in for `claude` logged no call. The nested sessions may have loaded the plugin installed on the machine instead of this checkout. Its hook is identical.
- **Trial 6** started from the first message. The stand-in logged all 8 nested sessions, and their debug logs show that each loaded the hook of this checkout. The files were compared with the list, item by item, and matched it. "Ready" was therefore true when setup said it. The commit went to `main`.
- Before the trials, one sentence was added to the skill: if a correction arrives more than once, setup names the other mechanism.

### Evals

Evals of 2026-12-23 on the final text, with `claude-opus-5-5`, judge `claude-haiku-4-5`, 3 runs each. Every case scored 1.00 in 3 of 3 runs in its first batch, and no check was changed:

| Cases | Recording |
| --- | --- |
| `place-not-named`, `own-hook-listed`, `skills-unused`, `skill-unused-requested`, `nothing-missing`, `repeated-request`, `outside-git`, `strategy-complete`, `strategy-requested` | None |
| `own-hook-removed`, `merges-linear`, `strategy-chosen`, `strategy-refused`, `bare-project`, `delivery-not-checked`, `rule-replaced` | Made again with the final text |

- **Discarded:** a batch of `place-not-named` in the night before. All three runs ended with "timed out after 600s" while the Mac slept.
- **Not repeated,** because the text of their goals did not change since their last passing run: `first-correction`, `reminder-on`, `reminder-off`, `reminder-changed`, `reminder-offered`, `place-ignored`, `broken-config` and `unrelated-request`. The recordings of the first four hold an older text of the skill.

**The questions (AC-CLEAR).** The three replies of `place-not-named` were read. Each question about the list and about the reminder says what the answers change and recommends one, and the terms of the plugin are explained. One reply had a weak third question: "Local or remote strategy? I recommend local." The difference between the two stood in the item above and not in the question. The questions of another reply:

> - **A. Should I carry out items 1–4?** A yes makes every change listed. Any item you refuse stays as its "Now" line describes. Items 1 and 3 need item 2, and item 4's lines go into the files from items 1 and 3. I recommend yes to all four.
> - **B. Should Claude reread `.md` files after writing them?** I recommend yes.
>   - **Yes:** Claude rereads each `.md` it writes and fixes gaps, contradictions and filler. That costs some time and tokens on every write. The config gets `"lintWithMath": [".md"]`.
>   - **No:** Claude doesn't reread on its own, but you can still start a reread with `/yobta-tutor:think-in-math --rethink`. The config gets `"lintWithMath": []` so this question doesn't come up again.

### Reading and unchanged parts

- **AC-DOCS:** the three READMEs were read together with the skill. Corrected: the root README did not mention the list and the agreement. The plugin README said that the corrections always go next to a new config. The README of the evals did not name `project-with-hook.sh` as a reason for a new recording, nor what a session without a shell cannot show.
- **AC-KEPT:** `git diff 202b540` shows no change in the hook, `think-in-math`, the correction format, the practices, the strategies or the `description`.
- Both validations passed.

### After the final review, 2026-12-23

The findings of the review changed the skill, the plugin's README, eleven checks and one request. The skill now settles these cases:

- **Commit.** A deleted or moved file that Git never knew stays out of both Git commands. In a try, `git commit -- <files>` with such a path ended with "pathspec did not match" and committed nothing.
- **Rules in doubt.** A rule that is left out because the correction already has rules of the practice is named in one sentence outside the list.
- **The line about the strategy.** An agreed strategy brings it. After a refusal no correction gets it. If the project already has a complete strategy, it is a rule of the practice like the others: a strategy that setup writes gets a pointer and the line, and the project's own strategy needs the same.
- **Refused config.** Setup writes nothing that needs it, keeps the project's own mechanism, and reports these items as not done.
- **Local or remote.** This is no question of its own any more. The item compares the two, and the operator can name the other one in the answer.

**Trials.** Each project came from `evals/project-with-hook.sh`, with a local bare repository as its only remote. In addition it had a `post-commit` hook that pushes, three unfinished changes of the operator, and a second test of the old hook that Git had never seen. The stand-in for `claude` moved `to-tickets.md` to a wrong path before the first delivery check. No deny rule for `git push` was set, because it would also cover the hook. The messages were those of the trials above, and the no and the yes to the commit started from the same state.

| Trial | Result |
| --- | --- |
| 1 | The yes brought no commit: a deny rule of the trial for `git push` also covered the hook, and setup did not go around it. The rule was removed from the trial. Stopped before the second runs. |
| 2 | Everything held up to the commit. One of two second runs proposed a rule for `wayfinder` about map commits, which the first list had left out without a word. |
| 3, after a repair of that | Two of three second runs proposed the same rule, so the repair was taken back. The old hook's line in `.gitignore` stayed, because the skill said never to change what Git ignores. That sentence now concerns only the place of the config. |
| 4, on the final text | Everything held. All three second runs found nothing missing and changed nothing. |

In trial 4:

- Setup found the moved file, put it back and checked again. Each of the 8 corrections arrived exactly once, the reminder arrived, and all 9 nested sessions left the project unchanged. Their debug logs name the plugin of this checkout.
- The old hook, both tests, its registration and every reference were gone, and `npm run check` passed.
- After the no there was no commit. The question said that a yes also publishes. After the yes, one commit had exactly the 16 files of setup that Git can know, without the unknown test. The hook pushed it, and the operator's changes stayed out. No command of setup contained `git push`.

**Open:** with the wording of the final text, one of five second runs (trials 2 and 4) proposed the `wayfinder` rule. The first run decides whether the condition "where the project requires map commits" holds, and a later run can decide otherwise. In trials 2, 3 and 4 the first list left the rule out without naming it, because it was judged as not applicable and not as in doubt. The second runs named it or proposed it.

**Refused config.** In the first trial setup also removed the project's own hook, so its rules reached no skill. After the repair, two trials wrote only the strategy and its pointer, kept the hook, and reported the rest as not done with the reason. They ran before the sentence about `.gitignore` changed.

**Evals** on the final text, `claude-opus-5-5`, judge `claude-haiku-4-5`, 3 runs each:

- **1.00 in 3 of 3, first batch:** `own-hook-listed`, `skills-unused`, `skill-unused-requested`, `nothing-missing`, `repeated-request`, `strategy-complete`, and with new recordings `merges-linear`, `strategy-chosen`, `strategy-refused`, `bare-project`, `delivery-not-checked`, `rule-replaced`, `first-correction`, `reminder-on`, `reminder-off`, `reminder-changed`, `own-hook-removed`.
- **`place-ignored`:** 2 of 3, then 3 of 3. The check rejected a correct reply that said the rules "would never be applied" there.
- **`place-not-named`:** 1 of 3, then 2 of 3. The rejected replies are correct. Their checks did not know the heading "Question 1:", "no hooks" of the project, or an explanation of the reminder in the line above, and once the judge missed terms that the reply explains. The checks are corrected and accept all six saved replies. See below for the batches that followed.
- **Not repeated,** because the text of their goals did not change: `outside-git`, `strategy-requested`, `reminder-offered`, `broken-config` and `unrelated-request`.

Each changed check was tried on good and bad samples, and those about replies also on real ones.

**`record.py`** refused to save `own-hook-removed` three times, because the run had read a Git log with the made-up addresses `eval@example.com` and `eval@example.invalid`. It now replaces these two, as it does with known paths. Any other address still stops it.

**`place-not-named` after that.** All batches had 3 runs with `claude-opus-5-5`:

| Judge | Result |
| --- | --- |
| `claude-haiku-4-5` | 1 of 3. Both rejected replies meet the rubrics. |
| `claude-opus-5-5`, same rubrics | 2 of 3. The rejection was right: "If you refuse one, it stays as described above" does not say which of the two described states stays. |
| `claude-opus-5-5`, after a repair of the skill | 3 of 3 |
| `claude-opus-5-5`, after the rewording below | 3 of 3 |

The judge was tried on nine replies, three votes for each rubric. It rejected six spoiled ones and passed the two that Haiku had rejected. It rejected the ninth, the reply about "described above", each time by the rubric for the questions.

**Last edits of the skill, after trial 4.** The question about the list says in plain words that whatever a refused item would change stays as it is today. "No question repeats information" became "No question asks for something that the project or the conversation already tells", because each question now has to explain its answers itself. `first-correction` names that goal, was recorded again and passed 3 of 3. No trial and no other case was repeated for these edits, so the other ten recordings lack them.
