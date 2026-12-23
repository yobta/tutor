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
