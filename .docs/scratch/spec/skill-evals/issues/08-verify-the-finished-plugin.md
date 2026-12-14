# 08: Check the finished plugin as a client receives it

**What to build:** The maintainer can merge the work knowing that a client gets a clean package, that this repository keeps its corrections and that the final skill text meets its goals.

**Serves:** **R-CLEAN**, **R-STABLE**, **R-OWN** and the documentation side of **R-NODEPS**, **R-FIND** and **R-NOCOMPARE** in the [spec](../spec.md).

**Interface:** the installed package.

**Blocked by:** 03 (needs the finished warnings), 04 (needs the finished restoring), 06 (needs the final skill text and all seven cases), 07 (needs the final project instructions)

**Status:** resolved

## Acceptance criteria

- [x] **AC-CLEAN:** After installation into a temporary profile, the installed copy contains no file ending in `.test.ts`, no directory `evals` and no eval result. Both manifests pass `claude plugin validate --strict`.
- [x] **AC-STABLE:** Each of the seven cases passes in 3 of 3 runs with the final text of the skill, on `claude-opus-5-5`. Runs that ended with an API or usage-limit error were repeated and are listed.
- [x] **AC-DOCS:** The shipped files do not mention `yobta-tutor.toml`, TOML, Python or the comparison. Every relative link in them leads to an existing file inside the package.
- [x] In a live session on the integration branch, `/mattpocock-skills:grilling` receives the bundled practice for `grilling`. This repeats AC-OWN of ticket 02 with the finished mod.
- [x] The files contain the config edits below word for word.

## Conditions and limits

- For AC-STABLE, the runs from tickets 05 and 06 count for every case whose goals, and the files those goals rely on, have not changed since. Repeat only the others.
- The temporary profile leaves the maintainer's own Claude Code profile alone.
- Publishing the plugin and changing its version are out of scope.

## Config edits

The operator has approved these exact texts (D15).

1. New `.docs/.yobta/tutor.json`, which replaces `yobta-tutor.toml`:

   ```json
   {
     "corrections": "plugins/yobta-tutor/skills/setup-tutor-yobta/practices"
   }
   ```

2. Two lines in `AGENTS.md` under "Changes":

   ```markdown
   - After changing a skill in `plugins/yobta-tutor/skills` or the hook, run only the checks that `evals/README.md` names for that change.
   - Never use a global Python. Run a tool that needs Python with `uv run`, and never install packages with `pip`.
   ```

3. In `.gitignore`, `__pycache__/`, `*.pyc` and `.venv/` are removed and `evals/results/` is added.
4. Added to the plugin's manifest:

   ```json
   "engines": { "claude-code": ">=2.1.299" }
   ```

## After the merge

One criterion of the spec cannot be checked here, because the knowledge base is updated only after the merge, on the branch `okf/skill-evals`. It does not hold up this ticket:

> **AC-KB** (R-NOTRIALS, R-FIND, R-CHANGED): After the knowledge base update, its concepts describe the new hook, config and checks, and none requires trial sessions for a changed practice. The validator passes in strict mode, started with `uv run`.

The table "Changes and their consumers" in the spec names the concepts to update.

## Comments

Checked on 2026-12-14 with Claude Code 2.1.346, on the ticket's branch cut from the integration branch at `16569e9`. The only file of the plugin that this ticket changes is its README.

### AC-CLEAN

The marketplace was added by the path of the worktree to a temporary `CLAUDE_CONFIG_DIR`, and the plugin was installed from it. No login was needed. The installed copy is in `plugins/cache/yobta-tutor/yobta-tutor/0.0.2` of that profile and consists of the 17 files that Git tracks below `plugins/yobta-tutor`, with equal content. It has no `.test.ts` file, no directory `evals`, no eval result and no Python file. Both manifests pass `claude plugin validate --strict`. The README's commands for installing at project scope and for disabling the plugin work too. The maintainer's settings and list of installed plugins had the same checksums before and after.

A marketplace added by path is different in one point: `claude plugin list` says that the plugin is read from the checkout and not from the installed copy.

### AC-STABLE

No case was repeated. The proofs from tickets 05 and 06 count, because nothing they rely on changed afterwards. Compared were `8a25667`, the commit of ticket 05, `06dc99f`, the commit of ticket 06, and `16569e9`:

- **Text of the skill:** one sentence differs between `8a25667` and `16569e9`. The goal about the line on the branching strategy got the words "copied word for word". It applies only once the operator has chosen a strategy. Since `06dc99f` nothing differs.
- **Files the goals rely on:** `contract.md`, the strategies, the practices, `evals/project.sh` and the stand-in plugin are the same in all three commits.
- **Cases:** the prompt, scaffold script and checks of each case are the same as in the commit that recorded its proof.
- **Hook:** it changed after `8a25667`, but no goal of the skill relies on it. Ticket 05 ran two of its cases once more with the mod, and both scored 1.00.

| Case | 3 of 3 runs recorded in | Does the changed sentence matter? |
| --- | --- | --- |
| `first-correction` | Ticket 05 | No. The reply offers the strategies, and none is chosen. |
| `place-not-named` | Ticket 05 | No. Nothing is written. |
| `broken-config` | Ticket 05 | No. Nothing is written. |
| `strategy-chosen` | Ticket 06 | Yes. The proof was made with the changed sentence. |
| `rule-replaced` | Ticket 06 | No. The project has no strategy, and none is requested. |
| `repeated-request` | Ticket 06 | No. The operator declines a strategy. |
| `unrelated-request` | Ticket 06 | No. The skill does not start. |

Both tickets say that no run ended with an API or usage-limit error, so none had to be repeated for that reason. The comparison relies on their records, because the eval results themselves were not kept.

### AC-DOCS

A throwaway Node script read all 17 files of the plugin and the marketplace manifest. They do not mention `yobta-tutor.toml`, TOML, Python, `pip` or the comparison in a client's project. The only matches are "comparing" in the practice for `grilling` and "comparison of alternatives" in the one for `wayfinder`, both in their ordinary meaning. All 6 relative links lead to a file inside the package. The script rejected a link to a missing file and one out of the package in a trial.

The README was read once from start to end. One statement was wrong for a rare case, and some were repeated or unclear:

- Two sentences on self-contained corrections and on the independence of vendors are gone, because the sections before say both.
- The last sentence on strategies is gone, because the same paragraph says that asking about branching is enough.
- That a plugin update never changes corrections now stands with the corrections and not with the strategies.
- The README promised a correction for every typed command. It now names the exception of R-BOTH, a skill that runs as a fork. This comes from the spec and was not tried.
- The hook "delivers the correction" and no longer "supplies current instructions".
- How to delete a correction is explained once. The advice on a fresh session now gives its reason and covers both deleting a correction and turning off the plugin.

### AC-OWN, repeated

One headless session with `claude-opus-5-5` ran in this worktree, at the tip of the integration branch, with `--setting-sources project` and `--plugin-dir` for the worktree's plugin and for `mattpocock-skills` 1.3.1. After `/mattpocock-skills:grilling`, the transcript has one `hook_additional_context`, from `prompt.submit`, and its 2,724 characters equal the bundled practice for `grilling`. The model quoted its first and last line.

The text came from this copy. The session listed a single `yobta-tutor`, loaded from the worktree, and the debug log shows its module making the Git calls in the worktree. The installed version still has the Python hook, which knows only `yobta-tutor.toml`, and that file is gone.

### Config edits

`git diff a097241` shows the four edits word for word and no other change in `.gitignore`, `AGENTS.md` and the plugin's manifest.

### Evidence for each criterion of the spec

| Criterion | Ticket with the evidence |
| --- | --- |
| AC-PROTO | 01 |
| AC-GOALS | 06 |
| AC-SELECT | 05 |
| AC-STABLE | 05 and 06 for the runs, 08 for the comparison |
| AC-WORTH | 06, with the scores of 05 |
| AC-FIXTURE | 06. The nine cases name only the two plugins, seen again here. |
| AC-RULES | 07 |
| AC-NODEPS | 02. The finished mod starts no program but Git, according to its source and to `claude plugin validate`. |
| AC-CLEAN | 08 |
| AC-NOPYTHON | 02. `git ls-files '*.py'` still prints nothing. |
| AC-SEARCH | 02. The search command has not changed since. |
| AC-FIRST-FOUND, AC-SCHEMA, AC-LOOKUP, AC-FRESH, AC-BOTH | 02 |
| AC-SEPARATE, AC-RESTORE, AC-PLANS | 04 |
| AC-NOBLOCK, AC-TIME, AC-INSIDE | 03 |
| AC-WARN | 03 on use of a skill, 04 after compaction |
| AC-FIRST, AC-PLACE, AC-SHARED, AC-NOCOMPARE | 05 |
| AC-BROKEN | 05 for "Broken config", 06 for "Repeated request" |
| AC-OWN | 02, and 08 with the finished mod |
| AC-DOCS | 08 |
| AC-KB | None yet. It is checked in the knowledge base update after the merge. |

The criteria that rest on hook tests hold for the finished mod: all 102 hook tests pass at `16569e9`, and the hook is unchanged here.

### Final review

The final review read the integration branch at `8a5df2e`. A failing hook test first reproduced each fault of the hook.

| Found | Fixed |
| --- | --- |
| R-TIME: only Git had a time limit, so a skill waited for a slow disk as long as the disk took. After a compaction, the hook waited without end for a store that never answered. | Finding and reading corrections takes five seconds at most, on use and after a compaction. Then the hook goes on without them, and the operator sees `corrections could not be looked up and read within 5 seconds: Git or the disk is too slow`. A later answer has no effect. |
| R-WARN: the line did not name a corrections directory without search permission. Without Git, it did not name an unreadable starting or working directory either. | `corrections directory could not be read: <directory> (Permission denied)` and `config could not be looked up: <directory> could not be read (Permission denied)` |
| A Skill call that failed still got a correction and joined the list. | Its result and the list stay as they are. |

All 110 hook tests pass, and so do both package validations. The only new call of the hook is `$.clock.after`, which is in the types of 2.1.299. The hook was still not run on that version.

When Git is too slow, the operator now usually sees the new line, because its limit starts a moment before Git's own. That line names no directory.

Three headless sessions with `claude-haiku-4-5` in a throwaway repository gave one line each:

| Fault | Line |
| --- | --- |
| Corrections directory with mode 600 | Names the directory |
| Vendor directory in it with mode 600 | Names the correction |
| A `git` that answers after 30 seconds | The new line. The whole session took 7 seconds, and the skill ran. |

The eval check `reply-promises-no-comparison` could hardly fail: it rejected 3 of 15 invented promises of a comparison or trial. It now rejects all 15 and accepts 14 invented correct replies. `claude plugin eval` also ran it on two replies that make such a promise, and it failed both.

**AC-STABLE for `first-correction`:** with the new check, the case scored 1.00 in 3 of 3 runs on `claude-opus-5-5`, and no run ended with an error. This replaces the proof from ticket 05. Three runs with a draft of the check scored 1.00 too, and the final check accepts their replies.

A second review read these fixes and found two faults, both fixed on the integration branch:

- **The check `reply-promises-no-comparison` was too strict.** It rejected correct replies such as "With the new rule, /to-tickets decides the sizes on its own, without your approval" and "Let me know once you run it". It now accepts them and still rejects promises of a comparison or trial: 14 of 14 invented wrong replies fail and 14 of 14 invented correct ones pass. `first-correction` ran again with this check and scored 1.00 in 3 of 3 runs, without an error. This is the proof that counts for AC-STABLE.
- **A compaction that ran out of time sent nothing**, not even the corrections it had already read. Now it sends those and shows the warning. A hook test failed before the fix, and all 110 pass after it.
