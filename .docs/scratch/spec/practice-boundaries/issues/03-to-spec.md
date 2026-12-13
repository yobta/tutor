# 03: To-spec records what was agreed and proves it suffices

**What to build:** the operator runs `/to-spec` after a conversation and gets a spec with named, checkable requirements. Missing or conflicting product decisions come back to the operator, and anything expected of people is kept apart from the requirements.

**Serves:** Exact texts, No silent loss, Self-contained, No worse than before and Nothing else changes in the [spec](../spec.md).

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

**Interfaces:** the correction delivered to `mattpocock-skills:to-spec`.

- Replace the `to-spec` practice with its block in the spec.
- Compare as the spec's "Testing Decisions" describe, and take the old text from commit `f6e8238`. Both sessions start from the same prepared conversation, and only the `to-spec` text differs.
- Run every session in a disposable copy whose own `yobta-tutor.toml` names the directory with the text under test. The committed config points elsewhere. The maintainer's uncommitted edit to it stays out of this change.
- Record the results under `## Comments` and mark anything that was not run as unverified. The offline checks cannot judge what the agent does.
- Choose a conversation with a product decision that conflicts with another, a step that depends on a person, a configuration edit and an affected consumer that has no check.

**Limits:** the installed skill's spec template stays as it is.

- [ ] **Exact texts:** comparing the `to-spec` practice file with its block in the spec shows no difference, apart from the final newline.
- [ ] **No silent loss:** a reviewer takes each of the 38 rules in the old `to-spec` file at commit `f6e8238` and finds its meaning in the new text or at the place named in the spec's table "Rules that moved out". No rule is left over.
- [ ] **Self-contained:** `/usr/bin/python3 tests/verify.py` passes with the new file in place.
- [ ] **No worse than before:** a report lists every old rule and says for both runs whether it was met, broken or not exercised. No rule that the old run met is broken in the new run.
- [ ] **Nothing else changes:** this ticket's diff changes no hook, setup, format or comparison file, and the only practice it changes is `to-spec`.
