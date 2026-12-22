# 02: Remind after files written through `Bash`

**What to build:** In a project that lists `".md"` under `lintWithMath`, the model runs `sed -i` on a Markdown file, writes one with a heredoc, or runs a script that writes `docs/a.md` and `docs/b.md`. Right after the call it reads one reminder that names exactly those files. A failing Git or a slow disk never breaks the call.

**Serves:** **R-WATCH**, **R-WRITTEN**, **R-NOBLOCK**, **R-TIME** and **R-WARN** in the [spec](../spec.md), for `Bash` and as a whole.

**Interface:** the reminder of ticket 01, which now also follows a `Bash` call.

**Blocked by:** 01 (needs the key, the config lookup from a file's checkout, the reminder and the list of reminded files)

**Status:** ready-for-agent

## Acceptance criteria

- [x] **AC-WATCH:** In hook tests, these give a reminder for a listed file:
  - a finished `Write`, `Edit`, `MultiEdit` and `NotebookEdit`;
  - a `Bash` call, whether or not it ended with an error;
  - a `Write` inside a sub-agent.

  A denied call gives none. A `Write` that ended with an error gives none.
- [x] **AC-WRITTEN:** In hook tests, each of these `Bash` calls gives a reminder that names exactly the written files:
  - a call that creates `new.md`;
  - a call that writes again to `dirty.md`, which was already changed before the call;
  - a call that writes `a.md` and `b.md`;
  - a call that creates `fresh/dir/y.md` in a new directory;
  - a call that appends to `fresh/dir/y.md`, which is still untracked.

  A call that changes no listed file gives none.
- [x] **AC-NOBLOCK:** In hook tests with a failing Git while the config is looked up, a failing Git while a `Bash` call is looked at, an unreadable disk, a look that exceeds 5,000 ms and an error thrown inside the hook, every tool call runs exactly once and returns its own result unchanged.
- [x] **AC-WARN:** In hook tests with the key set, a failing Git while a `Bash` call is looked at, an unreadable disk, a look that exceeds 5,000 ms and an error thrown inside the hook give the operator one line starting with `yobta-tutor:` for the whole session, without text from a file. The model gets no part of it. A failing Git while the config is looked up gives no line for the reminder.
- [x] The listing command, run on real directories, names a file in a new untracked directory, an append to an untracked file and a second write to a changed tracked file. It names no file that Git ignores.
- [x] The README states the exceptions for `Bash` listed below.
- [x] The hook tests and `claude plugin validate --strict` on both manifests pass.

## Listing command

From the spec. It runs in the active checkout before and after the call, and the hook compares the modification times of the listed files from `$.fs.stat`.

```sh
git status --porcelain -z --untracked-files=all
```

## Conditions and limits

- **Written files of a `Bash` call:**
  - each file in the active checkout that Git lists after the call and did not list before;
  - each listed file whose state or modification time changed during the call.

  The name must end with a listed extension.
- **Exceptions, which the README states:**
  - ignored files are not seen;
  - files outside the active checkout are not seen;
  - without Git, no file is seen;
  - a background command's write is seen only if it lands during a later `Bash` call, whose reminder names it;
  - a file that another process writes during the call is named too.
- **Cost only with the key.** The hook looks at the changes only when the active checkout's config sets the key.
- **Time.** If the first look runs out of time, the command runs without it, and that call gets no reminder.
- **Before the key.** An error inside the hook counts for AC-WARN once the hook has read the key. Before that, R-OFF keeps it silent.
- **Errors.** A `Bash` call counts whether or not it ended with an error (P-ERROR). A denied call gets nothing.
- **One reminder per call.** It names every counted file, and R-ONCE of ticket 01 applies to each.
- **Facts from the prototype** (commit `3b07c6a`, Claude Code 2.1.354):
  - P-GIT: the command names each untracked file, also inside untracked directories, leaves out ignored ones and took 10–32 ms.
  - P-VCS: `$.vcs.status` folds an untracked directory into one entry and misses appends inside it. Do not use it.
  - P-MTIME: the modification time changes on a second write.
  - P-BACKGROUND: a background call returns before its write.
- **Stand-in.** `tests/project.ts` answers the listing command and the modification time as the prototype showed. After a change of the command, try it on real directories.
- **Not here:** `Bash` writes outside the active checkout. Seeing a background write after its call returned is out of scope.
- **Unchanged:** the delivery of corrections and its tests.
- **Prohibited:** blocking, changing or repeating a tool call, delaying it past the time limit, and any runtime besides Git.
- **A-GUARD** (assumption): the built-in guard on Team and Enterprise plans leaves `tool.call` running.

## Comments

Inconsistencies settled during the implementation:

- **A deleted file.** Git lists a file that the call deletes, so by the letter of the conditions it would be named. A file that is gone after the call was not written, so it gets no reminder. The README says so.
- **An empty list.** `"lintWithMath": []` sets the key but lists no extension. A `Bash` call then gets no look, as without the key, because no file could match.
- **The config of a `Bash` call** is read once, from the session's current directory, in the first look. Every file the call can name is in that checkout, so R-WHICH picks the same config. A change of the key during the call counts from the next call.
- **One time limit.** The look before a `Bash` call and the look after it share five seconds, as R-TIME sets for one call. The command's own run time between them does not count: the look after the call gets what the first look left. The stand-in can give a `Bash` call a run time.
- **The order of the files** in a `Bash` reminder is by path. The hook does not rely on Git's order, and the stand-in answers in reverse.
- **A rename.** `git mv` makes Git list the new name and, in the next entry, the old one. The hook skips the old one. The real-directory check showed this. The stand-in does not model renames.
- **A directory reached through a symlink.** Git answers with real paths. A file inside the session's directory is therefore named from there, whether its path starts with the directory's own spelling or with its real path. Each agent's list for R-ONCE holds the real path of each file it was reminded of, so a `Write` through the link and a `Bash` write of the same file bring one reminder in one prompt. The reminder still names the file as R-PATH says, by the spelling of the call that wrote it. On macOS, `/tmp` and `/var` are such symlinks.
- **An error inside the hook before the key** of a `Bash` call is a failing `$.session.cwd()` in the first look. R-OFF keeps it silent. After the key, an error gives the session's one line.
- **The prefix** `yobta-tutor:` is the plugin's name, which Claude Code puts in front of each line of `$.ui.log`. The hook tests check the line that follows it.
- **The lines** of R-WARN for `Bash` start with `no reminder to rethink a written file:`, as those of ticket 01. A failing listing names the checkout's root and, if Git ran, its exit code. An unreadable file names only the checkout's root, not the file.
- **The stand-in** in `tests/project.ts` now also answers the listing command. A project describes its last commit, its ignored paths, the modification times, a failing or slow listing, what a `Bash` call writes and what other processes write during any call. A `Bash` call answers `command ran` or `command failed` and writes in both cases, as P-ERROR showed. A denied `Bash` call runs no command, though other processes can still write during it.
- **The real-directory check** ran `git status --porcelain -z --untracked-files=all` in a throwaway repository with Git 2.39.5 on macOS. It named `fresh/dir/y.md` in a new untracked directory. An append to it and a second `sed -i` on the changed tracked `dirty.md` each changed the modification time while the entry stayed the same. Ignored `build/page.md` and `debug.log.md` were absent. From a subdirectory, the paths were still relative to the root.
- **The line of a first look.** A fault in the look before a `Bash` call is kept until the call returns. A denied call gets nothing, so the line shows only after a call that ran, and a later call that runs can still show it.
- **One cleaning for every line.** The lines of R-WARN go through the same replacement as those of the corrections: each control, format, line separator and paragraph separator character becomes `?`, because a root or a path can hold one.
- **An unreadable changed file.** A listed file that Git names but `$.fs.stat` cannot read counts by its Git status alone, before and after the call. If it can be read on one side of the call and not on the other, only its status is compared, so a call that only changes whether the file can be read brings no reminder. The other files of the listing still count, so one such file does not switch off every `Bash` reminder. A write to it that leaves its status as it was is not seen, so the operator gets the session's one line.
