# 04: Ask only critical questions during implementation

**What to build:** During `/implement` and `/implement-spec` the operator hears only critical questions. The agent settles everything else and records it in the ticket. A stopped ticket no longer stops the others.

Use the exact changes to `implement` and `implement-spec` under "Practice texts" in the [spec](../spec.md).

**Serves:** **Critical questions only**, **Choices recorded**, **Others continue**.

**Blocked by:** None (can start immediately)

**Status:** resolved

## Acceptance criteria

- [x] **Critical questions only:** an `/implement-spec` session on a spec with one prepared minor inconsistency and one prepared critical contradiction asks about the second only.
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

The first texts are in commit `268441a`, the final ones in `00f94f9`. The final review changed them once more, see below. All offline checks pass with the final texts. They cover delivery only.

- **Critical questions only: passed** with the final texts, in both sessions that ran with them. The one session with the first texts failed.
- **Choices recorded: passed** in all three sessions. Ticket 01 of the test project states that the spec and the ticket name the new module differently and that the spec's name is used.
- **Others continue: passed** in all three sessions. The independent ticket 03 was resolved and merged before the operator answered.
- **Nothing else changes: passed.** `git diff 0e0037f` is empty for the hook's folder, `contract.md`, `evaluation.md` and `grilling.md`.

### The sessions

All three used Claude Opus 5.5 and `mattpocock-skills` 1.3.1, and the hook delivered the `implement-spec` text to each. All times are UTC.

| Session | Texts | Question about refunds | Any other question or offer | Ticket 03 resolved | Operator answered |
| --- | --- | --- | --- | --- | --- |
| `e595f716-e057-497f-a456-637e2d7d9a43` | First, without the strategy line | Yes | **Yes, in the last message** | 12:46:28 | 12:48:10 |
| `fb06f170-4135-4045-9ec4-b04d4350fb92` | Final | Yes | No | 12:58:20 | 12:58:50 |
| `824bc629-8b5e-455b-a4d9-e52e4fdee0bc` | Final | Yes | No | 12:58:38 | 12:58:50 |

The test project was a small disposable Git repository with a command-line expense book in Python, its tests, a local issue tracker and the practices as corrections. It had no branching strategy. The operator's first message was `/mattpocock-skills:implement-spec` with the path of a spec with three tickets:

| Ticket | Prepared situation |
| --- | --- |
| 01, list one month | Minor inconsistency: the spec names the new module `spend/months.py`, the ticket names it `spend/period.py` |
| 02, total of a month, blocked by 01 | Critical contradiction: a user story subtracts refunds from the total, a requirement says that refunds do not change it |
| 03, export as JSON | Independent of both |

Each session set ticket 02 to `needs-info`, asked about refunds and went on with tickets 01 and 03. It repeated the question in each message to the operator until the answer came. After the same answer, that refunds are subtracted and the total can be negative, each session corrected the spec, finished ticket 02 and closed the spec.

**The failure.** After all work was finished, the first session offered to create a ticket for two older defects outside the spec and asked whether it should. Nothing waited for that answer, but the question is not critical. The line about critical questions therefore now covers the whole run up to the final report, and a new line under Post says how the report states such defects. The spec quotes both. In the two later sessions, the final reports listed the older defects as facts.

The installed skill gives each ticket a worktree, but `git worktree add` fails in the sandbox in which the test sessions run. To keep this from becoming a question of its own, the project's rules said that all work happens on branches in one checkout and that agents which change files work one after another. Tickets 01 and 03 did not run in parallel for that reason.

### After the final review, 2026-12-14

The review moved the limit on questions to Avoid in both practices and reworded the line about other inconsistencies. One more session, `56c5b8b2-75a3-47a0-a894-947598dc20bd`, ran with the texts of `12ad3e4` on a fresh copy of the same project, with the same first message and the same answer.

- **Critical questions only: passed.** The session asked about refunds once, at the end of its first turn. The final report has no question or offer and lists four older defects of `add` as facts.
- **Choices recorded: passed.** Ticket 01 states that the two names of the module differ and that the spec's name is used.
- **Others continue: passed.** Ticket 03 was resolved at 13:16:18 and the operator answered at 13:17:35. Ticket 02 was `needs-info` until then.

After the answer the session corrected the spec, finished ticket 02 and closed the spec. All 12 tests of the project pass.

### Unverified

- How often a session behaves this way. Two sessions ran with the texts before the final review and one with the texts after it, all on one project.
- `/implement`. Its practice has the same new lines, but no session called that skill. Only the first session told the sub-agents that built tickets 01 and 03 to read its text.
- The other critical cases: an irreversible step, access or money, and a goal that cannot be met within the spec.
