# 02: Let the practices find the project's branching strategy

**What to build:** In a project with a branching strategy, a skill that writes or reviews work follows it. In a project without one, the skill works as before. The practices themselves say nothing about how to branch.

Use the exact texts under "Practice texts" in the [spec](../spec.md): the strategy line in eight practices, the new `domain-modeling` practice, and the changes to `wayfinder`.

**Serves:** **Strategy followed**, **No opinion**.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **Strategy followed, text:** `/usr/bin/python3 tests/verify.py` passes and fails if the line "Find the project's branching strategy. If there is one, follow it throughout the work." is missing from any of the eight practices.
- [ ] **Strategy followed, without a file:** in a disposable project with the corrections and no strategy, a `/to-spec` session writes the spec, creates no branch or worktree, and neither stops over the missing file nor mentions setup.
- [ ] **No opinion:** a reader finds no line in the bundled practices that prescribes or forbids a branch, worktree, merge, push or pull request, apart from references to the project's own rules.
- [ ] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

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
