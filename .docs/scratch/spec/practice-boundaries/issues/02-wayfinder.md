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

- [ ] **Exact texts:** comparing the `wayfinder` practice file with its block in the spec shows no difference, apart from the final newline.
- [ ] **No silent loss:** a reviewer takes each of the 17 rules in the old `wayfinder` file at commit `f6e8238` and finds its meaning in the new text or at the place named in the spec's table "Rules that moved out". No rule is left over.
- [ ] **Self-contained:** `/usr/bin/python3 tests/verify.py` passes with the new file in place.
- [ ] **Callers keep working, map:** a `/wayfinder` session that charts a map finishes the interview and then creates the map and its tickets without a new command.
- [ ] **No worse than before:** a report lists every old rule and says for both runs whether it was met, broken or not exercised. No rule that the old run met is broken in the new run.
- [ ] **Nothing else changes:** this ticket's diff changes no hook, setup, format or comparison file, and the only practice it changes is `wayfinder`.
