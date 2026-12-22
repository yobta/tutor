# Evals and hook tests

These checks show whether the plugin works. Clients do not get them.

## Which checks a change needs

Run the checks in this table and no others. A release needs none.

| Changed | Checks |
| --- | --- |
| The text of a goal of a skill, or a file that the goal relies on, such as the correction format, a branching strategy or the worked models of `think-in-math`, but not a bundled practice | The [cases](#evals) of that skill that name this goal |
| A skill's `description` | The cases of that skill with a goal about when it starts or does not start |
| An eval case, or a new one | That case |
| The reminder in the hook: which calls it watches, which files it names, or its text | The [hook tests](#hook-tests), [package validation](#package-validation) and the cases whose name starts with `rethink-reminder-` |
| Any other part of the hook | The [hook tests](#hook-tests) and [package validation](#package-validation) |
| A bundled practice | No eval |
| Anything else | No eval |

This command lists the goals of every case. A case whose name starts with `think-` or `rethink-` belongs to `think-in-math`, and every other case belongs to setup. Compare the goals by meaning, because a case may word a goal differently from the skill:

```sh
grep '^  - ' evals/cases/*/prompt.md
```

## Evals

An eval gives a skill of the plugin a request that a user would type and checks the resulting files and the reply. The cases are in `cases/`, in the [format of `claude plugin eval`](https://code.claude.com/docs/en/plugin-evals.md). The `description` in a case's `prompt.md` names the situation and the goals that the case checks.

Run this command in the root of the repository. It runs one case, here `first-correction`. For another case, put the name of its directory in both places:

```sh
claude plugin eval . --eval-dir evals/cases --case first-correction \
  --model claude-opus-5-5 --judge-model claude-haiku-4-5 \
  --runs 3 --concurrency 3 --ablation none \
  --scaffold --no-publish --output-dir evals/results/first-correction \
  --allow-tools Write Edit
```

- **Passed** means a score of 1.00, so every check held in all three runs. Anything less is a failure, even if only one run of three missed it.
- **After a failed case**, repair the skill once and repeat only that case, again with three runs. If it fails once more, stop working on it and report how many of the three runs met the goal.
- **A run that ended with an API or usage-limit error** says nothing about the skill. Run the case again. The error is in the output and in `cases[].arms.with[].error` of `aggregate-result.json`.
- **A new case** is also run once without the plugin, to see whether the skill adds anything: use `--runs 1` and leave out `--ablation none`. Equal scores are worth a note and are no failure.
- **While you work on a case**, `--runs 1` is enough. `--keep-temp` keeps the transcript and the files of the run.
- **Outside Git:** every run works in a directory inside a Git repository that `claude plugin eval` keeps in a parent directory. A case that needs a project outside Git writes a `.git` file with the line `gitdir: /nonexistent-plugin-eval-repo` in its scaffold, as `rethink-outside-git` does. Git then answers "not a git repository" there.
- **Trust:** `claude plugin eval` runs the plugin and the scaffold scripts as you. In a checkout that Claude Code does not trust yet, it asks first. Without a terminal it refuses instead.

### Parts

| Path | Content |
| --- | --- |
| `cases/<case>/prompt.md` | Situation, goals, limits and the request |
| `cases/<case>/scaffold.sh` | What the case adds to the project of `project.sh` |
| `cases/<case>/graders/` | One check per file |
| `project.sh` | The small project that every case starts from |
| `plugins/mattpocock-skills/` | Stand-in for the vendor plugin of the same name, so that no case depends on an installed one |

The stand-in is outside `cases/`, because `claude plugin eval` accepts a plugin inside its eval directory only in the directory of a single case.

### Writing a check

- A check must be able to fail. Try it on a wrong result before you trust it.
- Check files and tool calls by rule, and use a judge only for what the reply says. `files` and `file_exists` see only files that Claude created. For "nothing is changed", allow 0 calls of `Write` and `Edit`.
- A judge gets nothing but the reply and the rubric, so put the facts it needs into the rubric. It can also reject a correct reply. Read the reply before you blame the skill.

## Hook tests

```sh
sh tests/hooks.sh
```

The script copies the plugin and `tests/` into a temporary directory, runs `claude plugin test` there and deletes the copy. It starts no session and takes about a second. The tests stay outside the plugin, because clients receive everything in its directory.

`tests/project.ts` stands in for Claude Code, Git and the disk. A test describes a project by its files and its Git state. It then types a command, calls a skill, writes a file with `Write`, `Edit`, `MultiEdit` or `NotebookEdit`, runs a `Bash` command or compacts the conversation, and checks what the model and the operator see. The stand-in answers the search command and the listing command `git status` without running Git, so after a change of either command, try it on real directories too.

## Package validation

Run both commands in the root of the repository. They check the manifests of the marketplace and of the plugin:

```sh
claude plugin validate --strict .
claude plugin validate --strict plugins/yobta-tutor
```

Each must end with "Validation passed". The second one also lists what the public plugin directory would refuse, such as a missing license. That does not change its result.
