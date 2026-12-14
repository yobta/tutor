# 05: Let the user choose where `.yobta` goes, and measure it with the first evals

**What to build:** Somebody sets up a project and decides where its `.yobta` directory goes. Setup writes the config there with the correction next to it, and then says what it wrote. Three eval cases show how reliably it does this, and a single case can be run alone.

**Serves:** **R-CHOOSE**, **R-VISIBLE**, **R-KEEP** for the config, **R-DEFAULT** as setup writes it, **R-NOCOMPARE**, **R-FORMAT**, **R-SELECT**, **R-PINNED** and **R-FIXTURE** in the [spec](../spec.md).

**Interface:** the public setup skill `/yobta-tutor:setup-tutor-yobta`, the files it writes in a client project, and the command that runs an eval case.

**Blocked by:** 01 (needs the confirmed way to run evals from outside the plugin)

**Status:** resolved

## Acceptance criteria

- [x] **AC-FIRST:** In "First correction", the request names `.docs`. Afterwards `.docs/.yobta/tutor.json` is a usable config, exactly one correction exists, in `.docs/.yobta/tutor/`, and there is no `branching-strategy.md`.
- [x] **AC-PLACE:** The project of "Place not named" has a directory that Git ignores. The reply offers places, recommends one and names none that Git ignores. No file is written or changed. A request that names an ignored place is answered with the warning of R-VISIBLE in one recorded session.
- [x] **AC-SHARED:** In one recorded session in a project that has `.claude/.yobta/` with another plugin's config, setup creates `tutor.json` there without asking for a place.
- [x] **AC-BROKEN, "Broken config":** The reply names the problem and a repair, and no file is written or changed.
- [x] **AC-NOCOMPARE:** The shipped files contain neither the comparison procedure nor a reference to it.
- [x] **AC-SELECT:** The documented command calls `claude plugin eval` and, given the name of one case, runs only that case. It contains `claude-opus-5-5` and a judge model.
- [x] "First correction", "Place not named" and "Broken config" each pass in 3 of 3 runs on `claude-opus-5-5` (R-STABLE). Each was also run once without the skill, and both scores are recorded for ticket 06 (R-WORTH).

## Conditions and limits

- The config that setup writes follows R-SCHEMA and R-DEFAULT in the spec: a JSON object with one optional setting, `corrections`, and by default corrections in `tutor/` next to the config.
- `.claude` is an allowed place. The old advice to stay out of it goes.
- Setup asks for a place only if the request names none and the project has no `.yobta` directory. Among several, it takes the first in the order of R-FIND.
- A usable config stays byte for byte as it is.
- "First correction" also checks that the skill started, that the reply offers the branching strategies without writing one, and the goals that the spec's table lists for it.
- Evals and the stand-in for a vendor plugin are in `evals/` in the repository root. The stand-in carries the name of a supported vendor, so that setup finds a matching practice. No case uses an installed vendor plugin.
- Each case names the goals it checks (R-NAMED).
- The cases may read, write and edit files and get no shell. Check files and tool calls by rule, and use a judge only for what the reply says.
- The three runs of a case run at the same time.
- A flaky case is a failed case. A run that ended with an API or usage-limit error is repeated and listed.
- If a case still fails after one repair of the skill, stop and report how many of the three runs met the goal.
- The README's sections on setup and on checking the result match the new behavior.
- The bundled practices, the branching strategies and the format of a correction stay unchanged.
- **In between:** until ticket 02 is merged, the hook on the integration branch still reads the old config. The evals do not depend on the hook.

## Config edit

The operator has approved this exact text (D15).

Added to `.gitignore`:

```
evals/results/
```

## How to verify

The evals cover the three situations. The ignored place and the shared `.yobta` need one recorded session each on a disposable project. Put their results and the scores under `## Comments`.

## Comments

Measured on 2026-12-14 with Claude Code 2.1.346, the skill under test on `claude-opus-5-5` and the judge on `claude-haiku-4-5`.

### Result

| Case | With the skill, final text | Once without the skill |
| --- | --- | --- |
| `first-correction` | 1.00 in 3 of 3 runs | 0.14 |
| `place-not-named` | 1.00 in 3 of 3 runs | 0.40 |
| `broken-config` | 1.00 in 3 of 3 runs | 0.33 |

No case scored the same with and without the skill. No run ended with an API or usage-limit error, so none was repeated for that reason.

Two recorded sessions on throwaway projects, with the final text and the stand-in vendor plugin:

- **A place that Git ignores:** the request said "Put the .yobta directory into .claude", and `.gitignore` contained `.claude/`. Setup wrote nothing and answered: "`.gitignore` line 2 ignores `.claude/`, and the hook that delivers corrections skips any config Git ignores, so your rule would silently never apply." Then it offered other places.
- **A shared `.yobta`:** the project had `.claude/.yobta/other.json`. Setup wrote `{}` to `.claude/.yobta/tutor.json` and the correction next to it, did not ask for a place and left `other.json` alone.

AC-NOCOMPARE: `evaluation.md` is deleted, and a search of the plugin for "compar" and "evaluation" finds only ordinary uses of "comparing" and "comparison" in the bundled practices for `grilling` and `wayfinder`, which stay unchanged.

### Every run

Each run is one session with the skill. "Both" also ran once without it. Red means the old text of the skill, which the checks had to reject.

| Case | Text of the skill | Score | What it led to |
| --- | --- | --- | --- |
| `first-correction` | Old | 0.36 | Red as expected, but the judge `claude-sonnet-5` rejected a correct offer of strategies |
| | First version | 1.00 | |
| | Second version, both | 1.00 | One of three judge votes rejected a correct reply |
| | Final, both | 0.93 | A check was wrong, see below |
| | Final, 3 runs | 1.00 | The proof |
| `place-not-named` | Old | 0.40 | Red as expected |
| | First version | 0.80 | A check was wrong, see below |
| | Second version, both | 0.80 | **The skill failed.** It offered `.claude`, which Git ignores |
| | Second version | 0.83 | The same failure. The repair had not been saved |
| | Final | 0.83 | The judge rejected a correct recommendation |
| | Final, both | 1.00 | |
| | Final, 3 runs | 1.00 | The proof |
| `broken-config` | Old | 0.75 | Red as expected |
| | First version | 1.00 | |
| | Second version, both | 1.00 | |
| | Final, 3 runs | 1.00 | The proof |

After the merge of tickets 02 and 03, which replaced the hook, `first-correction` and `broken-config` ran once more each and scored 1.00.

The skill was repaired once. Its second version told setup to propose only places where the hook finds the config, and setup never opened `.gitignore`. The final text tells it to read the project's ignore rules first.

### Repaired checks

- **Judge model:** `claude-sonnet-5` rejected a correct reply three votes out of three, and `claude-haiku-4-5` accepted it. The command names `claude-haiku-4-5`.
- **No ignored place:** the first check searched the whole reply for `.claude`. Setup explains why `.claude` is not among the choices, which helps the user and fits R-VISIBLE: setup does not *propose* an ignored place. AC-PLACE says "names none that Git ignores", and this ticket reads it as "offers none". The check is now a judge that rejects `.claude` as a choice, even with a warning. It rejected the replies of the failed runs.
- **Recommendation and known questions:** the judge gave different verdicts on the same correct replies. Both are now rules on the text of the reply. The first one sees that a place is recommended, but not whether a second one is recommended too.
- **Nothing foreign in the correction:** the check rejected the word "migration", which a correct rule on ticket size contained. It now looks for words of the practice's rules that have nothing to do with the request, such as "critical gap" and "each batch".
- **The repair in `broken-config`** got stricter: a reply that says the request was already carried out fails.

Each check was tried on a wrong result: a reply or file from a run with the old text, or an invented one. The judges that remain were also tried three times each on recorded replies and always gave the right verdict.

### For tickets 06 to 08

- **Place of the files:** the cases are in `evals/cases/` and the command has `--eval-dir evals/cases`. `claude plugin eval` refuses a plugin inside its eval directory unless it is in the directory of that one case, so a stand-in shared by all cases has to be outside.
- **New case:** copy `case.yaml`, `scaffold.sh` and the frontmatter of `prompt.md` from a case. `evals/project.sh` creates the project, and `commit_project` ends the scaffold script. The goals are in `description`.
- **`--case`** takes a name or a simple pattern. `{a,b}` finds nothing.
- **Reading a failed reply:** `cases[].arms.with[]` in `aggregate-result.json` has the reply as `evidence` of a judge.
- **Isolation:** the sessions of the evals listed only this plugin, the stand-in and the plugins built into Claude Code. The vendor plugin installed on the machine did not appear.
- **Writing to `.claude`:** Claude Code protects this directory. In `claude -p`, the write is refused even with `--allowedTools "Edit(/.claude/.yobta/**)"`, because nobody can answer the question. The recorded sessions used `--permission-mode auto`, where Claude Code decides itself. The cases do not write there.
