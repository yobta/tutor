# 04: To-tickets cites the spec and copies only its criteria

**What to build:** the operator runs `/to-tickets` on a spec and gets tickets that cite its requirements by name, copy its acceptance criteria word for word and add no decisions of their own. A gap in the spec holds the tickets it affects. Without a spec, the tickets state in full their requirements and the assumptions and expectations of people they rely on.

**Serves:** Exact texts, No silent loss, Self-contained, No worse than before, Works without a spec and Nothing else changes in the [spec](../spec.md).

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

**Interfaces:** the correction delivered to `mattpocock-skills:to-tickets`.

- Replace the `to-tickets` practice with its block in the spec.
- Confirm that the `implement` practice still tells the agent to read the spec, because tickets now cite it.
- Compare as the spec's "Testing Decisions" describe, and take the old text from commit `f6e8238`. Both sessions start from the same prepared spec, and only the `to-tickets` text differs.
- Run every session in a disposable copy whose own `yobta-tutor.toml` names the directory with the text under test. The committed config points elsewhere. The maintainer's uncommitted edit to it stays out of this change.
- Record the results under `## Comments` and mark anything that was not run as unverified. The offline checks cannot judge what the agent does.
- Choose a spec with a constraint that several tickets share, an outcome that needs several tickets and one open question.

**Limits:** the session without a spec runs with the new text only, because the old text assumes a spec.

- [ ] **Exact texts:** comparing the `to-tickets` practice file with its block in the spec shows no difference, apart from the final newline.
- [ ] **No silent loss:** a reviewer takes each of the 34 rules in the old `to-tickets` file at commit `f6e8238` and finds its meaning in the new text or at the place named in the spec's table "Rules that moved out". No rule is left over.
- [ ] **Self-contained:** `/usr/bin/python3 tests/verify.py` passes with the new file in place.
- [ ] **No worse than before:** a report lists every old rule and says for both runs whether it was met, broken or not exercised. No rule that the old run met is broken in the new run, except that tickets may cite the spec where the old ones repeated it.
- [ ] **Works without a spec:** a `/to-tickets` session that follows a conversation with no spec creates tickets that state in full the requirements they serve and the assumptions and expectations of people they rely on. No ticket cites a spec or sends the implementer back to the conversation.
- [ ] **Nothing else changes:** this ticket's diff changes no hook, setup, format or comparison file, and the only practice it changes is `to-tickets`.
