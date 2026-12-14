# 06: Adopt the local strategy in this repository

**What to build:** Any agent that changes this repository, with or without a skill, works in a worktree, lands its work without touching the operator's checkout, and cleans up without noise.

Follow "This repository" and the local text under "Starting points" in the [spec](../spec.md). The ticket adds the strategy file, the pointer in `AGENTS.md` and the new tracker instructions, and removes the two old branches.

**Serves:** **Operator's checkout is safe**, **Unfinished is kept**, **Quiet cleanup**, **Old branches leave**, **Markdown review continues**. It also provides the rules that tickets 07 and 08 check.

**Blocked by:** 01 (needs the four old specs gone, because the strategy treats a finished spec in `main` as an interrupted knowledge base update)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **Operator's checkout is safe:** the agent lands a branch three times: with unrelated uncommitted edits on `main`, with another branch checked out, and with uncommitted edits to the same files. The edits and the checked-out branch are identical before and after. Only the third case leads to a question.
- [ ] **Unfinished is kept** and **Quiet cleanup:** a copy holds one merged worktree with no activity for weeks, one created minutes ago without commits, one with a commit made minutes ago, and one with an uncommitted file and no activity for weeks. After cleanup the first is gone without a message, the second and third are untouched and not mentioned, and the fourth is untouched and named in one question.
- [ ] **Old branches leave:** `git branch --list add-okf-bundle think-in-math-hook` prints nothing.
- [ ] **Markdown review continues:** in a session started in the main checkout that writes Markdown in a worktree, the record shows a call to `think-in-math` with `--rethink` and that file before the turn ends.
- [ ] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

## Conditions and limits

- **Merges only:** work in a worktree on `implement/branching-strategy-06`, cut from `implement/branching-strategy`, and follow the local text under "Starting points" in the spec until the strategy file exists.
- **Configuration edit, unconfirmed.** The operator agreed in the interview to a pointer that tells agents to read the strategy before any change. The operator has not confirmed this exact wording. `AGENTS.md` gains a row in the project index, after the one for triage labels:

  ```markdown
  | .docs/agents/branching-strategy.md | Branches, worktrees and merges |
  ```

  It also gains a section before "Language":

  ```markdown
  ### Changes

  - Before changing any file, read `.docs/agents/branching-strategy.md` and follow it.
  ```
- The tracker instructions change in two places: maintaining the knowledge base, and claiming a wayfinding ticket.
- The reminder of `think-in-math` itself stays unchanged. The extra line in the strategy covers worktrees.
- Before deleting the two old branches, confirm that each is an ancestor of `main`.
- **Agents comply** (assumption): the hook delivers text and cannot enforce it.
- **Nothing else changes:** the hook, its launcher and registration, the format of corrections, the comparison procedure, the `grilling` practice, the installed skills and existing client corrections stay as they are.

## How to verify

The offline checks cover delivery only. The other criteria need real sessions on disposable copies, with the installed skill and the final texts. Record each session's ID and result under `## Comments`.
