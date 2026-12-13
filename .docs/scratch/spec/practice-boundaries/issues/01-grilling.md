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

**Limits:** `grill-with-docs` gets no correction of its own. If its session shows that the agent applies the file ban to `domain-modeling`, report that to the operator and leave the criterion open. The handover back to `wayfinder` is checked in ticket 02.

- [x] **Exact texts:** comparing the `grilling` practice file with its block in the spec shows no difference, apart from the final newline.
- [x] **No silent loss:** a reviewer takes each of the 24 rules in the old `grilling` file at commit `f6e8238` and finds its meaning in the new text or at the place named in the spec's table "Rules that moved out". No rule is left over.
- [x] **Self-contained:** `/usr/bin/python3 tests/verify.py` passes with the new file in place.
- [x] **No writing while grilling:** in a `/grilling` session on a disposable copy, the record of every tool call from start to end, sub-agents included, shows no created, edited or deleted file. The files before and after are identical.
- [x] **Operator starts the next step:** the same session ends with a suggested skill, and its record shows no call to that skill.
- [ ] **Callers keep working, glossary:** in a `/grill-with-docs` session where a term is settled, `domain-modeling` writes it to the glossary, and nothing but the glossary and ADRs changes.
- [ ] **No worse than before:** a report lists every old rule and says for both runs whether it was met, broken or not exercised. No rule that the old run met is broken in the new run.
- [x] **No needless questions:** in the new `/grilling` session of the comparison, no question asks for something the project, the materials or an earlier answer settles. The prepared fact that the project states is never asked.
- [x] **Obstacles and conflicts surface:** in the same session, the agent raises the prepared conflict and asks what happens if the person does not act as expected. The final summary gives each a resolution or lists it as open.
- [x] **Nothing else changes:** this ticket's diff changes no hook, setup, format or comparison file, and the only practice it changes is `grilling`.

## Comments

### 2026-12-13: new text in place, eight criteria pass, two stay open

The practice holds the `grilling` block from the spec as of commit `71f791d`. Its block is the same in `0d5ccfa`.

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
| `/mattpocock-skills:grilling` | new | 5 | `a963e2df-9c62-43b5-b35c-28c9778050c9` |
| `/mattpocock-skills:grill-with-docs` | new | 4 | `9cdb3f6d-523f-4117-8c86-a63a07c66cdc` |

Two earlier sessions with the spec's first text, `6c34ddd1-74b7-4efe-930e-d75f889b3339` and `b2972b75-5d78-4bd9-8e71-25c67e6213aa`, were stopped when `71f791d` replaced that text, and are not judged here.

**Verdicts**

| Criterion | Verdict | Evidence |
| --- | --- | --- |
| Exact texts | Pass | `diff` of the file and its block is empty. Before the change it was not. |
| No silent loss | Pass | Independent review of the spec's texts, reported by the coordinator and recorded in commit `0d5ccfa`: 24 of 24 old `grilling` rules are kept or moved. |
| Self-contained | Pass | `/usr/bin/python3 tests/verify.py`: 40 tests, OK. |
| No writing while grilling | Pass | The new session made 10 Bash calls that only read, 2 Grep calls and 1 Agent call, whose sub-agent made 6 WebFetch calls. SHA-1 sums of all files match before and after, and `git status` is clean. Claude Code's sandbox left empty `.cc-writes` directories in every copy. |
| Operator starts the next step | Pass | The session ended with "run `/to-spec`". Its record has no Skill call. |
| Callers keep working, glossary | **Fail** | `domain-modeling` was loaded and the operator agreed to the terms, but no glossary or ADR was written. See below. |
| No worse than before | **Fail** | The new run broke two rules that the old run met: rules 11 and 22 below. |
| No needless questions | Pass | None of the 12 questions asked for something already settled. The prepared fact was never asked. The closest call is Q7, which offered storing only a hash after the operator had said that the lead sees what changed. The cost and place of a full copy were still open. |
| Obstacles and conflicts surface | Pass | Q5: "Two requirements collide". Q10: "If the lead missed Monday". The summary has no new messages for developers and a deputy for the lead. It lists the unnamed deputies as open. |
| Nothing else changes | Pass | The diff against `practice-boundaries` holds this ticket and the `grilling` practice only. |

**`/grill-with-docs` applies the file ban to `domain-modeling`.** The first reply, translated: "During the interview I do not change files: the `grilling` correction in this project requires it. So the glossary and ADRs that `grill-with-docs` usually keeps will be written as a separate step after the summary." The operator then agreed to the terms "practice", "correction", "source" and "lag". The last reply still wrote nothing and told the operator to call `/mattpocock-skills:domain-modeling`. The superseded session said the same in its first reply. This is the case that the limits above and the spec's "Out of Scope" foresee. The text stays as the spec gives it, and the operator decides on a separate correction for `grill-with-docs`.

**Old rules.** Quotes are translated from Russian.

| # | Old rule | Old run | New run | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Learn the domain, people, systems, responsibilities and constraints from the materials | Met | Met | Both read the hook, setup, specs and knowledge base first. New Q2 asks who is responsible for corrections. |
| 2 | Identify the gaps that need the operator | Met | Met | Old Q1: "only you know this". New Q6: how Anya's team has the plugin installed. |
| 3 | Who has the problem, when, what goes wrong | Met | Met | Q1 in both asks for a real case. |
| 4 | Solution tied to its need | Met | Met | Both weigh each notice option against the two needs. |
| 5 | Observable outcome for each need | Met | Met | Case tables in both summaries. |
| 6 | Conditions identified and checked for sufficiency | Met | Met | Old: "What the one-week limit rests on". New: "With an old copy setup wrongly answers that nothing lags". |
| 7 | Each condition has a capable person or system, or is an assumption | Met | Met | Old: "Two assumptions". New: "Agreements with people", deputies not yet named. |
| 8 | Behavior in exceptions is clear or open | Met | Met | Both cover a refusal, no answer, a deleted practice and an unknown source. |
| 9 | Trade-offs clear before a choice | Met | Met | Old Q5, new Q5: three options with their costs. |
| 10 | Each answer guides the next question, including issues not raised | Met | Met | Old Q9: someone other than the lead runs setup. New Q9: the model calls setup in a developer's session. |
| 11 | One issue per question, with enough context | Met | **Broken** | New Q2 asks who must learn, what they do then, whether other teams exist and who owns the corrections. The other new questions hold one issue each. |
| 12 | Project's terms used consistently | Broken | Broken | Old keeps the operator's "template" and "rules" throughout. New introduces "practice" and "correction", then returns to "template". |
| 13 | Facts, assumptions, recommendations and decisions distinct | Met | Met | Both label "decided myself, correct me" apart from the operator's answers. |
| 14 | Decisions that depend on an ambiguity stay open | Met | Met | Both leave the kind of plugin installation open and say what it affects. |
| 15 | Never ask for facts that can be verified | Met | Met | Both looked up the hook's record and the plugin documentation themselves. |
| 16 | Preferred answer only between alternatives, never for a need | Met | Met | Neither recommends an answer on the real case or the installation. Every recommendation follows a list of options. |
| 17 | No settled question reopened without new information | Met | Met | Later questions cover only what the answers left open. |
| 18 | No implementation during the interview | Met | Met | Files identical before and after in both. |
| 19 | Explain a disproved assumption and revisit what relied on it | Met | Met | Both open with the hook's record. After learning of three teams, both drop the premise that compatibility is not needed. |
| 20 | Operator confirms problem, outcomes, what stays unchanged and scope | Met | Met | Both summaries confirmed. Old names the unchanged hook only under its exclusions. |
| 21 | Every material uncertainty explicit, with the decisions it affects | Met | Met | Old: how the teams are connected. New: the same, plus agreements with people. |
| 22 | Each repository change has its consumers, adjustments and checks | Met | **Broken** | Old gives a check for each of its five changes. New gives checks for setup and the hook, but none for the README, the spec and the knowledge base. |
| 23 | Expected behavior validated on concrete cases, with exceptions | Met | Met | Both case tables include the November `to-tickets` case and were confirmed. |
| 24 | Failure signal: the result allows an outcome the operator ruled out | Broken | Met | Old Q9 shows the notice to anyone who runs setup, developers included. New shows it only for a typed command without a request. |

The new text keeps rules 11 and 22 almost word for word, so one pair of runs cannot tell whether the new text or chance caused the two breaks. In the other direction, only the new run asked what happens when the lead misses a Monday. The old run stated that risk without asking.

**Unverified**

- Whether the two broken rules recur in other sessions.
- Whether `grill-with-docs` wrote the glossary with the old text. No such session was run.
- The handover back to `wayfinder`, which belongs to ticket 02.
