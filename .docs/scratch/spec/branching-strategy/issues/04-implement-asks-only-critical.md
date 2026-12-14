# 04: Ask only critical questions during implementation

**What to build:** During `/implement` and `/implement-spec` the operator hears only critical questions. The agent settles everything else and records it in the ticket. A stopped ticket no longer stops the others.

Use the exact changes to `implement` and `implement-spec` under "Practice texts" in the [spec](../spec.md).

**Serves:** **Critical questions only**, **Choices recorded**, **Others continue**.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **Critical questions only:** an `/implement-spec` session on a spec with one prepared minor inconsistency and one prepared critical contradiction asks about the second only.
- [ ] **Choices recorded:** after that session, the affected ticket states how the minor inconsistency was settled.
- [ ] **Others continue:** in that session, a ticket that does not depend on the critical one is resolved before the operator answers.
- [ ] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

## Conditions and limits

- **Merges only:** work in a worktree on `implement/branching-strategy-04`, cut from `implement/branching-strategy`, and follow the local text under "Starting points" in the spec until the strategy file exists.
- A question is critical only in the three cases the spec lists. A check that fails outside the change and a resolved failure that returns belong to the third.
- The old line that stops the whole run is replaced in both files.
- The strategy line in the same files belongs to ticket 02.
- **Operator answers** (expectation): until the operator answers, only the affected ticket waits.
- **No opinion:** the text neither prescribes nor forbids a way of branching.
- Knowledge base concepts for this change are not part of the ticket. They are updated after the implementation is merged, as the spec's new tracker instructions describe.
- **Agents comply** (assumption): the hook delivers text and cannot enforce it.
- **Skills keep their wording** (assumption): the installed skills behave as `mattpocock-skills` 1.3.1 and `okf-skills` 0.13.0.
- **Nothing else changes:** the hook, its launcher and registration, the format of corrections, the comparison procedure, the `grilling` practice, the installed skills and existing client corrections stay as they are.

## How to verify

The offline checks cover delivery only. The other criteria need real sessions on disposable copies, with the installed skill and the final texts. Record each session's ID and result under `## Comments`.
