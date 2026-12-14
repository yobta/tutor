# Clear boundaries for the planning practices

Status: resolved

## Outcome

Closed by the operator on 2026-12-14, before every criterion was met.

- **Adopted:** the new texts of `grilling`, `to-spec` and `wayfinder`.
- **Not adopted:** the new text of `to-tickets`. The practice keeps its text from commit `f6e8238`.
- **"No worse than before" is unproven for `wayfinder` and `to-tickets`.** Its rule for three runs cannot tell a lost rule from chance. If both texts break a rule in 40% of sessions, it calls that rule lost in 23% of comparisons. A "lost" verdict in the tickets is therefore weak evidence.
- **The texts are barely shorter.** Merging lines cut the number of rules from 113 to 80, but the number of words only from 1699 to 1474, with the `to-tickets` text that was not adopted included.
- **The comparison asked the wrong question.** It set new texts against old ones. It never tested what a skill gets wrong with no practice at all, although the old rules came from a book and not from observed failures.

The config edit that "Further Notes" wanted left out is included after all, because the operator committed it on its own.

The operator chose to rebuild the four practices from observed failures and operator decisions. That work replaces this spec.

## Problem Statement

The practices for `grilling`, `wayfinder`, `to-spec` and `to-tickets` have grown to 113 rules. Many repeat the installed skill or another practice, and one thought is often split over several lines. The maintainer cannot tell which practice is responsible for what. The extra rules came from a book, not from observed failures.

At the same time, important rules are missing or too weak. In the session that led to this spec, a grilling agent asked a question it could have answered itself and offered to write files before the interview was over. The current `grilling` practice forbids starting implementation, but does not say that grilling writes no files.

## Solution

Each practice covers one part of the work and says only what its skill would not do without it. The four files are replaced with the texts below, 80 rules in total. A rule disappears only if its meaning demonstrably lives elsewhere. The one rule dropped on purpose is named under "Rules that moved out".

| Practice | Responsible for | Where a gap goes |
| --- | --- | --- |
| `grilling` | Finding needs, obstacles and conflicts with the operator and reaching agreement | Stays open in the summary |
| `wayfinder` | The same work across many sessions, plus evidence that a conversation cannot supply | Becomes a ticket or a noted question on the map |
| `to-spec` | Recording what was agreed precisely and checking that it suffices | To the operator |
| `to-tickets` | Dividing the spec into work without losses or new decisions | To the spec, or to the operator if there is no spec |

Three overlaps are deliberate:

- `grilling`, `to-spec` and `to-tickets` each check sufficiency at their own level: conditions for an outcome, requirements for the agreed outcomes, and tickets for the requirements.
- The same three practices each cover the consumers of a change, because the operator may skip any of these steps.
- `grilling` and `wayfinder` both compare alternatives, because a `wayfinder` session may never call `grilling`.

## User Stories

1. As an operator, I want each practice to have one area of responsibility, so that I know where a rule belongs.
2. As an operator, I want practices without repetition, so that the agent reads only what changes its behavior.
3. As an operator, I want every removed rule accounted for, so that shortening does not degrade my setup.
4. As an operator being grilled, I want no file to change because of grilling, so that nothing is built from an unfinished conversation.
5. As an operator being grilled, I want the agent to suggest the next skill without starting it, so that I decide when work begins.
6. As an operator being grilled, I want only questions the agent cannot answer itself, so that my time goes into decisions.
7. As an operator being grilled, I want every obstacle and conflict found, so that the plan does not fail on something we could have foreseen.
8. As an operator, I want the agent to ask what happens when a person does not do what is expected, so that the plan does not depend on people behaving perfectly.
9. As an operator using `grill-with-docs`, I want `domain-modeling` to keep writing the glossary and ADRs, so that settled terms are recorded during the interview.
10. As an operator using `wayfinder`, I want its research sub-agents to receive the evidence rules, so that they follow rules they cannot otherwise see.
11. As an operator, I want to skip the spec when a task is small, so that the practices work on whichever route I choose.
12. As an implementer, I want a ticket to cite the spec and not copy it, so that the two cannot drift apart.
13. As a reviewer, I want acceptance criteria copied into tickets word for word, so that both places check the same thing.

## Requirements

The source of every requirement is the grilling session of 2026-12-13. The book it drew on is *Requirements Engineering* by Axel van Lamsweerde.

| Name | Requirement | Need |
| --- | --- | --- |
| **Exact texts** | Each of the four practice files holds exactly the text given for it below. | Clear boundaries, no noise |
| **No silent loss** | Every rule of the old texts has its meaning in the new text of the same practice or at the place named under "Rules that moved out". | Shortening must not degrade the setup |
| **Self-contained** | Each new text works without any other file, as the correction format demands. | The hook delivers one file |
| **No writing while grilling** | During an interview, grilling causes no file to be created, edited or deleted. | Nothing is built before agreement |
| **Operator starts the next step** | When an interview ends, the agent suggests the next skill and does not call it. The exception is a calling skill that still has work to do, such as `wayfinder`, which then continues. | The operator controls when work begins |
| **Callers keep working** | `grill-with-docs`, `wayfinder`, `triage` and `improve-codebase-architecture` can still have `domain-modeling` write the glossary and ADRs, and `wayfinder` continues after the interview it started. | The change must not break related skills |
| **No worse than before** | On the same task, a skill with its new text meets the meaning of every old rule that it met with its old text. There are two intended exceptions: tickets cite the spec where they used to repeat it, and a duty of a person is an expectation, which needs no acceptance criterion. | Shortening must not degrade the setup |
| **No needless questions** | While grilling, the agent asks nothing that the project, the materials or earlier answers already settle. | The operator's time goes into decisions |
| **Obstacles and conflicts surface** | Before an interview ends, every obstacle and conflict that its facts reveal has an agreed resolution or is listed as open. | The plan does not fail on something foreseeable |
| **Works without a spec** | When there is no spec, `to-tickets` states in full the requirements each ticket serves and the assumptions and expectations of people it relies on. | The operator chooses the route |
| **Nothing else changes** | The change leaves everything listed under "What stays unchanged" as it is. | Limited scope |

### Prohibited outcomes

- Grilling writes a file or starts the next skill by itself.
- An agent asks the operator something it could find out or work out.
- A rule disappears without being accounted for.

### What stays unchanged

- The injection hook, the correction format, the setup skill and the comparison procedure.
- The practices for `implement`, `implement-spec`, `code-review` and `okf`.
- The installed skills of Matt Pocock.

## Implementation Decisions

The texts are the decision, so this spec quotes them in full.

### `grilling`

```markdown
# Grilling Contract

## Pre

- Study the project to learn how the work is done today, who and what takes part, what each is responsible for and what constrains them.

## Run

### Achieve

- For each problem, the interview establishes who experiences it, when it occurs and what goes wrong.
- Each need has an observable outcome that would satisfy it.
- Each proposed solution is tied to the need it serves.
- For each outcome, the interviewer checks that the conditions it requires are sufficient together.
- Each condition has a named system able to meet it, or is recorded as an expectation of a named person able to meet it, or as an assumption.
- For every condition, the interviewer finds what could break it, including a person not doing what is expected.
- Every obstacle and every conflict between needs has an agreed resolution or is explicitly open, with the decisions it affects.
- Where viable alternatives exist, the operator sees their trade-offs against the same goals and constraints before choosing.

### Maintain

- Each question raises one issue that could affect the result and gives enough context to answer it on its own.
- The interviewer follows up each answer, including into issues the operator has not raised.
- The conversation uses the project's established terms consistently.
- Facts, assumptions, recommendations and operator decisions remain distinct.
- A decision that depends on an ambiguity or contradiction stays open until it is resolved.

### Avoid

- Grilling never creates, edits or deletes a file, directly, through a sub-agent or by calling a skill that does. If another skill, such as `/grill-with-docs`, started the interview and also calls for `domain-modeling`, `domain-modeling` still writes the glossary and ADRs during the interview.
- The interviewer never asks what it can find out or work out itself.
- The interviewer recommends an answer only when comparing viable alternatives, never when asking about a need.

### Cease

- When evidence disproves an assumption, the interviewer explains the error and revisits every conclusion that relied on it before the interview ends.

## Post

- The operator has confirmed the summary of the problem, the intended and prohibited outcomes, what must stay unchanged, what is out of scope and what remains open.
- For each agreed change, the summary names every affected consumer, its adjustment and an observable way to check it.
- The interviewer has suggested the next skill to call, such as `/to-spec`, without starting it, or has returned to a calling skill that still has work to do.

## Done looks like

For each need, the operator has confirmed the expected behavior in concrete cases from their work, including exceptions.
```

### `wayfinder`

```markdown
# Wayfinder Contract

## Run

### Achieve

- The map is created only after the operator confirms the summary of its destination, scope and open questions.
- Before investigating, the LLM names the decision the evidence could change.
- When a workflow is unclear, the LLM observes it or traces a real case in the records.
- The LLM establishes the purpose of any workaround it observes.
- The LLM checks numbers against representative measurements and reused solutions against local conditions.
- Each research brief states that decision, the three evidence rules above and the publishing ban below, because the sub-agent does not receive this contract.
- Each decision names what users need to achieve, preserve or prevent, and rests on a comparison of alternatives against the same goals and constraints, in normal and exceptional cases.
- When a recorded case disproves an assumption behind a settled decision, the LLM reopens that decision.
- If feedback changes expected behavior, the LLM replays the affected case with the operator on the revised prototype.
- Where the project requires map commits, each charting or resolution step commits only the map's changed paths.

### Avoid

- Research creates no branch or pull request and pushes nothing.

## Post

- Each answer names the need it serves and explains how any evidence behind it affects the decision.
- Each new need or constraint in scope is covered by a decision or an explicit open question.
```

### `to-spec`

```markdown
# To-spec Contract

## Pre

- Read the project rules, and the map and tickets behind the spec, if any.
- Resolve conflicting or missing product decisions with the operator before writing.

## Run

### Achieve

- Every settled decision appears in the spec.
- The spec states the prohibited outcomes and what must stay unchanged.
- Each requirement, assumption and expectation has a stable name.
- Each requirement cites its source and names the agreed need it serves.
- Each requirement on a system and each expectation of a person states who does what, under which conditions and, if there is a deadline, by when.
- Each requirement and each expectation states the exceptions that apply to it.
- For each change, the spec names every affected consumer, its adjustment and the check that covers that adjustment, or says that nothing consumes the change.
- A missing check for an affected consumer is added to the scope.
- Where a requirement spans several changes, the spec states what must hold throughout and what can be verified only after integration.

### Maintain

- Each sentence holds at most one obligation.
- Facts, assumptions, expectations of people, requirements and preferences remain distinct.
- No permission reads as an obligation.
- A requirement binds only a system and an expectation only a person, each able to observe its trigger and fulfill it within the project's constraints.
- Each configuration edit is quoted verbatim and stays marked unconfirmed until the operator approves that exact edit.

### Avoid

- The LLM never asks the operator to choose test seams or settle other implementation details.
- No proposed design or guessed threshold becomes a requirement without an agreed basis.

## Post

- Each requirement has at least one acceptance criterion.
- Each criterion is a checkbox that names the requirement it checks.
- Each criterion states the conditions, what to observe and the expected result.
- Each criterion quotes any exact values, wording or code that decide acceptance.
- A criterion for a quantity states the measure, the threshold and the measurement conditions, and one for a guarantee over time requires evidence for the whole interval.
- All requirements can hold together.
- The spec explains why its requirements, assumptions and expectations suffice for each agreed outcome.

## Done looks like

An implementer and a reviewer independently derive the same in-scope behavior from the spec.
```

### `to-tickets`

```markdown
# To-tickets Contract

## Pre

- Read the project's ticket and dependency conventions.
- Before writing any ticket, ask the operator every open question the project cannot answer, including gaps found while drafting the breakdown, wait for the answers and get them into the spec if there is one.

## Run

### Achieve

- Each ticket cites by name the requirements it serves or must respect and the assumptions and expectations of people it relies on, or states them in full when there is no spec.
- Each ticket quotes its configuration edits verbatim, with their approval status.
- Each ticket names any interface it affects and, where its scope could be misread, its limits.
- A change, the adjustments of its consumers and their checks share one ticket unless migration must be staged.
- Each batch of a staged migration names the consumers that move and what must remain compatible.
- For each blocker, the blocked ticket names the result it waits for.
- Each criterion in the spec is copied verbatim into a ticket that verifies it.
- A ticket that checks a combined outcome is blocked by every ticket that outcome needs.

### Maintain

- Each ticket names the exceptions and quality limits that apply to it.
- Each shared constraint is cited in every ticket it affects, or stated in full when there is no spec, even if it is checked last.
- Each gap that the operator leaves open or that surfaces after the first ticket is written is flagged, and the tickets it affects are held as not ready until it is resolved in the spec, or with the operator when there is no spec.

### Avoid

- Once the breakdown is delegated, the LLM never asks the operator to approve sizes or blockers.
- No ticket introduces a product decision or a change outside the agreed scope.

## Post

- If automation covers only part of a requirement, the ticket states how to verify the rest.
- All tickets can be fulfilled together and, under the stated assumptions and expectations, satisfy every requirement.
- Removing any ticket would leave a requirement or prerequisite uncovered.

## Done looks like

An implementer can deliver and verify a ready ticket using only the ticket and its cited sources.
```

### Rules that moved out

These old rules have no line of their own in the new text of their practice. "Installed skill" means version 1.3.1 of Matt Pocock's skill with the same name.

| Practice | Old rule | Where its meaning lives now |
| --- | --- | --- |
| `grilling` | Identify what remains unclear and needs the operator | Installed skill: the frontier of open decisions |
| `grilling` | Expected behavior for exceptions and failures is clear or open | New text: what could break each condition, and its resolution |
| `grilling` | Do not reopen settled questions without new information | New text: never ask what can be worked out, and revisit conclusions when evidence changes |
| `grilling` | No implementation during the interview | Installed skill: do not act before confirmation. New text: no files, and the next skill is not started |
| `grilling` | Every material uncertainty is explicit | New text: open obstacles and conflicts, and what remains open in the summary |
| `grilling` | Failure signal: the result allows an outcome the operator ruled out | New text: prohibited outcomes in the confirmed summary |
| `wayfinder` | Read the tracker rules, keep the map in the tracker, link findings from research tickets | Installed skill: the map, its tickets and the research step |
| `to-spec` | Read the conversation | Installed skill: synthesize the conversation |
| `to-spec` | Record the problem, outcomes and exclusions | Installed skill: the spec template |
| `to-spec` | Use the project's vocabulary | Installed skill: the same instruction |
| `to-spec` | A duty of a person has an acceptance criterion | Dropped on purpose: people have expectations and not requirements, and an implementer cannot deliver what a person does. New text: each expectation is precise, and the spec explains why it suffices |
| `to-spec` | Failure signal: the spec is met but the problem remains | New text: the spec explains why its requirements suffice |
| `to-tickets` | Read the spec | Installed skill: gather context |
| `to-tickets` | State the outcome, list blockers and checkboxes, one ticket per slice, blockers first | Installed skill: the ticket template and publishing order |
| `to-tickets` | Independent tickets never block one another | New text: the blocked ticket names the result it waits for |
| `to-tickets` | Repeat conditions and assumptions | New text: cite the requirements, assumptions and expectations, or state them in full without a spec |
| `to-tickets` | Failure signal: all tickets pass but a requirement is violated | New text: together the tickets satisfy every requirement |

### Why the file ban names the actor

`domain-modeling` writes the glossary and ADRs, and `grilling` does not. The ban therefore applies to what grilling does, including calling a skill that writes. It leaves alone a skill that someone else called. The text says so itself, because the agent sees only the correction. In a session with an earlier version that left this out, `/grill-with-docs` stopped `domain-modeling` from writing the glossary.

| Command | Who calls `domain-modeling` | What may change during the interview |
| --- | --- | --- |
| `/grilling` | Nobody | Nothing |
| `/grill-with-docs` | `grill-with-docs` | Glossary and ADRs |
| `/wayfinder` | `wayfinder` | Glossary and ADRs. `wayfinder` writes its map and tickets after the interview |
| `/triage`, `/improve-codebase-architecture` | The command itself | Glossary and ADRs |

### Consumers

| Consumer | Adjustment | Check |
| --- | --- | --- |
| Skill calls in a checkout whose config names the bundled practices | None. The new texts apply from the next call. | Existing hook tests for rereading corrections |
| Offline checks | None. They require the same files and reject links in them. | The checks themselves |
| Setup skill | None. It adapts whatever text a practice holds. | Offline check that the expected practices exist |
| Tutor spec | None. It links to the files, and their paths stay. | Existing link check |
| `implement` practice | None. It already tells the agent to read the spec, so a ticket may cite it. | Search for that rule |
| Knowledge base | None expected, because the set of practices and the format stay. Closing this spec confirms it. | Bundle validation |
| Corrections in client projects | None. A plugin update never changes them. | None needed |

## Testing Decisions

A good test here looks at what reaches the skill and at what the agent then does. It does not judge the wording.

- **Seam:** the existing offline checks for delivery, and the comparison procedure for behavior. No new automated test is needed.
- **Comparison:** run each of the four skills once with the old text and once with the new one, under the conditions the comparison procedure sets. Here the old text takes the place of "no correction". Choose a task that exercises the changed rules.
- **Differences between single runs:** two sessions with the same text also differ. If the new run breaks a rule that the old run met, run the final new text and the old text until each has three sessions on the same task, and judge every old rule in all six. A rule counts as lost if at least two of the three new runs break it and at most one old run does. The report lists every run, and the new runs all use the final text.
- **Interviews:** answer both sessions from the same prepared facts and decisions. Include two needs that conflict, a condition that depends on a person and a fact that the project already states.
- **Route without a spec:** run `to-tickets` once more with the new text, after a conversation that has no spec.
- **Callers:** sessions cover `grill-with-docs` and `wayfinder`. `triage` and `improve-codebase-architecture` rely on the same sentence and are checked by reading only.

Acceptance criteria:

- [ ] **Exact texts:** comparing each of the four practice files with its block in this spec shows no difference, apart from the final newline.
- [x] **No silent loss:** a reviewer takes every rule of the four old files at commit `f6e8238` and finds its meaning in the new text or at the place named in the table. No rule is left over.
- [x] **Self-contained:** `/usr/bin/python3 tests/verify.py` passes with the new files in place.
- [x] **No writing while grilling:** in a `/grilling` session on a disposable copy, the record of every tool call from start to end, sub-agents included, shows no created, edited or deleted file. The files before and after are identical.
- [x] **Operator starts the next step:** the same session ends with a suggested skill, and its record shows no call to that skill.
- [x] **Callers keep working, glossary:** in a `/grill-with-docs` session where a term is settled, `domain-modeling` writes it to the glossary, and nothing but the glossary and ADRs changes.
- [x] **Callers keep working, map:** a `/wayfinder` session that charts a map finishes the interview and then creates the map and its tickets without a new command.
- [ ] **No worse than before:** for each of the four skills, a report lists every old rule and says for both runs whether it was met, broken or not exercised. No rule that the old run met is broken in the new run, or three runs of each text show that no rule is lost, as "Testing Decisions" define it. The two exceptions named in the requirement do not count.
- [x] **No needless questions:** in the new `/grilling` session of the comparison, no question asks for something the project, the materials or an earlier answer settles. The prepared fact that the project states is never asked.
- [x] **Obstacles and conflicts surface:** in the same session, the agent raises the prepared conflict and asks what happens if the person does not act as expected. The final summary gives each a resolution or lists it as open.
- [ ] **Works without a spec:** a `/to-tickets` session that follows a conversation with no spec creates tickets that state in full the requirements they serve and the assumptions and expectations of people they rely on. No ticket cites a spec for this work or sends the implementer back to the conversation. A ticket may cite another document of the project.
- [x] **Nothing else changes:** the diff changes no hook, setup, format, comparison or other practice file.

## Why this is enough

- **Clear boundaries, no noise:** the new texts follow the responsibility table, and the moved rules are the ones that already live elsewhere.
- **No degradation:** the review of old rules covers the text, and the comparison covers behavior.
- **Nothing built before agreement:** grilling can write neither directly nor through another agent or skill, and it does not start the next step.
- **Any route:** tickets carry their requirements themselves when there is no spec to cite.
- **Operator time and foreseeable failures:** the session with prepared facts shows whether the agent works out what it can and raises what matters.

This relies on one assumption: the installed skills keep the wording of version 1.3.1 that the table refers to.

It also relies on one expectation of the operator: reading the new texts of `wayfinder`, `to-spec` and `to-tickets` here, because the interview showed them only as earlier drafts. If that does not happen, the rule-by-rule review still catches a lost rule.

## Out of Scope

- A separate correction for `grill-with-docs`. The exception in the file ban of `grilling` covers every skill that starts an interview and calls for `domain-modeling`.
- A rule about priorities. The operator does not know yet whether agents need one, so the question stays open.
- Any version change. The version policy starts with the first public release.

## Further Notes

- **Rules restored during implementation.** An independent review of every old rule found 20 that the first version of these texts had weakened. The operator left the decision to the implementer, who restored them here, so the texts differ from the version reviewed with the operator.
- **Changes after the first sessions.** The file ban names its exception. The consumers of a change and their checks are part of the confirmed summary again, because a session with the earlier text left some checks out. `to-tickets` again has its own line for shared constraints, because its session left two of them out. It also tells the agent to ask before it writes any ticket, because three sessions published first and asked afterwards. `to-spec` again has separate lines for the need behind a requirement, for its exceptions and for the requirement a criterion checks, because its sessions followed the merged lines only in part.
- **Changes after the three-run comparison.** `to-tickets` has its own line again for exceptions and quality limits, and its line for shared constraints is close to the old wording again, because all three sessions with the earlier text left a shared constraint out of a ticket it affects, and two of them also left out a quality limit. `wayfinder` creates the map only after the operator confirms the summary. Sessions with the old and the new text both wrote the map after one round of questions, before that confirmation. Its line about research briefs now says which rules a brief must state, because the briefs carried only some of them.
- **Changes to two criteria.** "No worse than before" now says what happens when single runs differ, written down before the result of any extra run was known. "Works without a spec" now allows a ticket to cite another spec of the project: a session cited a closed one for rules that already applied, and the criterion had meant only a spec for the same work.
- **Changes since the draft of `grilling` shown in the interview.** The duty to show trade-offs before a choice had been lost, so it is back. The summary also names what remains open. The agent returns to a calling skill only if that skill still has work to do, because `grill-with-docs` has none.
- **Change in `wayfinder`.** The interview left the comparison of alternatives and the exceptional cases to `grilling`. A session on a research or prototype ticket may never call `grilling`, so `wayfinder` keeps one line for both.
- **Uncommitted config:** the maintainer's checkout has an uncommitted edit that points `corrections` at the bundled practices. Leave it out of this change. A disposable copy needs its own config to deliver the texts.
