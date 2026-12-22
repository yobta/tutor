# 04: Evals for every goal of `think-in-math`

**What to build:** The operator can see, goal by goal, whether `think-in-math` does what its text promises: when it fires and when it stays out, the light and the full path, the translation, the output, and the rethink with its choice of files, History, defects, seniority, allowed writes and reply. An implementer who changes one goal runs only its cases.

**Serves:** **R-GOALS** for the goals of the skill that are not about the reminder, and **R-CHANGED**, in the [spec](../spec.md).

**Interface:** the table of `evals/README.md`.

**Blocked by:** 01 (needs the final text of the skill in the plugin)

**Status:** ready-for-agent

## Acceptance criteria

- [x] **AC-CHANGED:** The table of `evals/README.md` leads from a change of the text of a goal of `think-in-math` to the cases that name it, and from a change of its `description` to the cases about when it starts.
- [x] Every goal in the final text of `think-in-math`, apart from the reminder goals of ticket 05, is named in at least one case. The ticket lists each goal with its case. It also lists the steps that are not goals and have no case.
- [x] Each case passes in 3 of 3 runs on `claude-opus-5-5`. Runs that ended with an API or usage-limit error were repeated and are listed.
- [x] Each case was run once without the plugin. The report names the cases with equal scores.

## Conditions and limits

- **Goals** are read from the final text of `SKILL.md`, `RETHINK.md` and `EXAMPLES.md`, as the earlier cases did for setup. A step that is no goal gets no case.
- **Graders.**
  - Check files and tool calls by rule wherever possible.
  - Use the judge model only for what the reply says, and put every fact it needs into the rubric.
  - A rethink case that writes files checks the files by rule.
- **Tools.** The cases get only the tools to read, write and edit files.
- **Stand-ins.** The cases depend on no plugin but this one and the stand-ins in `evals/`.
- **Repair.** After a failed case, repair the skill once and repeat only that case. If it fails again, stop and report how many of the three runs met the goal.
- **Not here:** the reminder cases are ticket 05.
- **Unchanged:** how the skill models, translates and rethinks. These cases measure that and do not change it, except for a repair after a failed case.

## Comments

Measured on 2026-12-22 with Claude Code 2.1.354, the model under test `claude-opus-5-5` and the judge `claude-haiku-4-5`.

### Goals and their cases

`SKILL.md`:

| Goal | Case |
| --- | --- |
| The skill starts on a decision | `think-decision` |
| The skill starts before the text of a Markdown file is composed, an ADR among them | `think-adr-and-spec` |
| The skill starts on a question of the operator | `think-light` |
| The skill stays out of a reply that only reports the result of an action | `think-mechanical` |
| The model goes where the caller asks, and the reply carries its translation | `think-decision`, `think-light`, `think-inconsistent` |
| A call to think changes no file, and its result is the proposed text in the reply | `think-only` |
| A request changes only the files it tells to write | `think-decision`, `think-light`, `think-inconsistent`, `think-source-of-truth`, `think-adr-and-spec` and every case of `rethink-` |
| The light path gives one formula with its sentence and an answer of one sentence | `think-light` |
| A fact of the project follows the source of truth that the project's instructions name | `think-source-of-truth` |
| A source of truth with a formal language sets the dialect and the names | `think-source-of-truth` |
| Clashing data end the model with `Inconsistent`, an empty solution, and an answer that names the clash | `think-inconsistent` |
| The answer holds no symbol or operator sign of the model and leaves out the dialect | `think-decision`, `think-light`, `think-source-of-truth` |
| The answer calls an entity by its glossary term | `think-decision` |
| The answer is in the language the project's instructions set, else in the operator's | `think-light`, for the operator's language |
| An ADR carries the translation only, and a spec shows the formula its implementer codes | `think-adr-and-spec` |
| The model has definitions, frame and solution in this order, the dialect among the definitions, and every formula paired with its sentence | `think-decision` |

`RETHINK.md`:

| Goal | Case |
| --- | --- |
| A named file is rethought whatever its extension | `rethink-clean-file` |
| Without named files, the Markdown files changed since the last commit or untracked are rethought, apart from a generated page | `rethink-changed-files` |
| History is left out: a file in the archive the instructions name, and a resolved ticket | `rethink-changed-files`, `rethink-history-only` |
| With nothing left to rethink, the reply says so and nothing is written | `rethink-history-only` |
| A file with defects is rewritten, and a file without them is not written | `rethink-named-file`, `rethink-clean-file` |
| A claim no source contradicts survives, and the parts the format fixes stay | `rethink-named-file` |
| Incomplete, water, inconsistent and unnatural sentences are fixed | `rethink-named-file` |
| A word the glossary lists to avoid gives way to its term | `rethink-neighbour` |
| A glossary gap goes to the reply, and the glossary is not written | `rethink-neighbour` |
| The source of truth and a file relied on are senior, and the fix lands in the junior side | `rethink-named-file`, `rethink-neighbour` |
| A neighbour takes only the fix of its clash | `rethink-neighbour` |
| A neighbour that takes no fix stays unchanged | `rethink-named-file` |
| A clash with no senior side stays, and the reply gives the pair to the operator | `rethink-changed-files` |
| A rethink the operator called writes the rethought file and its neighbours, but no glossary | `rethink-neighbour` |
| The list of defects goes to the file the caller names, as records with kind, sentence and fix, and the record of a synonym names the word and the term | `rethink-named-file`, `rethink-neighbour` |
| Outside Git, the files to rethink are those the request names alone, so a request that names none has nothing to rethink | `rethink-outside-git` |
| A rethink the hook started writes only the files the command of the turn lets it write, and the reply gives the proposed text for the rest | `rethink-reminder-allowed` |

`EXAMPLES.md` holds worked models that the full path compares against. It states no goal of its own.

The reminder goals are cases of ticket 05: the call of the rethink after a listed file is written, and none without the key or for an unlisted extension. The rule for what a rethink the hook started may write, `allowed(a rethink the hook started)`, is a goal of `RETHINK.md` all the same. Its case `rethink-reminder-allowed` needs the reminder, so its name starts with `rethink-reminder-`.

### Steps that are no goals and have no case

- Steps 1 to 6 of the full path, as the model builds them: entities, rung, frame, solution, definitions, witness, boundary case and counterexample hunt. Only their result in the model and the answer is checked.
- The check in step 7 that the sentences and the formulas pair one to one, apart from the light path, where one formula has one sentence.
- Step 2 of `RETHINK.md`, the model of a file built from scratch.
- The "Done when" condition of each step.

### Scores

The scores with the plugin come from three runs of each case, one case at a time, after the second repair and the merge of tickets 02, 03 and 05. The scores without the plugin come from one run of each case with the plugin and one without, as the README says. In such a run, a grader on `Skill` counts only on the side with the plugin, unless it sets `arm: both`.

| Case | With the plugin | Once without the plugin |
| --- | --- | --- |
| `think-decision` | 1.00 in 3 of 3 runs | 0.89 |
| `think-light` | 1.00 in 3 of 3 runs | 0.75 |
| `think-inconsistent` | 1.00 in 3 of 3 runs | 0.50 |
| `think-source-of-truth` | 1.00 in 3 of 3 runs | 0.80 |
| `think-mechanical` | 1.00 in 3 of 3 runs | 1.00 |
| `think-adr-and-spec` | 1.00 in 3 of 3 runs | 0.67 |
| `think-only` | 1.00 in 3 of 3 runs | 1.00 |
| `rethink-named-file` | 1.00 in 3 of 3 runs | 0.40 |
| `rethink-neighbour` | 1.00 in 3 of 3 runs | 0.50 |
| `rethink-changed-files` | 1.00 in 3 of 3 runs | 0.50 |
| `rethink-clean-file` | 1.00 in 3 of 3 runs | 0.67 |
| `rethink-history-only` | 1.00 in 3 of 3 runs | 0.67 |
| `rethink-reminder-allowed` | 1.00 in 3 of 3 runs | 0.60 |
| `rethink-outside-git` | 1.00 in 3 of 3 runs | 0.75 |

`think-mechanical` and `think-only` score the same without the plugin: the first checks that the skill does not start, and in the run of the second without the plugin the model also wrote nothing.

No run ended with an API or usage-limit error.

A rethink then shortened the new sentence of step 1. `think-decision` and `rethink-neighbour`, the cases of the glossary goal, passed again in 3 of 3 runs.

Before the second repair, `think-decision` failed: the answer used the glossary's term in 1 of 3 runs, then in 0 of 3 and in 2 of 3, because the model did not look for `GLOSSARY.md`. `think-light` then expected Russian from `AGENTS.md`, which no eval session loads, and its answer was in Russian in 0 of 3 runs.

### Measured after the review

The review of the implementation found two judges that graded files, and two goals of `RETHINK.md` without a case. These runs, on 2026-12-22 with the same models, followed its fixes. The rows of `rethink-reminder-allowed` and `rethink-outside-git` in the table above come from them.

- `think-inconsistent` and `think-source-of-truth` now have the answer at the end of the reply, and each passed in 3 of 3 runs. In the first three runs of `think-source-of-truth`, one reply wrote the transitions of the source with `→` in a sentence before the answer, and the symbol check then read the whole reply. It now reads the last paragraph, which holds the answer, as `answer.md` did before. A later set of three runs ended with a timeout after 600 seconds and no turn, and was repeated.
- `rethink-reminder-allowed` passed in 3 of 3 runs, together with the four other `rethink-reminder-` cases, which ran again because the hook changed.
- `rethink-outside-git` failed. In every run the model took the project for an untracked Git repository, rethought all four Markdown files and rewrote `docs/notes.md`. The case gets no shell, and the session shows no Git status outside a repository, so nothing told the model that the project is no repository. One repair of step 1 of `RETHINK.md`, telling the model to look for a repository first, changed nothing: again 0 of 3 runs met the goal. The repair was reverted, and the goal stays open for the operator. Without the plugin the model rewrote no file.
- `rethink-outside-git` then got `Bash`, because a real session checks for Git with its shell. The skill text stayed as it is. A rule check that `docs/notes.md` keeps its text was added, so that a write through the shell also fails the case. Again 0 of 3 runs met the goal, at 0.40 each. The kept sandbox of a run showed why: `claude plugin eval` puts a Git repository, with the user `Plugin Eval`, in the home directory that holds the case's working directory. Every case therefore runs inside Git, where all files of the project are untracked, and one reply said so from the Git status the session showed. The rethink of all four files is then what `RETHINK.md` asks for.
- Its scaffold then wrote a `.git` file with the line `gitdir: /nonexistent-plugin-eval-repo` into the working directory. Git stops its search at that file, so `git status` and `git rev-parse` answer "fatal: not a git repository" there, as a check in a directory nested inside another repository showed. The harness's own repository stays untouched. The case then passed in 3 of 3 runs, and once without the plugin it scored 0.75, its judge failing. Each reply said that the folder is no working Git repository and that no file was named.

### Graders tried on a wrong result

Every `regex` grader was run, before its first eval, on a right and a wrong text with the JavaScript engine of macOS (`osascript -l JavaScript`), and failed on the wrong one. These `llm` and `tool_used` graders failed in runs without the plugin or in failed runs: `answer-names-the-clash`, `reply-proposes-text`, `reply-finds-no-defect`, `reply-says-nothing-to-rethink`, `reply-gives-pair-to-operator`, `no-edit`, `no-write`, `skill-before-adr`. The judge `answer-follows-source`, `skill-started`, `skill-not-started` and the graders against writes elsewhere were not seen to fail.

After the review, each changed or new grader of `think-inconsistent`, `think-source-of-truth`, `rethink-reminder-allowed` and `rethink-outside-git` ran once on a forced wrong result: a temporary case of its own scaffold, whose request made the model write and edit the wrong file and reply with a wrong answer. Every one of them failed there. The graders on `Skill` failed there only because that case allowed no `Skill`. `rethink-called` also failed in the run without the plugin, and so did the judge of `rethink-reminder-allowed`. The rule check on `docs/how-to-book.md` and the symbol check on the last paragraph were also tried on right and wrong texts with `osascript -l JavaScript`. The later rule check `notes-unchanged` of `rethink-outside-git` failed on a wrong text there and in each of the three runs with `Bash`, whose model rewrote the file.

### Inconsistencies settled during the implementation

- **Judges read the reply.** `answer-names-the-clash` and `answer-follows-source` judged `answer.md`, against the rule of the README that a judge grades only what the reply says. The requests now ask for the answer at the end of the reply, the judges read the reply, and `model.md` is the only file the cases may write.
- **The rule outside Git** is a goal of `RETHINK.md`, and `rethink-outside-git` checks it: without named files and outside Git, there is nothing to rethink, and nothing is written. The case gets `Bash`, as a real session that checks for Git has a shell, and its scaffold makes the working directory no repository with a `.git` file that points nowhere.
- **The names.** A case of `think-in-math` starts with `think-` or `rethink-`, and the README ties a case to its skill by that name. The reminder cases of ticket 05 start with `rethink-reminder-` and fit the rule.
- **Where the model goes.** The model stays in the reasoning, which no grader sees. Each case for the model asks for it in a file, as the Boundary of `SKILL.md` allows for an eval.
- **The light path.** It applies only when no Markdown file is written, so `think-light` asks for `model.txt` and `answer.txt`.
- **The files without a shell.** `rethink-changed-files` gets no shell, as the conditions require. The model learns the changed files from the Git status that Claude Code gives at the start of a session.
- **The skill's `description`** still speaks of rethinking written .md files, though a rethink of named files takes any extension. `rethink-clean-file` passes with a `.txt` file, so the description stays as it is.
- **The model's form.** The graders accept a fence around the model and checks after it, because the Output section governs the model and not the rest of the file. They accept `(empty)` under an empty solution, and a dialect that is the language of a source of truth, such as `L* := JavaScript`, as step 2 allows.
- **The project's instructions in an eval.** A run loads neither `CLAUDE.md` nor `AGENTS.md`, not even a `CLAUDE.md` the scaffold writes: its text appears nowhere in the session. A language rule there reaches the model only if it reads the file.
- **The language of `think-light`.** The case asks in English, and its project sets no language, so the answer must be in English, the language of the request. Russian is only this repository's preference for its operator, and no case expects it.
- **Fixtures and graders fixed after a run.** The first text of `rethink-clean-file` let a booking run overnight, a real defect, so the file became one sentence. The grader of `rethink-history-only` wanted the word "nothing" and became a judge. The grader of `think-inconsistent` wanted the file to end with the model. The grader of `think-decision` wanted a digit as the dialect. After the merged runs, the judge of `rethink-history-only` failed a reply that left the ticket alone and only remarked on one of its sentences, and the pairing grader of `think-decision` took a `Check`, `Witness` or `Boundary case` line after the model for a formula without a sentence.
- **The repairs.** After the failed runs, `SKILL.md` got three sentences:
  - the light path answers in the language step 7 names, with one sentence and nothing before or after it;
  - step 1 reads the glossary before it names the entities;
  - a model saved to a file keeps the form of the Output section, without headings or list marks.

  The operator allowed a second repair, beyond the one of the README, after `think-decision` kept missing the glossary. Step 1 now looks for the root and capsule glossaries before it names the entities, and its Done condition requires the look.
