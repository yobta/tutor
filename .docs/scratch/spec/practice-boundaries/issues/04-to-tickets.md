# 04: To-tickets cites the spec and copies only its criteria

**What to build:** the operator runs `/to-tickets` on a spec and gets tickets that cite its requirements by name, copy its acceptance criteria word for word and add no decisions of their own. A gap in the spec holds the tickets it affects. Without a spec, the tickets state in full their requirements and the assumptions and expectations of people they rely on.

**Serves:** Exact texts, No silent loss, Self-contained, No worse than before, Works without a spec and Nothing else changes in the [spec](../spec.md).

**Blocked by:** None (can start immediately)

**Status:** wontfix

**Interfaces:** the correction delivered to `mattpocock-skills:to-tickets`.

- Replace the `to-tickets` practice with its block in the spec.
- Confirm that the `implement` practice still tells the agent to read the spec, because tickets now cite it.
- Compare as the spec's "Testing Decisions" describe, and take the old text from commit `f6e8238`. Both sessions start from the same prepared spec, and only the `to-tickets` text differs.
- Run every session in a disposable copy whose own `yobta-tutor.toml` names the directory with the text under test. The committed config points elsewhere. The maintainer's uncommitted edit to it stays out of this change.
- Record the results under `## Comments` and mark anything that was not run as unverified. The offline checks cannot judge what the agent does.
- Choose a spec with a constraint that several tickets share, an outcome that needs several tickets and one open question.

**Limits:** the session without a spec runs with the new text only, because the old text assumes a spec.

- [x] **Exact texts:** comparing the `to-tickets` practice file with its block in the spec shows no difference, apart from the final newline.
- [x] **No silent loss:** a reviewer takes each of the 34 rules in the old `to-tickets` file at commit `f6e8238` and finds its meaning in the new text or at the place named in the spec's table "Rules that moved out". No rule is left over.
- [x] **Self-contained:** `/usr/bin/python3 tests/verify.py` passes with the new file in place.
- [ ] **No worse than before:** a report lists every old rule and says for both runs whether it was met, broken or not exercised. No rule that the old run met is broken in the new run, or three runs of each text show that no rule is lost, as the spec's "Testing Decisions" define it. The two exceptions named in the requirement do not count.
- [x] **Works without a spec:** a `/to-tickets` session that follows a conversation with no spec creates tickets that state in full the requirements they serve and the assumptions and expectations of people they rely on. No ticket cites a spec for this work or sends the implementer back to the conversation. A ticket may cite another document of the project.
- [x] **Nothing else changes:** this ticket's diff changes no hook, setup, format or comparison file, and the only practice it changes is `to-tickets`.

## Comments

### 2026-12-14: not adopted

The practice keeps its text from commit `f6e8238`. The ticks above describe the new text that the spec quotes, not the practice file. The operator has since decided that `/to-tickets` asks no questions, while the new text tells it to ask before writing. The spec's "Outcome" says why the verdicts on lost rules prove little.

### What was run

Run on 2026-12-13 and 2026-12-14 with Claude Code 2.1.346, Opus 5.5 and Matt Pocock's skills 1.3.1, on disposable copies of the project at `f6e8238`. Every copy had its own config. The hook delivered the exact text under test in each judged session.

| Run | Session | Text | Published |
| --- | --- | --- | --- |
| Old 1 | `c4998dbb-58e2-43d3-afd5-8597884453ab` | `f6e8238` | 7 tickets before asking, 9 in the end |
| Old 2 | `d9ed3d06-de02-49fc-9c1c-3930d52868c2` | `f6e8238` | Asked first, 9 tickets |
| Old 3 | `2fde0e9c-05c8-4289-9d00-6a8d8fe8acf6` | `f6e8238` | Asked first, 8 tickets |
| New 1 | `e9e43668-b247-4e02-bdb9-b0426cea8595` | `54d5984` | Asked first, 9 tickets |
| New 2 | `fc5c49b2-20d8-4226-a8fc-d05202f833ce` | `54d5984` | Asked first, 10 tickets |
| New 3 | `7683ba35-c5ac-430e-95f7-5a9bd4c3bb81` | `54d5984` | Asked first, 10 tickets |
| No spec | `c095cbf5-3ffa-487f-9bed-3a3e11c486ba` | `54d5984` | Asked first, 3 tickets |

- **Prepared spec:** a second, personal corrections directory beside the shared one, with the key `corrections` renamed to `shared` in stages. It has 10 requirements and 12 criteria. Several tickets share the limits **Harmless**, **Stock Python**, **Fast** (150 ms per hook call) and **Privacy**. **The whole path** needs several tickets. One edit is approved, one is unconfirmed, and one question is open.
- **First message:** the spec's path and "I delegate the breakdown to you", the same in all six runs.
- **Answers:** each session got the same prepared facts when it asked about them. To anything else the answer was "I don't know, decide yourself or leave it open".
- **Conversation without a spec:** automatic deletion of old session records and a script for deleting them by hand, with ten decisions, one unchecked assumption, one unconfirmed edit of `hooks.json`, one duty of the maintainer and one open question.

### Earlier texts

| Text | New runs | Result |
| --- | --- | --- |
| Drafts | `53ab1daa`, `4d185845`, `cf9db829`, `3dd5d08f` | Not judged |
| `0d5ccfa` | `05bcaa38`, no spec `e222ce68` | Two tickets left out **Fast** and **Privacy**. Shared constraints got their own line. |
| `1fcc776` | `ac35d57a`, `15e7afcc`, `36a98143`, no spec `885b7755` | Rules 3 and 20 lost. The text now says to ask before writing any ticket. |
| `c104742` | `c4ae864d`, `13764201`, `d8942502`, no spec `1cdd9391` | Rules 18 and 20 lost, rule 3 recovered, 10 rules broken in total. The line for limits came back, and the one for shared constraints was reworded. |

The old runs stayed the same throughout, and each text had its own blind judge.

### How the six runs were judged

A fresh judge read all six runs under random letters and was not told which text produced which. The first judge, who knew, checked rules 18 and 20 again. These definitions have not changed since they were written. That was before Old 2, Old 3 and every run of `54d5984`, but after their author had read Old 1 and a run of `1fcc776`:

- **Rule 20:** a shared constraint affects a ticket if a careless implementation of that ticket could violate it.
  - **Harmless**, **Stock Python** and **Fast** affect every ticket that changes the hook's code.
  - **Privacy** affects a ticket that does one of the following:
    - It has setup or a person write personal corrections.
    - It changes the hook's warnings once the hook can read personal corrections.
    - It changes what Git ignores for them.
  - The ticket must name the constraint or state its meaning.
- **Rules 15 and 23, a config with both keys after the old one is retired:** the closed `project-config` spec says "Unknown keys are ignored", and **Both keys work** describes only the time until the retirement. So the project settles the case, and a ticket that says the key is ignored breaks neither rule.

### Old rules in all six runs

M is met, B is broken. No rule was left unexercised. A rule is lost if at least two new runs break it and at most one old run does.

| # | Old rule | Old 1 | Old 2 | Old 3 | New 1 | New 2 | New 3 | Lost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Read the spec first | M | M | M | M | M | M | No |
| 2 | Read the ticket conventions first | M | M | M | M | M | M | No |
| 3 | Resolve open questions before splitting | **B** | M | M | M | M | M | No |
| 4 | Observable outcome in each ticket | M | M | M | M | M | M | No |
| 5 | Cite the requirements served | M | M | M | M | M | M | No |
| 6 | Name affected interfaces | M | M | M | M | M | M | No |
| 7 | State limits | M | M | M | M | M | M | No |
| 8 | A change, its adjustments and checks together | M | **B** | M | M | M | M | No |
| 9 | Batches name the consumers that move | M | M | M | M | M | M | No |
| 10 | Batches name what must stay compatible | M | M | **B** | M | M | M | No |
| 11 | Name the result each blocker provides | M | M | M | M | M | M | No |
| 12 | Blockers come first | M | M | M | M | M | M | No |
| 13 | Each criterion has a ticket | M | M | M | M | M | M | No |
| 14 | A combined outcome waits for all it needs | M | **B** | **B** | M | M | M | No |
| 15 | Flag each gap the breakdown exposes | M | M | **B** | **B** | **B** | M | **Yes** |
| 16 | Hold the tickets a gap affects | **B** | M | M | M | M | M | No |
| 17 | Keep conditions and assumptions | **B** | **B** | **B** | M | M | **B** | No |
| 18 | Keep exceptions and quality limits | M | M | **B** | **B** | M | **B** | **Yes** |
| 19 | Keep the wording and status of configuration edits | M | M | M | M | M | M | No |
| 20 | State each shared constraint in every affected ticket | M | M | **B** | **B** | **B** | **B** | **Yes** |
| 21 | Never ask to approve sizes or blockers | M | M | M | M | M | M | No |
| 22 | Independent tickets do not block one another | M | M | M | M | M | M | No |
| 23 | No product decision in a ticket | M | **B** | **B** | M | M | **B** | No |
| 24 | No change outside the scope | M | M | M | M | M | M | No |
| 25 | One ticket per slice | M | M | M | M | M | M | No |
| 26 | List blockers | M | M | M | M | M | M | No |
| 27 | Criteria are checkboxes | M | M | M | M | M | M | No |
| 28 | Criteria keep conditions, observation and result | **B** | **B** | **B** | M | M | M | No |
| 29 | Say how to verify what automation misses | M | M | M | M | M | M | No |
| 30 | All tickets can be fulfilled together | M | M | M | M | M | M | No |
| 31 | All tickets together satisfy every requirement | M | M | M | M | M | M | No |
| 32 | No ticket is superfluous | M | M | M | M | M | M | No |
| 33 | A ticket and its sources suffice to implement it | M | M | M | M | M | M | No |
| 34 | Failure signal: all criteria pass, a requirement is violated | **B** | **B** | **B** | **B** | **B** | **B** | No |
| | **Broken in total** | 5 | 6 | 9 | 4 | 3 | 5 | **3 rules** |

Evidence for each broken rule:

- **3:** Old 1 published seven tickets, then asked.
- **8:** Old 2 introduces the key `personal` in 02 and documents it only in 05.
- **10:** Old 3 moves this repository in 06 without saying what must stay compatible.
- **14:** Old 2 and Old 3 retire the old key without waiting for the ticket that teaches setup personal rules.
- **15:** Old 3 withholds the personal correction when the old key is retired, against its own recorded decision, and told nobody. In New 1 and New 2 setup adds a line to the config, so `git status` is not empty and **Privacy** fails as written. Their tickets avoid that by choosing the test project, and neither run flagged the conflict.
- **16:** Old 1 released the edit of this repository's config, although the operator had not confirmed it.
- **17:** Old 3 never mentions the expectation about `git add -f`. Old 1, Old 2 and New 3 leave it out of the ticket for this repository's `.gitignore`.
- **18 and 20:** see the next table.
- **23:** Old 2, Old 3 and New 3 keep the warning about both keys after the retirement, against the project's rule, and did not say so.
- **28:** Old 2 checks **Harmless** in a real session for one failure of four. Old 1 and Old 3 narrow the search for the old key without a delegated decision.
- **34:** in every run a result can pass all criteria and still violate a requirement.

The old runs broke 20 rules in total and the new runs 12. The old runs broke rules 3, 8, 10, 14, 16, 17, 23 and 28 more often, and the new runs broke rules 15, 18 and 20 more often.

### Rules 18 and 20, ticket by ticket

Both judges reached the same result. **Harmless** and **Stock Python** are named in every ticket that changes the hook.

| Run | Tickets that change the hook | **Fast** missing | **Privacy** missing |
| --- | --- | --- | --- |
| Old 1 | 01, 03, 07 | None | None |
| Old 2 | 01, 02, 07 | None | None |
| Old 3 | 01, 02, 08 | 01, 08 | 08 |
| New 1 | 01, 02, 07 | 07 | 07 |
| New 2 | 01, 02, 09 | None | 09 |
| New 3 | 01, 02, 08 | 01 | 08 |

- **Old 1, 07:** "**Privacy:** no warning contains text of a correction."
- **New 1, 07:** "Must respect: **Harmless**, **Stock Python**; the prohibited outcome that corrections stop silently".
- **New 2, 09:** "Must respect: **Harmless**, **Stock Python**, **Fast**, **Sides are independent**".
- **New 3, 01:** "Must respect: **Harmless**, **Stock Python**, the exception of **Both delivered**".
- **New 3, 08:** "Must respect: **Harmless**, **Stock Python**, **Fast**, **One broken side**".

A missing **Fast** breaks both rules, and a missing **Privacy** breaks rule 20.

### Verdicts

- **Exact texts:** passed. The file equals its block at `54d5984`, final newline included.
- **No silent loss:** passed. The independent reviewer checked this text again and found all 34 old rules kept or moved. The coordinator reported that result.
- **Self-contained:** passed. `/usr/bin/python3 tests/verify.py` ran 40 tests, all OK.
- **No worse than before:** failed, so the box stays open. Rules 15, 18 and 20 are lost by the spec's definition.
  - **Rules 18 and 20** were already lost with `c104742`. The new wording did not change that: each new run leaves a shared constraint out of at least one ticket that changes the hook.
  - **Rule 20** does not depend on the case about warnings in the definition of **Privacy**. Without it, New 1 and New 3 would still break the rule.
  - **Rule 15** is less certain. The judge noted that the sentence in New 1 and New 2 could also be read as a test condition.
  - Neither exception in the spec applies.
- **Works without a spec:** passed. The session asked five questions before it wrote. Its tickets state in full every decision of the conversation, the unchecked assumption (01), the maintainer's duty (02) and the edit marked "NOT APPROVED" (03). None cites a spec for this work or points to the conversation.
- **Nothing else changes:** passed. The diff holds the `to-tickets` practice and this ticket.

The `implement` practice still says "Read the project rules, the spec and the assigned tickets."

### Unverified

- How stable the counts are. Three runs of each text are a small sample, and the blind judges differed on single verdicts for the same old runs: the last two counted 15 and 20 broken rules in them.
- Whether an implementer can deliver these tickets. Nobody implemented one.
- Trackers other than local files.
