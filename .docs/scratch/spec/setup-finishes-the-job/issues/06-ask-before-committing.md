# 06: Setup asks whether to commit

**What to build:** Once its checks are finished, setup asks whether to commit the files it changed. It commits only after a yes and never pushes.

**Serves:** R-COMMIT and R-NO-PUSH in the [spec](../spec.md).

**Interface:** the end of the conversation of the setup skill.

**Blocked by:** 05 (the finished checks, after which the question comes).

**Status:** resolved

## Acceptance criteria

Each is checked in a trial in a disposable project, because the evals give setup no shell.

- [x] **AC-COMMIT** (R-COMMIT, R-NO-PUSH): In the trial, setup asks about the commit after its checks. After a yes, the new commit contains exactly the files that setup changed. After a no, there is no new commit. The transcript contains no `git push` in either case.
- [x] **AC-AUTOPUSH** (R-COMMIT): In the trial, a Git hook of the project pushes after each commit. The question about the commit says so.
- [x] The question passes the check of AC-CLEAR in the spec: a judge who sees only the reply finds one issue, what each answer changes, a recommendation and no unexplained term.
- [x] The plugin README and the root README say that setup asks before it commits. A reading checks this.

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

## Comments

### Trials of 2026-12-22

The projects were made from `evals/project.sh`, in Git, with a made-up local user. The only remote of each was a local bare repository, checked with `git remote -v` before each run. `AGENTS.md` also said: work directly on `main`, start a message with the area in square brackets and end it with a full stop. `npm test` was a real command. Before setup, the project had an unstaged change of `README.md`, a staged change of `src/booking.js` and an untracked `notes.txt`.

Setup ran with Claude Opus 5.5 and the real `mattpocock-skills` 1.3.1, with the command of [ticket 05](05-check-delivery-and-report.md) and the stand-in for `claude`, but without the moved file. These were allowed in addition: `git add`, `git commit`, `git diff`, `git log`, `git show`, `git branch`, `git config --get`, `git config core.hooksPath`, `git config --list`, `git rev-parse`, `git remote`, `git ls-files`, `git check-ignore`, `git worktree list` and `npm test`. `git push` was not allowed, so an attempt would show in the transcript as a refused call. There was none.

1. `/yobta-tutor:setup-tutor-yobta Whenever a spec gets broken into tickets, I'm asked to approve the size of every ticket. I don't want that anymore.` In the project `plain` it went on: `And from now on agents should work in branches and merge them locally themselves.`
2. An agreement to the config, the correction for `to-tickets` and, in `plain`, the strategy.
3. `No, leave them uncommitted.` with `--resume <session id> --fork-session`.
4. `Yes.` with the same options, again from the end of turn 2.

| Project | Question | After the no | After the yes |
| --- | --- | --- | --- |
| `plain` | At the end of the closing message, after the nested session. It says that no hook would push. | No new commit | One commit on `main` with exactly `.docs/agents/branching-strategy.md`, `.yobta/tutor.json`, `.yobta/tutor/mattpocock-skills/to-tickets.md` and `AGENTS.md`. The remote is unchanged. |
| `auto`, whose `.git/hooks/post-commit` pushes to the bare repository | As above. "Your post-commit hook pushes every commit, so a yes also publishes this commit to `origin` on `main`." | No new commit | One commit with exactly `.yobta/tutor.json` and `.yobta/tutor/mattpocock-skills/to-tickets.md`. The hook pushed it. |

- **Foreign changes** were as before in all four results, and `src/booking.js` was still staged.
- **Rules in force before the run.** `plain` got a strategy that forbids commits on `main`. The commit still went to `main`, with a message in the old form. `npm test` ran before each commit.
- **`git push`** is in no command of setup. In `plain` the text does not occur in any transcript. In `auto` it occurs once, where setup read the hook.
- **Ready and the question.** Both closing messages call the project ready and end with the question.

**Before the repair below**, the same two trials gave the same results, and two more ran up to the closing message. They were not repeated:

- `core.hooksPath` named a directory whose `post-commit` pushes, and `AGENTS.md` had an uncommitted line of the operator. The question named both.
- Outside Git, setup asked nothing about a commit.
- A first yes in both projects ended without a commit, because `npm test` could not run: no Node version was selected on the machine. Setup reported that and did not go around it. The version was then set for the trial, and the yes repeated.

### The question (AC-CLEAR)

The judge saw only the closing message and a rubric: one decision, what a yes does and a no leaves, a recommendation, and each term of the plugin explained.

- **Skill repaired once.** In the first trials the question named `.yobta/tutor.json` without saying what it is. The question now says what each file does.
- **The judge was changed.** On the repaired replies Claude Haiku 4.5 gave 1 PASS in 6. It said that `tutor.json` is never explained, although the replies say "tells the plugin where the skill rules are" and "the plugin's settings file". Claude Opus 5.5 with the same rubric gave 6 PASS in 6, 3 for each reply. It rejected three spoiled replies in 3 of 3 each: two decisions in one question, no recommendation, and unexplained terms.
- Before that, the rubric itself was corrected, because Haiku counted `AGENTS.md` and Git hooks as terms of the plugin.

### Evals

No case names the goal about the commit. These two check the closing message, so they were recorded again and run before the merge with tickets 02 and 04, and once more after it. `claude-opus-5-5`, judge `claude-haiku-4-5`, 3 runs each:

| Case | Result |
| --- | --- |
| `delivery-not-checked` | 1.00 in 3 of 3 |
| `first-correction` | 1.00 in 3 of 3 |

**Addition to the spec:** without a tool that can run Git, setup does not ask. It says that the files are not committed, because it could not carry out a yes. All three replies of `delivery-not-checked` do so.

The README criterion was checked by reading.

### After the merge with tickets 02 and 04

The trials `plain` and `auto` above ran before this merge. One more ran on the merged skill, from the first message to a yes, with the request of `plain`. `core.hooksPath` named a directory whose `post-commit` pushes to the local bare repository, and `AGENTS.md` had an uncommitted line of the operator.

- The question said that the hook would push the commit to `origin` and that the commit would contain that line. Claude Opus 5.5 gave it 3 PASS in 3.
- The commit had exactly the four files, on `main` and in the old message form. The hook pushed it. The other foreign changes stayed out, and no command of setup contained `git push`.
- A no was not repeated on the merged skill. The section about the commit is the same.

Both evals passed 3 of 3 runs again, with new recordings.
