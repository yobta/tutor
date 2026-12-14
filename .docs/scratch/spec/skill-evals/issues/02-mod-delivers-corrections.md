# 02: Deliver corrections through a mod that reads `.yobta/tutor.json`

**What to build:** An operator types a skill's command, or the model calls the skill, and the model receives the project's correction. The client needs nothing but Claude Code, and the config can be anywhere in the project. The Python hook and its tests are gone.

**Serves:** **R-BOTH**, **R-FIND**, **R-SCHEMA**, **R-DEFAULT**, **R-LOOKUP**, **R-FRESH**, **R-NODEPS**, **R-NOPYTHON**, **R-OWN** and, for a delivery on use, **R-SEPARATE** in the [spec](../spec.md).

**Interface:** the config `.yobta/tutor.json`, the rule that finds a correction from a skill's name, and the plugin's hook registration.

**Blocked by:** 01 (needs the confirmed way to send a message and to test a mod from outside the plugin)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **AC-BOTH:** In hook tests, a typed command and a call through the Skill tool each deliver the full text of the correction.
- [ ] **AC-SEARCH:** The search command, run on temporary directories from a subfolder, returns a config in the root, in `.claude`, in `.docs` and three levels deep. It returns none that Git ignores, none from another worktree and none from a nested repository that Git does not ignore.
- [ ] **AC-FIRST-FOUND:** In a hook test with configs in `.docs/.yobta`, `docs/.yobta` and `a/b/.yobta`, the one in `.docs/.yobta` is used. If the root has one too, that one is used. Without Git, a config in the starting directory or its immediate subdirectory is used and one two levels down is not.
- [ ] **AC-SCHEMA:** In hook tests, `{}` delivers from `tutor/` next to the config, `{"corrections": "rules"}` delivers from `rules` in the project root, and an unknown setting changes nothing.
- [ ] **AC-LOOKUP:** In hook tests, `okf-skills:okf` receives `okf-skills/okf.md` and `okf` receives `okf.md`. `okf-skills:OKF` and `apps/web:deploy` receive nothing and cause no warning.
- [ ] **AC-FRESH:** In a hook test, a correction and a config changed between two calls take effect on the second call.
- [ ] **AC-NODEPS:** With a `PATH` that has Git but neither `python3`, `node` nor `jq`, a live session delivers a correction.
- [ ] **AC-NOPYTHON:** `git ls-files '*.py'` prints nothing. `AGENTS.md` forbids the global Python and `pip`.
- [ ] **AC-OWN:** In a live session in this repository, `/mattpocock-skills:grilling` receives the bundled practice for `grilling`. `yobta-tutor.toml` is gone.

## Conditions and limits

- **Not here:** warnings and the limits on what may be read are ticket 03. Restoring after compaction is ticket 04. The setup skill writes the new config from ticket 05 on.
- **In between:** on the integration branch, the mod has neither warnings nor the limits on what may be read until ticket 03 is merged, and corrections do not return after compaction until ticket 04 is. `main` is not affected, because it receives the finished implementation only.
- This change removes the Python hook, its launcher, the bundled TOML parser and the Python tests together with the old config, so that no state of the branch has two hooks or none.
- "Without Git" covers both a project that is no Git repository and a missing `git` program.
- A file that Git ignores is not found. That is agreed behavior.
- The text of the skill stays as its vendor wrote it, and each correction is a message of its own.
- **A-FORK** (assumption): no supported vendor skill runs as a fork. The typed command of such a skill gets no correction.
- The hook tests are outside the plugin's directory. One command, documented next to the evals in `evals/README.md`, makes the temporary copy and runs them. Create that file if it does not exist yet.
- The README's sections on installing the plugin and on the config describe the mod, Claude Code 2.1.299 or newer and the new file.
- The bundled practices, the branching strategies, vendor files and `.tool-versions` stay unchanged.
- There is no support for the old config and no migration.
- Knowledge base concepts are updated after the implementation is merged.

## Search command

From the spec. The result is sorted by depth and then by path.

```sh
git ls-files -z -co --exclude-standard --full-name ':(top,glob)**/.yobta/tutor.json'
```

## Config edits, unconfirmed

The operator has not yet approved these exact texts. Commit them to the ticket's branch as they stand. Nothing is merged into `main` before the approval (ticket 08).

New `.docs/.yobta/tutor.json`, which replaces `yobta-tutor.toml`:

```json
{
  "corrections": "plugins/yobta-tutor/skills/setup-tutor-yobta/practices"
}
```

Added to `AGENTS.md` under "Changes":

```markdown
- Never use a global Python. Run a tool that needs Python with `uv run`, and never install packages with `pip`.
```

Removed from `.gitignore`: `__pycache__/`, `*.pyc` and `.venv/`.

Added to the plugin's manifest:

```json
"engines": { "claude-code": ">=2.1.299" }
```

## How to verify

In the hook tests, Git and the file system are stand-ins, so AC-SEARCH runs the real command on real directories. AC-NODEPS and AC-OWN need live sessions. Record them under `## Comments`.
