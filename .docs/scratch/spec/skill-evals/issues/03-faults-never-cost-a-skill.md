# 03: Keep every skill running when something is wrong, and say what it is

**What to build:** Whatever is broken in the config, the corrections, Git or the hook itself, the skill runs as if the plugin were absent. The operator sees one line that says what to fix. Nothing from outside the project reaches the model.

**Serves:** **R-NOBLOCK**, **R-TIME**, **R-INSIDE** and **R-WARN** in the [spec](../spec.md).

**Interface:** the warnings that start with `yobta-tutor:`.

**Blocked by:** 02 (needs the mod that finds the config and delivers a correction)

**Status:** resolved

## Acceptance criteria

- [x] **AC-NOBLOCK:** In hook tests with a missing, broken and unreadable config, a missing corrections directory, an unreadable correction, a failing and a missing Git and an error thrown inside the hook, the skill runs exactly once, with unchanged input and result.
- [x] **AC-TIME:** The search is started with a limit of at most 5,000 ms. In a hook test where it exceeds the limit, the skill runs without a correction and the operator sees a warning.
- [x] **AC-INSIDE:** In hook tests, nothing is delivered for a `corrections` path or a symlink that leads outside the checkout, into `.git` or into a nested repository, or for a skill used in an unrelated repository. A symlink to a file inside the checkout is delivered.
- [x] **AC-WARN, on use of a skill:** In hook tests, each fault of AC-NOBLOCK except the missing Git gives the operator exactly one line that starts with `yobta-tutor:` and names the problem. The line names the path, if there is one, and contains no text from the file. Nothing is added for the model. A skill without a correction gives no line.

## Conditions and limits

- AC-WARN also has a case after compaction. It is in ticket 04, which brings the restoring.
- A missing `git` program is no fault. The hook then looks in the starting directory and its immediate subdirectories.
- Each fault keeps the wording it has today, with the new file name. The old wording is in the Python hook at commit `a097241`.
- For an error inside the hook, the line that Claude Code itself prints about a skipped hook is enough if it meets AC-WARN.
- A name in a form that cannot have a correction, such as `apps/web:deploy`, is no fault either.
- The README's text on warnings and on what may be read matches the new behavior.
- Do not bring back the old tests of locales, named pipes, deep nesting or literal Markdown sentences. They were dropped on purpose.
- Hook tests stay outside the plugin's directory. No Python and no dependency.

## How to verify

The hook tests cover all criteria. Git and the file system are stand-ins in them, so resolve one symlink that leads outside the project in a live session too, and record it under `## Comments`.

## Comments

Checked on 2026-12-14 with Claude Code 2.1.346 and Git 2.39.5. 71 hook tests pass, and the plugin passes `claude plugin validate --strict`. Removing a check from the hook one at a time made tests fail for each of these: the place of a file, `.git` in any case, nested repositories, the unrelated repository, the time limit, the `.md` file and the characters that break a line.

### Live sessions

Three headless sessions with `claude-haiku-4-5` ran in a subfolder of a throwaway repository, with a stand-in vendor plugin. The correction for `vendor:alpha` was a symlink to a file outside the repository, the one for `vendor:beta` a symlink to a file inside it. Each file had a made-up word.

| Use | Model | Operator |
| --- | --- | --- |
| `/vendor:alpha` typed | Neither the word nor the warning is in the transcript | `correction could not be read: <path of the symlink> (it is outside the project)`, once |
| `vendor:alpha` called by the model | The same | The same, once |
| `/vendor:beta` typed | Answered with the word | Nothing |

With `claude -p --output-format stream-json --verbose`, the line is a row of the subtype `ui_log` with the plugin's name in a field of its own.

### How Claude Code words errors

A throwaway mod made the calls in a live session of 2.1.346 and dropped the prompt, so that no model was asked. The stand-ins in `tests/project.ts` follow what it showed.

- A file system error ends with its code, as in `$.fs.read(<path>) failed: EACCES`. A missing program gives `failed to start: ENOENT`, an exceeded limit `aborted: still running after 300ms`. The hook reads only the code. The types of 2.1.299 also promise the code. If a version leaves it out, the operator gets a line and the skill runs without the correction.
- `$.fs.stat` with `resolve` gives no `realPath` for a symlink that leads nowhere or in a circle, and does not reject.
- `$.fs.read` puts U+FFFD in place of bytes that are not UTF-8.
- `$.fs.stat` removes `..` from a path before it follows symlinks. The hook therefore resolves the working directory first, because Git names the repository's directory from there.

### Settled here

- **Text for `yobta-tutor:`.** Claude Code adds the name, as ticket 01 settled, so the tests compare the line without it.
- **New wording.** The config has no fixed place any more, so the line is `config not found: .yobta/tutor.json in <root>`. Git was not called before, so its faults are new: `config could not be looked up: git failed with exit code 128 in <directory>` and `… git could not be run or took longer than 5 seconds in <directory>`. What Git printed is left out, because it can quote a file. A default directory that is a symlink out of the project has no setting to blame and gives `corrections directory is outside the project: <directory>`.
- **Error inside the hook.** Claude Code reports a skipped hook on the screen only for a mod that it reloads while it runs, according to its reference. The hook therefore catches its own errors and shows the line of the old launcher: `the hook could not run, so no project corrections were applied`.
- **A path from the config.** If the directory named in `corrections` does not exist, the line names it, as before. This is the path that AC-WARN asks for and the only text of a config that can appear. Characters that could break the line become `?`.
- **`"corrections": null`** is an invalid setting. Only an absent one means the default.
- **A character U+FFFD** that really is in a correction also counts as "not UTF-8".
- **Symlinks without a target and circles** both give `No such file or directory`, because Claude Code does not tell them apart.
- **Unrelated repository.** The hook compares the shared Git directory of the working directory with that of `$.session.root()`. If they differ, or if only one of the two is in a repository, it delivers nothing and shows no line. Without Git, it delivers only if the working directory is inside the starting directory and in no nested repository. A worktree therefore gets nothing on a machine without the `git` program.

### For ticket 04

- Call `findCorrections($)` once. It gives the root and the directory, or `undefined` outside the project, or throws a `Fault` that concerns all corrections.
- Call `readCorrection($, root, directory, skill)` for each skill. It returns the text, `undefined` if the file does not exist, or throws an `Unreadable` with `file` and `reason`. Collect these. The old line for several was `corrections could not be read: <file> (<reason>); <file> (<reason>)`.
- `warn($, error)` shows the line. `open` in `tests/project.ts` now stands in for symlinks, errors of the disk, other checkouts and a failing Git. Compaction is still missing there.
- The sentences in the README on stored skill names and on compaction are unchanged.
