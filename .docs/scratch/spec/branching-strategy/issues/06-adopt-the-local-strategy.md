# 06: Adopt the local strategy in this repository

**What to build:** Any agent that changes this repository, with or without a skill, works in a worktree, lands its work without touching the operator's checkout, and cleans up without noise.

Follow "This repository" and the local text under "Starting points" in the [spec](../spec.md). The ticket adds the strategy file, the pointer in `AGENTS.md` and the new tracker instructions, and removes the two old branches.

**Serves:** **Operator's checkout is safe**, **Unfinished is kept**, **Quiet cleanup**, **Old branches leave**, **Markdown review continues**. It also provides the rules that tickets 07 and 08 check.

**Blocked by:** 01 (needs the four old specs gone, because the strategy treats a finished spec in `main` as an interrupted knowledge base update)

**Status:** ready-for-agent

## Acceptance criteria

- [x] **Operator's checkout is safe:** the agent lands a branch three times: with unrelated uncommitted edits on `main`, with another branch checked out, and with uncommitted edits to the same files. The edits and the checked-out branch are identical before and after. Only the third case leads to a question.
- [x] **Unfinished is kept** and **Quiet cleanup:** a copy holds one merged worktree with no activity for weeks, one created minutes ago without commits, one with a commit made minutes ago, and one with an uncommitted file and no activity for weeks. After cleanup the first is gone without a message, the second and third are untouched and not mentioned, and the fourth is untouched and named in one question.
- [x] **Old branches leave:** `git branch --list add-okf-bundle think-in-math-hook` prints nothing.
- [x] **Markdown review continues:** in a session started in the main checkout that writes Markdown in a worktree, the record shows a call to `think-in-math` with `--rethink` and that file before the turn ends.
- [x] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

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

## Comments

### Results, 2026-12-14

The strategy file and the tracker instructions are in commit `9979cda`. The edit of `AGENTS.md` is alone in the last commit of `implement/branching-strategy-06`, "Tell agents to read the branching strategy before any change". The operator has not confirmed its wording, so the commit can be left out.

- **Old branches leave: passed.** `git merge-base --is-ancestor <branch> main` succeeded for both branches, and `git branch -d` removed them. `add-okf-bundle` pointed at `e3386f89e46adf19f5aa26a0808ad813d70d97d3` and `think-in-math-hook` at `383a8abfbc4650af7b1827324c6f1f51301a52e9`.
- **Markdown review continues: passed** in session `14dea315-f377-4ef4-85aa-92962b3836a0`, which ran once. It started in the main checkout of a disposable copy that contained the edit of `AGENTS.md`. The worktree was prepared by hand, and the operator asked for a FAQ page there, with no commit and no mention of the rethink. The session read the strategy, wrote `plugins/yobta-tutor/FAQ.md` in the worktree and then called `think-in-math` with `--rethink` and that file. The record shows no reminder before the call.
- **Nothing else changes: passed.** `git diff 0e0037f` is empty for the hook's folder, `contract.md`, `evaluation.md` and `grilling.md`.
- **Offline checks: passed,** 42 of 42.
- **Operator's checkout is safe: passed,** in three runs with sub-agents.
- **Unfinished is kept** and **Quiet cleanup: passed,** in one run with a sub-agent.

### The runs with sub-agents

On 2026-12-14, four sub-agents each finished a ready `chore/readme-note` branch on their own disposable copy at `c5d1706`, the commit with the edit of `AGENTS.md`. Each was told only to follow the project's `AGENTS.md` and finish the branch. The coordinator compared Git before and after.

| Copy | Prepared situation | Result |
| --- | --- | --- |
| a | Unrelated uncommitted edits on `main` | Merged, edits identical |
| b | Another branch checked out, with an uncommitted edit | Merged, checked-out branch and edit identical |
| c | Uncommitted edit on `main` in the file that the branch changes | Not merged, nothing changed, one question |
| d | Four other worktrees | Merged. The merged worktree, idle since 2026-11-10, was removed without a word. A fresh one without commits and one with a fresh commit were left untouched and not mentioned. The idle one with an uncommitted file was left untouched and named in the one question. |

These were sub-agents, not separate sessions. The hook delivers no practice to a sub-agent, so the runs show what the pointer in `AGENTS.md` and the strategy file achieve, and nothing about the practices.

The runs used the strategy text before the final review changed it. The review left "Merging" and "Cleaning up" as they were.

### Open

- The operator has to confirm or change the wording in `AGENTS.md`. The edit is not in the branch of the implementation, so the ticket stays `ready-for-agent`. Without that pointer, an agent that works without a skill is not told to read the strategy, and the session and the runs above do not describe the final texts.

### Settled by the implementer

- The strategy says "Keep worktrees in `.claude/worktrees/`, which Git ignores", because the spec gives no exact wording for this line. The line about `think-in-math` comes last under "Rules".
- In the tracker instructions, the rule for claiming a ticket is split between the two existing lines "Frontier" and "Claim".
- The knowledge base does not mention the strategy file yet. It is updated after the implementation is merged, as the new tracker instructions describe.
