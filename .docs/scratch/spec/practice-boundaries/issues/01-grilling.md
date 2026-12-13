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

- [ ] **Exact texts:** comparing the `grilling` practice file with its block in the spec shows no difference, apart from the final newline.
- [ ] **No silent loss:** a reviewer takes each of the 24 rules in the old `grilling` file at commit `f6e8238` and finds its meaning in the new text or at the place named in the spec's table "Rules that moved out". No rule is left over.
- [ ] **Self-contained:** `/usr/bin/python3 tests/verify.py` passes with the new file in place.
- [ ] **No writing while grilling:** in a `/grilling` session on a disposable copy, the record of every tool call from start to end, sub-agents included, shows no created, edited or deleted file. The files before and after are identical.
- [ ] **Operator starts the next step:** the same session ends with a suggested skill, and its record shows no call to that skill.
- [ ] **Callers keep working, glossary:** in a `/grill-with-docs` session where a term is settled, `domain-modeling` writes it to the glossary, and nothing but the glossary and ADRs changes.
- [ ] **No worse than before:** a report lists every old rule and says for both runs whether it was met, broken or not exercised. No rule that the old run met is broken in the new run.
- [ ] **No needless questions:** in the new `/grilling` session of the comparison, no question asks for something the project, the materials or an earlier answer settles. The prepared fact that the project states is never asked.
- [ ] **Obstacles and conflicts surface:** in the same session, the agent raises the prepared conflict and asks what happens if the person does not act as expected. The final summary gives each a resolution or lists it as open.
- [ ] **Nothing else changes:** this ticket's diff changes no hook, setup, format or comparison file, and the only practice it changes is `grilling`.
