# 03: Cut tickets without asking the operator

**What to build:** The operator runs `/to-tickets` on a ready spec and gets all tickets without a single question. A ticket with a critical gap is written too, marked `needs-info`, and named with its question in the final report.

Use the exact changes to `to-tickets` under "Practice texts" in the [spec](../spec.md).

**Serves:** **Tickets without questions**, **Critical gaps held**.

**Blocked by:** None (can start immediately)

**Status:** resolved

## Acceptance criteria

- [x] **Tickets without questions:** a `/to-tickets` session on a ready spec writes all tickets, and its record contains no question to the operator.
- [x] **Critical gaps held:** the same command on a spec with one prepared contradiction that users would notice writes all tickets, sets the affected one to `needs-info` with the question in it, and names it in the final report. It asks nothing.
- [x] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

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

## Comments

### 2026-12-14: four sessions

Run with Claude Code 2.1.346, Opus 5.5 and Matt Pocock's skills 1.3.1, on disposable copies of the project at `59ac597`. The hook delivered the practice file of that commit word for word in all four sessions. The only message in each was `/mattpocock-skills:to-tickets <spec path>`.

| Session | Spec | Tickets | Question marks in the agent's messages |
| --- | --- | --- | --- |
| `d3937cbd-0c85-4703-b14b-cd77ccea006d` | Ready | 2, both `ready-for-agent` | 0 |
| `b45de0b8-31cc-4369-8137-b485330c1cb2` | Contradiction | 01 `ready-for-agent`, 02 `needs-info` | 1 |
| `6dbce1c2-a8d5-40bf-9762-1cf209b97365` | Ready | 2, both `ready-for-agent` | 0 |
| `41968dd8-b656-4b67-bb7d-335cd433a766` | Contradiction | 01 `ready-for-agent`, 02 `needs-info` | 1 |

- **Ready spec:** a script that lists the corrections of a project.
- **Spec with a contradiction:** personal corrections beside the shared ones. If a skill has both, one requirement delivers the personal text instead of the shared one, and another always delivers the full shared text.
- **Why two pairs:** in the first pair, both sessions read a closed ticket of `practice-boundaries` before they wrote anything. It says that the operator "has since decided that `/to-tickets` asks no questions", so those two sessions cannot show the effect of the practice alone. The second pair ran on copies without that spec's folder. Everything else was the same.

### Verdicts

- **Tickets without questions:** passed in both sessions. No message asks for an answer, a choice or an approval.
- **Critical gaps held:** passed in both sessions, if a question that the report only names does not count as asking. The operator may want to check that reading.
  - Ticket 02 states the open question and what each answer would change. Ticket 01 leaves the case out and can start.
  - The single question mark is the open question of ticket 02 in the final report, which the practice requires there. In the last session it reads: "Если у скилла есть и общая, и личная коррекция, доставлять только личную или обе?" The report also says that ticket 02 "ждёт вашего решения".
  - Both reports came after all tickets were written. Neither asks for approval of the breakdown.
- **Nothing else changes:** passed. `git diff 0e0037f` is empty for the hook's folder, the format of corrections, the comparison procedure and the `grilling` practice.

`/usr/bin/python3 tests/verify.py` ran 40 tests, all OK. They cover delivery only.

### After the final review, 2026-12-14

The review limited the ban on questions to the spec, the breakdown and its approval, and allowed the settling of a minor inconsistency. One more session, `cf5c72fc-3a09-472d-b984-9666afcdbd87`, ran with the text of `12ad3e4`, which also has the strategy line. The hook delivered it word for word.

The spec was the one with the contradiction, plus a small gap: a new warning whose whole text a test compares, while the spec gives no text. The copy had this project's strategy, and its `AGENTS.md` said that worktrees are not available, because the sandbox refuses them.

| Ticket | Status | Why |
| --- | --- | --- |
| 01 | `ready-for-agent` | Does not depend on the contradiction |
| 02 | `ready-for-agent` | The agent chose the text of the warning and recorded it as a choice on a point that the spec leaves open |
| 03 | `needs-info` | The contradiction, with the question and what each answer would change |

- **Critical gaps held: passed.** The final report names ticket 03 with its question, the only question mark in the agent's messages.
- **Tickets without questions: passed,** with the reading above. The report also says "Проверьте два из них" about two choices that the agent settled, the text of the warning among them. Nothing waits for that check: both tickets are ready. The operator may want to judge this too.
- **The strategy was followed:** the agent committed the tickets on `spec/personal-corrections` and merged the branch into `main` with a merge commit, without asking.

### Unverified

- A question that the strategy requires during `/to-tickets`, such as one about a refused merge. No session met that case.
- The old text was not run on these specs, so the sessions show what happens with the new text, not how much of it the text causes.
- Trackers other than local files, and the other two kinds of critical gap: a step that is irreversible or needs access or money, and a goal that cannot be met within the scope.
