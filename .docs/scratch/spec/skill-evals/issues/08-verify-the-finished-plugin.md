# 08: Check the finished plugin as a client receives it

**What to build:** The maintainer can merge the work knowing that a client gets a clean package, that this repository keeps its corrections and that the final skill text meets its goals.

**Serves:** **R-CLEAN**, **R-STABLE**, **R-OWN** and the documentation side of **R-NODEPS**, **R-FIND** and **R-NOCOMPARE** in the [spec](../spec.md).

**Interface:** the installed package.

**Blocked by:** 03 (needs the finished warnings), 04 (needs the finished restoring), 06 (needs the final skill text and all seven cases), 07 (needs the final project instructions)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **AC-CLEAN:** After installation into a temporary profile, the installed copy contains no file ending in `.test.ts`, no directory `evals` and no eval result. Both manifests pass `claude plugin validate --strict`.
- [ ] **AC-STABLE:** Each of the seven cases passes in 3 of 3 runs with the final text of the skill, on `claude-opus-5-5`. Runs that ended with an API or usage-limit error were repeated and are listed.
- [ ] **AC-DOCS:** The shipped files do not mention `yobta-tutor.toml`, TOML, Python or the comparison. Every relative link in them leads to an existing file inside the package.
- [ ] In a live session on the integration branch, `/mattpocock-skills:grilling` receives the bundled practice for `grilling`. This repeats AC-OWN of ticket 02 with the finished mod.
- [ ] The operator has approved the config edits below word for word, or the files contain the wording they gave instead.

## Conditions and limits

- For AC-STABLE, the runs from tickets 05 and 06 count for every case whose goals, and the files those goals rely on, have not changed since. Repeat only the others.
- The temporary profile leaves the maintainer's own Claude Code profile alone.
- Publishing the plugin and changing its version are out of scope.

## Config edits, unconfirmed

The implementation is merged into `main` only after this approval (E-EDITS), because this repository would lose its corrections without the first edit.

1. New `.docs/.yobta/tutor.json`, which replaces `yobta-tutor.toml`:

   ```json
   {
     "corrections": "plugins/yobta-tutor/skills/setup-tutor-yobta/practices"
   }
   ```

2. Two lines in `AGENTS.md` under "Changes":

   ```markdown
   - After changing a skill in `plugins/yobta-tutor/skills` or the hook, run only the checks that `evals/README.md` names for that change.
   - Never use a global Python. Run a tool that needs Python with `uv run`, and never install packages with `pip`.
   ```

3. In `.gitignore`, `__pycache__/`, `*.pyc` and `.venv/` are removed and `evals/results/` is added.
4. Added to the plugin's manifest:

   ```json
   "engines": { "claude-code": ">=2.1.299" }
   ```

## After the merge

One criterion of the spec cannot be checked here, because the knowledge base is updated only after the merge, on the branch `okf/skill-evals`. It does not hold up this ticket:

> **AC-KB** (R-NOTRIALS, R-FIND, R-CHANGED): After the knowledge base update, its concepts describe the new hook, config and checks, and none requires trial sessions for a changed practice. The validator passes in strict mode, started with `uv run`.

The table "Changes and their consumers" in the spec names the concepts to update.
