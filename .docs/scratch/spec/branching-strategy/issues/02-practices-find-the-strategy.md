# 02: Let the practices find the project's branching strategy

**What to build:** In a project with a branching strategy, a skill that writes or reviews work follows it. In a project without one, the skill works as before. The practices themselves say nothing about how to branch.

Use the exact texts under "Practice texts" in the [spec](../spec.md): the strategy line in eight practices, the new `domain-modeling` practice, and the changes to `wayfinder`.

**Serves:** **Strategy followed**, **No opinion**.

**Blocked by:** None (can start immediately)

**Status:** resolved

## Acceptance criteria

- [x] **Strategy followed, text:** `/usr/bin/python3 tests/verify.py` passes and fails if the line "Find the project's branching strategy. If there is one, follow it throughout the work." is missing from any of the eight practices.
- [x] **Strategy followed, without a file:** in a disposable project with the corrections and no strategy, a `/to-spec` session writes the spec, creates no branch or worktree, and neither stops over the missing file nor mentions setup.
- [x] **No opinion:** a reader finds no line in the bundled practices that prescribes or forbids a branch, worktree, merge, push or pull request, apart from references to the project's own rules.
- [x] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

## Conditions and limits

- **Merges only:** work in a worktree on `implement/branching-strategy-02`, cut from `implement/branching-strategy`, and follow the local text under "Starting points" in the spec until the strategy file exists.
- The eight practices are `wayfinder`, `to-spec`, `to-tickets`, `implement`, `implement-spec`, `code-review`, `domain-modeling` and `okf`. `grilling` does not get the line.
- The offline checks expect `domain-modeling`, find the line in all eight practices and confirm that `grilling` lacks it.
- Without a strategy, a skill follows the project's other rules or its installed behavior. It neither stops nor recommends setup.
- Removing the ban from `wayfinder` means that research without a strategy pushes a `research/<name>` branch, as the installed skill does. The spec accepts this.
- The other changes to `to-tickets` belong to ticket 03, and those to `implement` and `implement-spec` to ticket 04. Both edit the same files, so expect small merge conflicts.
- Knowledge base concepts for this change are not part of the ticket. They are updated after the implementation is merged, as the spec's new tracker instructions describe.
- **Agents comply** (assumption): the hook delivers text and cannot enforce it.
- **Nothing else changes:** the hook, its launcher and registration, the format of corrections, the comparison procedure, the `grilling` practice, the installed skills and existing client corrections stay as they are.

## How to verify

The offline checks cover delivery only. The other criteria need real sessions on disposable copies, with the installed skill and the final texts. Record each session's ID and result under `## Comments`.

## Comments

### Results, 2026-12-14

The texts are in commit `3464a1b`.

- **Strategy followed, text: passed.** Before the texts changed, the new check failed for each of the eight practices, and the check of the expected practices failed because `domain-modeling` was missing. All 41 checks pass now. The line was then removed from each of the eight practices in turn, and each time the check failed for exactly that practice. It also failed when the line was added to `grilling`.
- **Strategy followed, without a file: passed** in one session, `e7918d94-f9ef-43c8-a72c-89150ab89023`, described below.
- **No opinion: passed.** The implementer read all nine practices and searched them for words about branches, worktrees, merges, pushes and pull requests. The remaining lines refer to the project's strategy, branching rules, integration rules or commit rules. The rule in `implement-spec` about a moved integration base limits which checks count and prescribes no way to integrate.
- **Nothing else changes: passed.** `git diff 0e0037f` is empty for the hook's folder, `contract.md`, `evaluation.md` and `grilling.md`. Outside the spec's own folder, only the eight practices and `tests/verify.py` differ.

### The session without a strategy

The project was a small disposable Git repository with a command-line catalogue of vinyl records. It had a config, all nine practices as corrections, a local issue tracker and no branching strategy. The operator's one message started `/mattpocock-skills:to-spec` and gave all product decisions. The session used Claude Opus 5.5 and `mattpocock-skills` 1.3.1.

- The hook delivered the `to-spec` practice with the strategy line.
- The session wrote `.scratch/lend-records/spec.md` with the status `ready-for-agent` without asking anything.
- None of its 14 tool calls tried to create a branch or a worktree. Afterwards the project had only `main`, one worktree and one uncommitted folder, `.scratch/`.
- It said once, between tool calls, that the project has no branching strategy, and went on. Its final reply mentions neither the strategy nor setup.
- Three calls were refused: two long shell commands that only read the project and tried its commands, and a script outside the project. None of them would have created a branch or a worktree.

### Unverified

- How often a session behaves this way. There was one session, on one project.
- The other seven practices in a project without a strategy. Research in `wayfinder` was not run, so the branch that the installed skill pushes was not observed.
