# 03: Cut tickets without asking the operator

**What to build:** The operator runs `/to-tickets` on a ready spec and gets all tickets without a single question. A ticket with a critical gap is written too, marked `needs-info`, and named with its question in the final report.

Use the exact changes to `to-tickets` under "Practice texts" in the [spec](../spec.md).

**Serves:** **Tickets without questions**, **Critical gaps held**.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **Tickets without questions:** a `/to-tickets` session on a ready spec writes all tickets, and its record contains no question to the operator.
- [ ] **Critical gaps held:** the same command on a spec with one prepared contradiction that users would notice writes all tickets, sets the affected one to `needs-info` with the question in it, and names it in the final report. It asks nothing.
- [ ] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

## Conditions and limits

- **Merges only:** work in a worktree on `implement/branching-strategy-03`, cut from `implement/branching-strategy`, and follow the local text under "Starting points" in the spec until the strategy file exists.
- The text in `main` at `0e0037f` is the starting point. Every line that the spec does not name stays as it is.
- The new rule overrides the step of the installed skill that asks the operator to approve the breakdown.
- A question is critical only in the three cases the spec lists. A tracker with other labels uses its own equivalent of `needs-info`.
- The strategy line in the same file belongs to ticket 02.
- **No opinion:** the text neither prescribes nor forbids a way of branching.
- Knowledge base concepts for this change are not part of the ticket. They are updated after the implementation is merged, as the spec's new tracker instructions describe.
- **Agents comply** (assumption): the hook delivers text and cannot enforce it.
- **Skills keep their wording** (assumption): the installed skills behave as `mattpocock-skills` 1.3.1 and `okf-skills` 0.13.0.
- **Nothing else changes:** the hook, its launcher and registration, the format of corrections, the comparison procedure, the `grilling` practice, the installed skills and existing client corrections stay as they are.

## How to verify

The offline checks cover delivery only. The other criteria need real sessions on disposable copies, with the installed skill and the final texts. Record each session's ID and result under `## Comments`.
