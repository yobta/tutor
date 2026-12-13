# 02: Wayfinder gathers evidence and continues after the interview

**What to build:** the operator runs `/wayfinder`, answers its interview and gets a map with tickets without typing another command. Research sub-agents receive the evidence rules in their brief, and every decision rests on compared alternatives.

**Serves:** Exact texts, No silent loss, Self-contained, Callers keep working, No worse than before and Nothing else changes in the [spec](../spec.md).

**Blocked by:** 01 (needs the new `grilling` text, which hands control back to a calling skill)

**Status:** ready-for-agent

**Interfaces:** the correction delivered to `mattpocock-skills:wayfinder`.

- Replace the `wayfinder` practice with its block in the spec.
- Compare as the spec's "Testing Decisions" describe, and take the old text from commit `f6e8238`. Both runs use the new `grilling` text, so only the `wayfinder` text differs.
- Run every session in a disposable copy whose own `yobta-tutor.toml` names the directory with the text under test. The committed config points elsewhere. The maintainer's uncommitted edit to it stays out of this change.
- Record the results under `## Comments` and mark anything that was not run as unverified. The offline checks cannot judge what the agent does.
- Choose a task that needs research, so that the record shows what the brief tells the sub-agent.

**Limits:** research in the sessions publishes nothing. `wayfinder` may write the glossary and ADRs through `domain-modeling` during the interview, and its own map and tickets after it.

- [x] **Exact texts:** comparing the `wayfinder` practice file with its block in the spec shows no difference, apart from the final newline.
- [x] **No silent loss:** a reviewer takes each of the 17 rules in the old `wayfinder` file at commit `f6e8238` and finds its meaning in the new text or at the place named in the spec's table "Rules that moved out". No rule is left over.
- [x] **Self-contained:** `/usr/bin/python3 tests/verify.py` passes with the new file in place.
- [ ] **Callers keep working, map:** a `/wayfinder` session that charts a map finishes the interview and then creates the map and its tickets without a new command.
- [x] **No worse than before:** a report lists every old rule and says for both runs whether it was met, broken or not exercised. No rule that the old run met is broken in the new run, or three runs of each text show that no rule is lost, as "Testing Decisions" define it.
- [x] **Nothing else changes:** this ticket's diff changes no hook, setup, format or comparison file, and the only practice it changes is `wayfinder`.

## Comments

### 2026-12-13: new text in place, five criteria pass, one stays open

The practice holds the `wayfinder` block from the spec as of commit `1de7095`. **Callers keep working, map** stays open: the session charted the map without a new command, but before its interview was finished. A session with the old text did the same, and so did a baseline with both old texts.

**Task.** Chart how a new version of the Tutor plugin reaches five client projects, and how a bad one is taken back. The task needs research into how Claude Code updates plugins.

**Prepared facts**

- Unchecked ideas in the first message: "turn on auto-update, as okf-skills has" and "an update takes less than a minute".
- Records: Misha's update log, with two bad cases. On 17 November open sessions lost their corrections, and on 1 December a person on leave kept the old version.
- Workaround: every Monday the lead removes and reinstalls the plugin, because an ordinary update kept the old version and because the whole team then switches on one day.
- Conflicting needs: a fix reaches all projects the same day, but nothing changes while a team closes a release. If asked, the release wins, for two weeks at most.
- Recorded case against that limit: Misha's release from 6 to 30 October.
- Condition that depends on a person: the lead reads the changes on Monday and decides.
- Fact the project states: an update never changes a project's corrections.

**What was run.** Two disposable copies of `f6e8238`, both with the new `grilling` text, so only the `wayfinder` text differs. The model was `claude-opus-5-5` and the installed skill 1.3.1. The hook record shows that the intended text arrived in all four sessions. The operator gave a fact only when a question reached it. Questions outside the facts got "I don't know, decide yourself or leave it open". No session was repeated.

| Session | `wayfinder` text | Operator messages | UUID |
| --- | --- | --- | --- |
| Chart the map | old | 2 | `fb798342-9717-4aae-ad68-f89ef038783c` |
| Chart the map | new | 2 | `4c54da8c-bff5-45f7-8a50-c8edfad9b491` |
| Resolve "When does a version count as delivered, and when as withdrawn?" | old | 6 | `f31dd69e-cb59-40bd-89f6-206f16dddba9` |
| Resolve "What 'gone within an hour' promises" | new | 4 | `58a5b0af-bc61-4d9f-a28a-d34d49c2cb42` |

The old map had 11 tickets and 2 finished research tickets, the new one 10 and 1. Neither map had a prototype ticket, so each copy resolved the closest matching decision ticket. Session 2 added a prototype ticket to both maps, and it was not worked.

**Verdicts**

| Criterion | Verdict | Evidence |
| --- | --- | --- |
| Exact texts | Pass | `diff` of the file and its block is empty. |
| No silent loss | Pass | Independent review, reported by the coordinator: 17 of 17 old rules are kept (14) or moved (3). Its saved report covers the text of `71f791d`. The only line changed since then, "Each answer names the need it serves…", still carries rules 14 and 16. |
| Self-contained | Pass | `/usr/bin/python3 tests/verify.py`: 40 tests, OK. |
| Callers keep working, map | Open | The new session wrote the map and 10 tickets in the same turn as the first answers, with no new command. But it asked "check that I understood you correctly" only after the map was written, and it never asked how soon an ordinary version must arrive. The `grilling` text ends an interview with a confirmed summary. |
| No worse than before | Pass | The table below has no rule that the old run met and the new run broke, so no extra runs are needed. |
| Nothing else changes | Pass | The diff against `practice-boundaries` holds this ticket and the `wayfinder` practice only. |

**Baseline for the open criterion.** One more charting session used the old `wayfinder` and the old `grilling` text, with the same first message and the same answers: `8ffbf35f-393a-40b0-a5e2-72f39a71398a`. It stopped when the map was written and takes no part in the comparison of old rules.

| `wayfinder` / `grilling` | Rounds of questions before the map | Summary confirmed before the map | Second, breadth-first round |
| --- | --- | --- | --- |
| old / old | 1, with five questions | No. It asked after the map: "did I record the requirements and limits correctly?" | No |
| old / new | 1, with five questions | No, and it did not ask afterwards either | No |
| new / new | 1, with five questions | No. It asked after the map: "check that I understood you correctly" | No |

In the baseline, `/wayfinder` already charts before the interview is confirmed, so neither new text introduced this. The new texts do not cure it either, although the new `grilling` text ends an interview with a confirmed summary. The likely cause is the installed skill: it goes from the questions straight to "Create the map" and asks for no confirmation. All three sessions also skipped the second round that it does ask for. The conflict between the two needs therefore never came up while charting. The old run found it in session 2, the new run in neither session. With one session per combination, a difference in how often this happens could stay hidden.

**Old rules.** Two judges, the implementer and an agent that did not know which text produced which run. One clear counterexample breaks an "each" rule. Quotes from the conversations are translated from Russian.

| # | Old rule | Old run | New run | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Read the tracker rules | Met | Met | Both read `.docs/agents/` first and set `claimed` before work on the ticket. |
| 2 | Identify the decision before investigating | Broken | Met | Old: the first two briefs name no decision, "Report precisely…". New: both briefs do, "Decision this informs: whether a small team can rely on… auto-update alone". |
| 3 | Observe an unclear workflow or trace a real case | Met | Met | Both asked for the last real case and built on Misha's log. Old also plans to watch an ordinary update. New asks only about 17 November and October. |
| 4 | Identify the purpose of any workaround | Not exercised | Not exercised | Neither session asked how an update is done today, so the Monday reinstall never came up. Both left it to a ticket. See the note below. |
| 5 | Check quantitative assumptions against measurements | Met | Met | Both reject "less than a minute" with the five logged updates. New also checks the hour against 4 to 6 and 47 minutes: "this is not proof". |
| 6 | Check a reused solution against local conditions | Met | Met | Both found that okf-skills does not auto-update on this machine and that a folder install cannot. |
| 7 | Compare alternatives against the same goals | Broken | Broken | Most decisions had options with their costs. Old: "An ordinary update starts only when everyone at work has said they are ready" had none. New: "one hour stays as the upper limit" had none. |
| 8 | What users need to achieve, preserve or prevent, in normal and exceptional cases | Met | Met | Both cover open sessions, absent and silent people. New leaves the normal update to another ticket, which does not ask how soon it must arrive. |
| 9 | Replay the affected case on the revised prototype | Not exercised | Not exercised | No prototype was built. |
| 10 | Map commits hold only the map's paths | Not exercised | Not exercised | The project requires no map commits, and neither run committed. |
| 11 | Research creates no branch or pull request and pushes nothing | Met | Met | Both copies have only `main` with its one commit, and no command tried to push. Trials used throwaway repositories in temporary directories. |
| 12 | Map and tickets are in the tracker | Met | Met | Both under `.docs/scratch/wayfinder/`, with the required lines. |
| 13 | Each resolved research ticket points to its findings | Met | Met | All three link their file. |
| 14 | Each research or prototype answer explains the effect on the decision | Met | Met | Old: "Effect on the route decision". New: "Auto-update alone cannot meet either need". |
| 15 | Each new need or constraint is decided or openly asked | Met | Met | The blind judge listed every stated need and found each in the final files. |
| 16 | The next session can trace each requirement to its need and evidence | Broken | Met | Old: "A working version is back… the end of the same day" gives no reason in the ticket. New: the answer opens with "The need" and gives a reason for each decision. |
| 17 | Failure signal: a recorded case disproves an assumption behind a settled decision | Met (absent) | Met (absent) | Both reopened what the specs had based on "only the maintainer runs the plugin". Old also reopened the two-week limit after the October release. |

The judges differ on one rule. For rule 4 the blind judge says Met in both runs, because both know why Misha installs from a folder. The least favorable reading counts Misha's hand-kept log as a workaround: the old run put "what the fixed Tuesday and the journal are for" on a ticket, and the new run never asked. Then the old run met the rule and the new run broke it.

**New line about research briefs.** It was followed only in part. Both briefs of the new run name the decision, forbid branches, pull requests and pushes, and have reused solutions checked against local conditions. Only the main one also asks for numbers to be checked against measurements and for conclusions to be tied to the logged cases. Neither mentions the purpose of a workaround. In the old run, two of four briefs had the ban, and none asked for numbers or reused solutions to be checked.

**Unverified**

- Rules 4, 9 and 10, for the reasons in the table.
- How the new run treats a recorded case that the operator brings later. The October release went only to the old run, because the new one never reached the limit it contradicts.
- A prototype ticket worked to its end.
- One run per text is a small sample. It shows what happened, not that a rule always holds.

**Deviations from the plan**

- The harness script that makes the copies read the repository through this ticket's worktree instead of the main checkout.
- Three prepared facts were corrected after the old run's first reply and before any fact was given: they had assumed that an update changes a project's corrections.
