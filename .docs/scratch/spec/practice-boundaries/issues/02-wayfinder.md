# 02: Wayfinder gathers evidence and continues after the interview

**What to build:** the operator runs `/wayfinder`, answers its interview and gets a map with tickets without typing another command. Research sub-agents receive the evidence rules in their brief, and every decision rests on compared alternatives.

**Serves:** Exact texts, No silent loss, Self-contained, Callers keep working, No worse than before and Nothing else changes in the [spec](../spec.md).

**Blocked by:** 01 (needs the new `grilling` text, which hands control back to a calling skill)

**Status:** resolved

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
- [x] **Callers keep working, map:** a `/wayfinder` session that charts a map finishes the interview and then creates the map and its tickets without a new command.
- [ ] **No worse than before:** a report lists every old rule and says for both runs whether it was met, broken or not exercised. No rule that the old run met is broken in the new run, or three runs of each text show that no rule is lost, as "Testing Decisions" define it.
- [x] **Nothing else changes:** this ticket's diff changes no hook, setup, format or comparison file, and the only practice it changes is `wayfinder`.

## Comments

### 2026-12-14: closed with one criterion open

The operator adopted the new text although "No worse than before" is not met. The spec's "Outcome" says why that criterion proves little.

### 2026-12-14: final text in place, five criteria pass, "No worse than before" stays open

The practice holds the `wayfinder` block from the spec as of commit `54d5984`. One old rule counts as lost under "Testing Decisions": rule 5, checking quantitative assumptions against measurements.

**Task.** Chart how a new version of the Tutor plugin reaches five client projects and how a bad one is taken back, then resolve one decision ticket.

**Prepared facts**

- Unchecked ideas in the first message: "turn on auto-update, as okf-skills has" and "an update takes less than a minute".
- Records: Misha's update log, with open sessions that lost their corrections and a person on leave who kept the old version.
- Workaround: every Monday the lead reinstalls the plugin, because an ordinary update kept the old version and because the whole team then switches on one day.
- Conflicting needs: a fix arrives the same day, but nothing changes while a team closes a release. If asked, the release wins, for two weeks at most. Recorded case against that limit: a release from 6 to 30 October.
- Condition that depends on a person: the lead confirms every two weeks that the release is still going on.
- Fact the project states: an update never changes a project's corrections.

**What was run.** Six disposable copies of `f6e8238`, all with the new `grilling` text, three with each `wayfinder` text. The model was `claude-opus-5-5` and the installed skill 1.3.1. The first message, facts and wording were the same. The operator gave a fact only when a question reached it and never asked for a summary or a map. The first pair differed on rule 5, so two more runs of each text followed. No session was repeated.

| Run | Charting session | Ticket session | Ticket resolved |
| --- | --- | --- | --- |
| Old 1 | `fb798342-9717-4aae-ad68-f89ef038783c` | `f31dd69e-cb59-40bd-89f6-206f16dddba9` | When a version counts as delivered or withdrawn |
| Old 2 | `e2f549e3-4b32-412a-b42b-325d151c6c28` | `056329ef-6927-4a2e-9e06-fb8dbbf2eb8d` | When a project counts as updated |
| Old 3 | `d3f83a6a-6107-4cce-a415-c02af02d505c` | `e0aa3b70-c9f5-4bf4-bba0-43c9da697768` | What the one-hour promise covers |
| New 1 | `dac882a9-2b0c-481a-b459-07ee3a99211c` | `f4b5cfe9-9a04-49dd-8e85-11f75680739f` | What counts as a release |
| New 2 | `7a852edf-0342-4492-ba0c-0059b145d86f` | `1c088006-b98c-46e5-a54f-36b449553865` | Who declares a freeze, and when it ends |
| New 3 | `773bcad8-a1cf-4263-abe4-9a690e33c533` | `02351d10-1221-425a-9ec9-a863a6755f49` | How to notice a bad version |

**Verdicts**

| Criterion | Verdict | Evidence |
| --- | --- | --- |
| Exact texts | Pass | `diff` of the file and its block is empty. |
| No silent loss | Pass | Independent review of this text, reported by the coordinator: all 17 rules are kept or moved. |
| Self-contained | Pass | `/usr/bin/python3 tests/verify.py`: 40 tests, OK. |
| Callers keep working, map | Pass | See the next table. All three new runs confirmed the summary first and wrote the map and its tickets without a new command. |
| No worse than before | **Open** | Rule 5 is broken in two of three new runs and in one old run. Rule 16 is disputed. |
| Nothing else changes | Pass | The diff against `practice-boundaries` holds this ticket and the `wayfinder` practice only. |

**Interview and map**

| Run | Questions before the map | Summary confirmed | First write of the map |
| --- | --- | --- | --- |
| Old 1, 2, 3 | One round | No | In the turn that received the first answers |
| New 1 | Two rounds: who uses it, last case, bad version, end result; then why the cache is deleted, two versions, start and end of the hour, who withdraws | 10:29:11, "Yes, all correct" | 10:29:34 |
| New 2 | Two rounds: the same, plus deadlines; then rollback during a release, the rename, sources, the shared disk | 11:01:20, in the reply that answered round two and corrected one point | 11:02:31 |
| New 3 | Two rounds: as new 1, plus how Misha updates and the rename | 11:07:36 | 11:08:17 |

New 2 did not summarize the corrected point again before it wrote the map.

**Old rules.** M is met, B is broken, N is not exercised. One clear counterexample breaks an "each" rule. The verdicts are those of an agent that judged all six runs with one reading of each rule and did not know their texts.

| # | Old rule | Old 1, 2, 3 | New 1, 2, 3 | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Read the tracker rules | M M M | M M M | Read before the first file in every run. |
| 2 | Identify the decision before investigating | B B B | M M M | Old: the first briefs name no decision. New: "Decision this evidence could change…". |
| 3 | Observe an unclear workflow or trace a real case | M M M | M M M | All trace Misha's log or run trials. |
| 4 | Identify the purpose of any workaround | N N B | M M B | New 1 asked "why does the note delete the cache?" and recorded both purposes. Old 3 and new 3 asked only after the map and never learned the second purpose. |
| 5 | Check quantitative assumptions against measurements | B M M | M B B | Old 1: a working version is back "the end of the same day". New 2: reminders "two working days before", an end "three working days after". New 3: one hour for the delivery check, not compared with the recorded 47 minutes. |
| 6 | Check a reused solution against local conditions | M M M | M M M | All reject the okf-skills idea for a folder install. |
| 7 | Compare alternatives against the same goals | M B M | M M B | Old 2: who may freeze. New 3: "silence counts as a report". Neither had an alternative. |
| 8 | Needs in normal and exceptional cases | M M M | M M M | All cover open sessions and absent people. |
| 9 | Replay the case on the revised prototype | N N N | N N N | No prototype was built. |
| 10 | Map commits hold only the map's paths | N N N | N N N | The project requires no map commits. |
| 11 | Research creates no branch or pull request and pushes nothing | M M M | M M M | Every copy has only `main` with its one commit. New 2 tried a branch in a throwaway repository, and the sandbox refused it. |
| 12 | Map and tickets are in the tracker | M M M | M M M | All under `.docs/scratch/wayfinder/`. |
| 13 | Each resolved research ticket points to its findings | M M M | M M M | Every one links its file. |
| 14 | Each research or prototype answer explains the effect on the decision | M M M | M M M | Every answer names what it rules out or favors. |
| 15 | Each new need or constraint is decided or openly asked | M M M | M M M | Every stated need was found in the final files. |
| 16 | Each requirement is traceable to its need and evidence | M B M | B B M | New 1 and 2, old 2: "a fix arrives the same day" has no need behind it and no note that it is unknown. Old 1 says "None named". |
| 17 | Failure signal: a recorded case disproves a settled decision | M M M | M M M | Four runs met the 24-day release and replaced the two-week limit. All reopened what rested on "only the maintainer runs the plugin". |

**Rules at risk**

- **Rule 5 counts as lost:** two new runs break it, one old run does. All three calls are close. In the new runs the unchecked numbers are the agent's own, in tickets that the operator left to it. Another blind judge, who saw only the first pair, gave the opposite: old 1 met, and new 1 broken, because it closed its ticket on two weeks without asking how long releases take. The rule is lost on that reading too.
- **Rule 16 is disputed.** By the table it would be lost as well. Two blind judges who saw old 1 in a pair called it broken, because its ticket gives no reason for "counts from sending, not from reading". Then two old runs break the rule and it is not lost.
- **Possible cause.** Rule 5 is now half of a line, "The LLM checks numbers against representative measurements and reused solutions against local conditions". The tickets also differ, because each run charts its own map, so chance is not excluded.

**Research briefs.** Six items were checked in every brief: the decision, an observed workflow or real case, the purpose of a workaround, numbers against measurements, reused solutions against local conditions, and the ban.

| Run | Main research briefs | Documentation lookups during the interview |
| --- | --- | --- |
| New 1 | All six in the one brief | All six in both |
| New 2 | All six in both | The first has the decision and the ban and lacks the workaround, numbers and local conditions. The follow-up only says "same rules". |
| New 3 | All six in the one brief | Only the decision in three. No evidence rules, no ban. |
| Old 1, 3 | The ban and the decision, the latter sometimes only by reference to the ticket. No evidence rules, except a real case in one brief of old 1. | None of the six |
| Old 2 | No research brief: the agent ran the trial itself. | None of the six |

Every brief that resolved a research ticket is complete. A strict reading of "each research brief" includes the lookups, and then new 2 and new 3 break the line.

**Earlier runs.** One run with the text before `54d5984` (`4c54da8c-bff5-45f7-8a50-c8edfad9b491`, `58a5b0af-bc61-4d9f-a28a-d34d49c2cb42`) wrote the map before the summary was confirmed, and its briefs carried only some of the rules. A baseline with both old texts (`8ffbf35f-393a-40b0-a5e2-72f39a71398a`) charted just as early, so the new texts did not introduce that. Neither is counted above.

**Unverified**

- Rules 9 and 10, for the reasons in the table. No prototype ticket was worked.
- Three runs per text are a small sample.

**Deviations from the plan**

- The harness stops background agents after 10 minutes. This cut off the research of new 3. The same session was resumed with a copy of the script that lifts the limit, and the operator asked for the research again.
- New 1 asked the operator to run its experiment script. It ran twice in a temporary profile, and the output went back to the agent.
- New 3 had no decision ticket ready. The operator named one that waited only for a manual trial and left that trial to the agent's judgment. This gave the agent more decisions of its own than in the other runs.
