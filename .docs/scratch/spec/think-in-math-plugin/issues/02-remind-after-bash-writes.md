# 02: Remind after files written through `Bash`

**What to build:** In a project that lists `".md"` under `lintWithMath`, the model runs `sed -i` on a Markdown file, writes one with a heredoc, or runs a script that writes `docs/a.md` and `docs/b.md`. Right after the call it reads one reminder that names exactly those files. A failing Git or a slow disk never breaks the call.

**Serves:** **R-WATCH**, **R-WRITTEN**, **R-NOBLOCK**, **R-TIME** and **R-WARN** in the [spec](../spec.md), for `Bash` and as a whole.

**Interface:** the reminder of ticket 01, which now also follows a `Bash` call.

**Blocked by:** 01 (needs the key, the config lookup from a file's checkout, the reminder and the list of reminded files)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **AC-WATCH:** In hook tests, these give a reminder for a listed file:
  - a finished `Write`, `Edit`, `MultiEdit` and `NotebookEdit`;
  - a `Bash` call, whether or not it ended with an error;
  - a `Write` inside a sub-agent.

  A denied call gives none. A `Write` that ended with an error gives none.
- [ ] **AC-WRITTEN:** In hook tests, each of these `Bash` calls gives a reminder that names exactly the written files:
  - a call that creates `new.md`;
  - a call that writes again to `dirty.md`, which was already changed before the call;
  - a call that writes `a.md` and `b.md`;
  - a call that creates `fresh/dir/y.md` in a new directory;
  - a call that appends to `fresh/dir/y.md`, which is still untracked.

  A call that changes no listed file gives none.
- [ ] **AC-NOBLOCK:** In hook tests with a failing Git while the config is looked up, a failing Git while a `Bash` call is looked at, an unreadable disk, a look that exceeds 5,000 ms and an error thrown inside the hook, every tool call runs exactly once and returns its own result unchanged.
- [ ] **AC-WARN:** In hook tests with the key set, a failing Git while a `Bash` call is looked at, an unreadable disk, a look that exceeds 5,000 ms and an error thrown inside the hook give the operator one line starting with `yobta-tutor:` for the whole session, without text from a file. The model gets no part of it. A failing Git while the config is looked up gives no line for the reminder.
- [ ] The listing command, run on real directories, names a file in a new untracked directory, an append to an untracked file and a second write to a changed tracked file. It names no file that Git ignores.
- [ ] The README states the exceptions for `Bash` listed below.
- [ ] The hook tests and `claude plugin validate --strict` on both manifests pass.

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
