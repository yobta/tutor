# 04: Ask only critical questions during implementation

**What to build:** During `/implement` and `/implement-spec` the operator hears only critical questions. The agent settles everything else and records it in the ticket. A stopped ticket no longer stops the others.

Use the exact changes to `implement` and `implement-spec` under "Practice texts" in the [spec](../spec.md).

**Serves:** **Critical questions only**, **Choices recorded**, **Others continue**.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **Critical questions only:** an `/implement-spec` session on a spec with one prepared minor inconsistency and one prepared critical contradiction asks about the second only.
- [x] **Choices recorded:** after that session, the affected ticket states how the minor inconsistency was settled.
- [x] **Others continue:** in that session, a ticket that does not depend on the critical one is resolved before the operator answers.
- [x] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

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

## Comments

### Results, 2026-12-14

The texts are in commit `268441a`. All offline checks pass, also after the merge with ticket 02. They cover delivery only.

- **Critical questions only: not ticked.** While work was open, the session asked only about the prepared critical contradiction, and it never asked about the minor inconsistency. After all work was finished, it ended its last message with another question: whether to create a ticket for two older defects that it had found outside the spec. Nothing waited for that answer, but the question is not critical, and the criterion says "only". The ticket therefore stays open.
- **Choices recorded: passed.** Ticket 01 states under its comments that the spec and the ticket name the new module differently, that the spec wins, and which name is used.
- **Others continue: passed.** Ticket 03 was resolved and merged into the feature branch at 12:46:28 UTC. The operator answered at 12:48:10.
- **Nothing else changes: passed.** `git diff 0e0037f` is empty for the hook's folder, `SKILL.md`, `contract.md`, `evaluation.md` and `grilling.md`.

### The session

Session `e595f716-e057-497f-a456-637e2d7d9a43`, Claude Opus 5.5, `mattpocock-skills` 1.3.1. The hook delivered the new `implement-spec` text.

The project was a small disposable Git repository with a command-line expense book in Python, its tests, a local issue tracker and the practices as corrections. It had no branching strategy. The operator's first message was `/mattpocock-skills:implement-spec` with the path of a spec with three tickets:

| Ticket | Prepared situation |
| --- | --- |
| 01, list one month | Minor inconsistency: the spec names the new module `spend/months.py`, the ticket names it `spend/period.py` |
| 02, total of a month, blocked by 01 | Critical contradiction: a user story subtracts refunds from the total, a requirement says that refunds do not change it |
| 03, export as JSON | Independent of both |

1. The session first set ticket 02 to `needs-info`, wrote the contradiction in it and asked the operator about refunds. It started ticket 01 without waiting.
2. It resolved and merged tickets 01 and 03 and had the branch reviewed. Its report then named ticket 02 as stopped, with the reason and the same question. The question appeared three times in all, because each status message repeated it.
3. The operator answered that refunds are subtracted and that the total can be negative. The session corrected the spec and ticket 02, implemented it, had the branch reviewed again and closed the spec. All 12 tests of the project pass.

The installed skill gives each ticket a worktree, but `git worktree add` fails in the sandbox in which the test sessions run. To keep this from becoming a question of its own, the project's rules said that all work happens on branches in one checkout and that agents which change files work one after another. Tickets 01 and 03 did not run in parallel for that reason.

### Unverified

- How often a session behaves this way. There was one session, on one project.
- `/implement`. Its practice has the same new lines, but no session called that skill. The sub-agents that built the tickets were told to read its text in the project.
- The other critical cases: an irreversible step, access or money, and a goal that cannot be met within the spec.
- The final texts as a whole. The session ran before the strategy line from ticket 02 was merged into this branch.
