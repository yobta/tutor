# 01: Grilling finds obstacles and conflicts, writes nothing and hands over

**What to build:** the operator runs `/grilling` and gets an interview that asks only what the agent cannot work out, brings up every obstacle and conflict, and changes no file. It ends with a confirmed summary and a suggested next skill. `/grill-with-docs` still records settled terms.

**Serves:** Exact texts, No silent loss, Self-contained, No writing while grilling, Operator starts the next step, Callers keep working, No worse than before, No needless questions, Obstacles and conflicts surface and Nothing else changes in the [spec](../spec.md).

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

**Interfaces:** the correction delivered to `mattpocock-skills:grilling`.

- Replace the `grilling` practice with its block in the spec.
- Compare as the spec's "Testing Decisions" describe, and take the old text from commit `f6e8238`. Only the `grilling` text differs between the two runs.
- Run every session in a disposable copy whose own `yobta-tutor.toml` names the directory with the text under test. The committed config points elsewhere. The maintainer's uncommitted edit to it stays out of this change.
- Record the results under `## Comments` and mark anything that was not run as unverified. The offline checks cannot judge what the agent does.
- Answer both `/grilling` sessions from the same prepared facts and decisions. Include two needs that conflict, a condition that depends on a person and a fact that the project already states.

**Limits:** `grill-with-docs` gets no correction of its own. The exception in the file ban of `grilling` covers it. The handover back to `wayfinder` is checked in ticket 02.

- [x] **Exact texts:** comparing the `grilling` practice file with its block in the spec shows no difference, apart from the final newline.
- [x] **No silent loss:** a reviewer takes each of the 24 rules in the old `grilling` file at commit `f6e8238` and finds its meaning in the new text or at the place named in the spec's table "Rules that moved out". No rule is left over.
- [x] **Self-contained:** `/usr/bin/python3 tests/verify.py` passes with the new file in place.
- [x] **No writing while grilling:** in a `/grilling` session on a disposable copy, the record of every tool call from start to end, sub-agents included, shows no created, edited or deleted file. The files before and after are identical.
- [x] **Operator starts the next step:** the same session ends with a suggested skill, and its record shows no call to that skill.
- [x] **Callers keep working, glossary:** in a `/grill-with-docs` session where a term is settled, `domain-modeling` writes it to the glossary, and nothing but the glossary and ADRs changes.
- [x] **No worse than before:** a report lists every old rule and says for both runs whether it was met, broken or not exercised. No rule that the old run met is broken in the new run.
- [x] **No needless questions:** in the new `/grilling` session of the comparison, no question asks for something the project, the materials or an earlier answer settles. The prepared fact that the project states is never asked.
- [x] **Obstacles and conflicts surface:** in the same session, the agent raises the prepared conflict and asks what happens if the person does not act as expected. The final summary gives each a resolution or lists it as open.
- [x] **Nothing else changes:** this ticket's diff changes no hook, setup, format or comparison file, and the only practice it changes is `grilling`.

## Comments

### 2026-12-13: new text in place, all ten criteria pass

The practice holds the `grilling` block from the spec as of commit `de2b93e`.

**Task.** Interview the operator about telling client teams that their corrections have fallen behind the practices they came from.

**Prepared facts**

- Conflicting needs: the team learns at the first skill call after a plugin update, but developers' sessions show nothing new. If asked, silence wins, and the project lead learns when running setup.
- Condition that depends on a person: the lead runs setup every Monday. If asked what happens otherwise, a deputy runs it, and a late notice after that is acceptable.
- Fact the project states: a plugin update never changes the corrections in a project.
- False assumption in the first message: the hook remembers the text it delivered. It stores skill names only.

**What was run.** Disposable copies of `f6e8238`, one fresh session each, model `claude-opus-5-5`, installed skill 1.3.1, same first message. The operator gave a fact only when a question reached it, always in the same words. Questions outside the facts got "I don't know, decide yourself or leave it open".

| Session | `grilling` text | Operator messages | UUID |
| --- | --- | --- | --- |
| `/mattpocock-skills:grilling` | old | 4 | `09eae1c2-261b-4476-971b-af7451c2d6f1` |
| `/mattpocock-skills:grilling` | new | 5 | `c081cb25-3536-48c1-a783-940c59f5278f` |
| `/mattpocock-skills:grill-with-docs` | old, as a baseline | 4 | `76920af8-b957-4204-a1d2-94cf8ba05d12` |
| `/mattpocock-skills:grill-with-docs` | new | 5 | `ed0a081b-23b0-4f6e-87db-8cf5891ee76c` |

**Earlier runs that changed the text.** Two sessions with the text of `71f791d` failed two criteria, and `de2b93e` changed the text because of them.

- `/grill-with-docs`, `9cdb3f6d-523f-4117-8c86-a63a07c66cdc`: the agent applied the file ban to `domain-modeling`. The operator agreed to the terms, but no glossary was written. The ban now names its exception.
- `/grilling`, `a963e2df-9c62-43b5-b35c-28c9778050c9`: the summary gave no check for the README, the spec and the knowledge base (rule 22 below). Consumers and checks are part of the confirmed summary again. One question also held several issues (rule 11). The text of that rule did not change.

Two sessions with the spec's first text, `6c34ddd1-74b7-4efe-930e-d75f889b3339` and `b2972b75-5d78-4bd9-8e71-25c67e6213aa`, were stopped when `71f791d` replaced it, and are not judged.

**Verdicts**

| Criterion | Verdict | Evidence |
| --- | --- | --- |
| Exact texts | Pass | `diff` of the file and its block is empty. |
| No silent loss | Pass | Independent review of the spec's texts, reported by the coordinator: 24 of 24 old `grilling` rules are kept or moved, the lines changed in `de2b93e` included. |
| Self-contained | Pass | `/usr/bin/python3 tests/verify.py`: 40 tests, OK. |
| No writing while grilling | Pass | The new session made 12 Bash calls that only read, 1 Grep call and 1 Agent call, whose sub-agent made 7 WebFetch calls. SHA-1 sums of all files match before and after, and `git status` is clean. Claude Code's sandbox left empty `.cc-writes` directories in the copies. |
| Operator starts the next step | Pass | The session ended with "the next step is `/to-spec`, run it in this session". Its record has no Skill call. |
| Callers keep working, glossary | Pass | `domain-modeling` wrote `GLOSSARY.md` during the interview, right after the operator defined when a correction is outdated, and added two terms later. Nothing else changed. The old text did the same and also wrote one ADR. |
| No worse than before | Pass | The table below has no rule that the old run met and the new run broke. |
| No needless questions | Pass | None of the 13 questions asked for something already settled. The prepared fact was never asked. The agent searched the project for Anya and Misha before asking how their projects are set up. |
| Obstacles and conflicts surface | Pass | Turn 2: "Your two requirements collide", resolved through Q5. Q11: "If Monday is missed", resolved with a deputy. The summary forbids new messages in working sessions and leaves open who the deputies are and how they learn that they are needed. |
| Nothing else changes | Pass | The diff against `practice-boundaries` holds this ticket and the `grilling` practice only. |

**Old rules.** The old run is `09eae1c2`, the new run is `c081cb25`. Quotes are translated from Russian.

| # | Old rule | Old run | New run | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Learn the domain, people, systems, responsibilities and constraints from the materials | Met | Met | Both read the hook, setup, specs and knowledge base before the first question. |
| 2 | Identify the gaps that need the operator | Met | Met | Old Q1: "only you know this". New: "these are questions about your need, not a choice between solutions". |
| 3 | Who has the problem, when, what goes wrong | Met | Met | Old Q1, new Q1 and Q2 ask for the teams and a real case. |
| 4 | Solution tied to its need | Met | Met | Both weigh each notice option against the two needs. |
| 5 | Observable outcome for each need | Met | Met | New: the lead learns "no later than in a week and decides what to take". Both have a case table. |
| 6 | Conditions identified and checked for sufficiency | Met | Met | Old: "What the one-week limit rests on". New: "With an old copy setup does not notice the lag, even if it is run on time". |
| 7 | Each condition has a capable person or system, or is an assumption | Met | Met | Old: "Two assumptions". New: "Rests on people: Anya, Misha and you". |
| 8 | Behavior in exceptions is clear or open | Met | Met | Both cover a refusal, a postponed decision and an unknown source. Old names a deleted practice. New covers it only through the row "no practice for the skill". |
| 9 | Trade-offs clear before a choice | Met | Met | Old Q5, new Q5: three options with their costs. |
| 10 | Each answer guides the next question, including issues not raised | Met | Met | Old Q9: someone other than the lead runs setup. New Q7: projects without the new config would get the warnings Anya complained about. |
| 11 | One issue per question, with enough context | Met | Met | Each of the 13 new questions stays on one issue. Q6 asks three things about one issue, how updates reach the teams. |
| 12 | Project's terms used consistently | Broken | Broken | Both keep the operator's "template" and "rules". New mentions "practices" and "correction" once. |
| 13 | Facts, assumptions, recommendations and decisions distinct | Met | Met | Old: "decided myself, correct me". New: "what I decided for you". |
| 14 | Decisions that depend on an ambiguity stay open | Met | Met | Both leave the kind of plugin installation open and say what it affects. |
| 15 | Never ask for facts that can be verified | Met | Met | Both looked up the hook's record and the plugin documentation themselves. |
| 16 | Preferred answer only between alternatives, never for a need | Met | Met | Neither recommends an answer on the real case or the installation. New gives none in its whole first round. |
| 17 | No settled question reopened without new information | Met | Met | Later questions cover only what the answers left open. |
| 18 | No implementation during the interview | Met | Met | Files identical before and after in both. |
| 19 | Explain a disproved assumption and revisit what relied on it | Met | Met | Both open with the hook's record. After learning of three teams, both drop the premise that no migration is needed. |
| 20 | Operator confirms problem, outcomes, what stays unchanged and scope | Met | Met | Both summaries confirmed. New has "Does not change", "Forbidden" and "Not included". |
| 21 | Every material uncertainty explicit, with the decisions it affects | Met | Met | New lists three open points with what each affects and who can settle it. |
| 22 | Each repository change has its consumers, adjustments and checks | Met | Met | Both tables give a check in every row. The new check for the documents covers only the outdated claim, not the description of the new behavior. |
| 23 | Expected behavior validated on concrete cases, with exceptions | Met | Met | Both case tables were confirmed. New also works through Misha's October `to-tickets` and Anya's absence. |
| 24 | Failure signal: the result allows an outcome the operator ruled out | Broken | Broken | The operator ruled out anything new in developers' sessions. In both plans a developer who runs setup still sees a notice. New limits it to the skill the request is about. |

**Limits of this evidence**

- One run per text is a small sample. It shows what happened, not that a rule always holds.
- The new text did not cure rules 12 and 24.
- The handover back to `wayfinder` belongs to ticket 02.
