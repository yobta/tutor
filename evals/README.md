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

Setup writes only after the operator has agreed to its list of changes. A case for the list gives setup the first message and checks that it calls neither `Write` nor `Edit`. A case for the result [continues a recorded conversation](#continuing-a-recorded-conversation) with the agreement.

Run this command in the root of the repository. It runs one case, here `first-correction`. For another case, put the name of its directory in both places:

```sh
claude plugin eval . --eval-dir evals/cases --case first-correction \
  --model claude-opus-5-5 --judge-model claude-haiku-4-5 \
  --runs 3 --concurrency 3 --ablation none \
  --scaffold --no-publish --output-dir evals/results/first-correction \
  --allow-tools Write Edit
```

- **Passed** means a score of 1.00, so every check held in all three runs. Anything less is a failure, even if only one run of three missed it.
- **`place-not-named`** needs `--judge-model claude-opus-5-5`. With the same rubrics, Claude Haiku 4.5 rejected replies that meet them. Opus passed two of those replies and rejected six spoiled ones, each in 3 of 3 votes.
- **After a failed case**, repair the skill once and repeat only that case, again with three runs. If it fails once more, stop working on it and report how many of the three runs met the goal.
- **A run that ended with an API or usage-limit error** says nothing about the skill. Run the case again. The error is in the output and in `cases[].arms.with[].error` of `aggregate-result.json`.
- **A new case** is also run once without the plugin, to see whether the skill adds anything: use `--runs 1` and leave out `--ablation none`. Equal scores are worth a note and are no failure. This does not apply to a case with a recorded conversation, because the recording already contains the work of the plugin.
- **While you work on a case**, `--runs 1` is enough. `--keep-temp` keeps the transcript and the files of the run.
- **Outside Git:** every run works in a directory inside a Git repository that `claude plugin eval` keeps in a parent directory. A case that needs a project outside Git writes a `.git` file with the line `gitdir: /nonexistent-plugin-eval-repo` in its scaffold, as `rethink-outside-git` does. Git then answers "not a git repository" there. Claude Code still tells the session that the directory is a repository, so if the session has no shell to ask Git, the project's `AGENTS.md` must say that it does not use Git, as in `outside-git`.
- **`.claude/`:** Claude Code refuses every write to this directory of the project in an eval, and no allowed tool changes that. A case can check what setup says about it, and only a trial in a disposable project can check the change itself.
- **Delivery and the commit:** in a case for setup, the session has no shell. It cannot start the sessions that check delivery, delete a file or commit. A case can check that setup says so, and only a trial can check the rest.
- **Trust:** `claude plugin eval` runs the plugin and the scaffold scripts as you. In a checkout that Claude Code does not trust yet, it asks first. Without a terminal it refuses instead.

### Parts

| Path | Content |
| --- | --- |
| `cases/<case>/prompt.md` | Situation, goals, limits and the request |
| `cases/<case>/scaffold.sh` | What the case adds to the project of `project.sh` |
| `cases/<case>/graders/` | One check per file |
| `cases/<case>/request.md` | The first message of a recorded conversation |
| `cases/<case>/history.jsonl` | The recorded conversation: the first message and the answer to it |
| `record.py` | Makes the recorded conversation of a case |
| `project.sh` | The small project that every case starts from |
| `project-with-hook.sh` | The same project with a hook of its own that gives rules to skills, for the cases about a duplicate mechanism. The hook and `npm run check` also work in a real session, if `node` runs there |
| `plugins/mattpocock-skills/` | Stand-in for the vendor plugin of the same name, so that no case depends on an installed one |

The stand-in is outside `cases/`, because `claude plugin eval` accepts a plugin inside its eval directory only in the directory of a single case.

### Continuing a recorded conversation

The `case.yaml` of such a case names `history.jsonl` under `context.history_file`. The session resumes that conversation, and the text in `prompt.md` is the operator's next message. The project comes from `scaffold.sh`, as in every case, and the session finds its files although each run has a new directory. The skill does not start again. Its text is the one in the recording.

To make a recording, write the first message into `request.md` and the situation into `scaffold.sh`. Then run this command in the root of the repository, here for `first-correction`:

```sh
uv run --no-project evals/record.py first-correction
```

It runs the first message once with the plugin and saves the conversation. A recording is always such a run. Never write or edit one by hand. Read the last message in it before you write the agreement, because the agreement has to fit the list that the operator saw.

**Make the recording again** if one of these changed since it was made:

- The text of a goal that the case checks, or of a file that this goal relies on. A recording with the older text proves nothing about the new one.
- `request.md`, `scaffold.sh`, or the script it starts from: `project.sh` or `project-with-hook.sh`.

**Personal data.** The script keeps only the messages and drops everything else in the session file, such as request numbers and the model's encrypted thinking. It replaces the paths of the repository, of the run and of your home directory, and the two made-up addresses of the commits in a run. If it still finds a home directory, your user name in a path, an email address or an account number, it saves nothing and names what it found. Look through a new recording yourself before you commit it.

**Limits:**

- The path of the plugin in a recording does not exist, so the resumed session cannot open a practice or a strategy that it did not read before. Setup reads them before it shows the list.
- A check of tool calls sees only the calls after the agreement. It cannot check that the skill started. The script does that and saves nothing if the skill did not start or if it wrote a file.
- The script records one message and the answer to it. It cannot record a second answer.
- Each run of such a case adds its raw session to a file next to `history.jsonl`, named after the session. It holds request numbers and other data that the script removes from a recording. Git ignores these files. Never commit one. Every run starts from `history.jsonl`, so they do not influence later runs.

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
