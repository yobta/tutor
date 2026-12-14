# 02: Deliver corrections through a mod that reads `.yobta/tutor.json`

**What to build:** An operator types a skill's command, or the model calls the skill, and the model receives the project's correction. The client needs nothing but Claude Code, and the config can be anywhere in the project. The Python hook and its tests are gone.

**Serves:** **R-BOTH**, **R-FIND**, **R-SCHEMA**, **R-DEFAULT**, **R-LOOKUP**, **R-FRESH**, **R-NODEPS**, **R-NOPYTHON**, **R-OWN** and, for a delivery on use, **R-SEPARATE** in the [spec](../spec.md).

**Interface:** the config `.yobta/tutor.json`, the rule that finds a correction from a skill's name, and the plugin's hook registration.

**Blocked by:** 01 (needs the confirmed way to send a message and to test a mod from outside the plugin)

**Status:** resolved

## Acceptance criteria

- [x] **AC-BOTH:** In hook tests, a typed command and a call through the Skill tool each deliver the full text of the correction.
- [x] **AC-SEARCH:** The search command, run on temporary directories from a subfolder, returns a config in the root, in `.claude`, in `.docs` and three levels deep. It returns none that Git ignores, none from another worktree and none from a nested repository that Git does not ignore.
- [x] **AC-FIRST-FOUND:** In a hook test with configs in `.docs/.yobta`, `docs/.yobta` and `a/b/.yobta`, the one in `.docs/.yobta` is used. If the root has one too, that one is used. Without Git, a config in the starting directory or its immediate subdirectory is used and one two levels down is not.
- [x] **AC-SCHEMA:** In hook tests, `{}` delivers from `tutor/` next to the config, `{"corrections": "rules"}` delivers from `rules` in the project root, and an unknown setting changes nothing.
- [x] **AC-LOOKUP:** In hook tests, `okf-skills:okf` receives `okf-skills/okf.md` and `okf` receives `okf.md`. `okf-skills:OKF` and `apps/web:deploy` receive nothing and cause no warning.
- [x] **AC-FRESH:** In a hook test, a correction and a config changed between two calls take effect on the second call.
- [x] **AC-NODEPS:** With a `PATH` that has Git but neither `python3`, `node` nor `jq`, a live session delivers a correction.
- [x] **AC-NOPYTHON:** `git ls-files '*.py'` prints nothing. `AGENTS.md` forbids the global Python and `pip`.
- [x] **AC-OWN:** In a live session in this repository, `/mattpocock-skills:grilling` receives the bundled practice for `grilling`. `yobta-tutor.toml` is gone.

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

## Config edits

The operator has approved these exact texts (D15).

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

## Comments

Checked on 2026-12-14 with Claude Code 2.1.346 and Git 2.39.5. 20 hook tests pass, and both manifests pass `claude plugin validate --strict`.

### Evidence

- **AC-SEARCH:** The command was taken from the mod's source and run from `sub/deep` of a temporary repository. It returned the configs in the root, in `.claude`, in `.docs`, in `a/b/c` and in `каталог`. It returned none from the ignored directory, the other worktree and the nested repository, although all three had one.
- **AC-OWN and AC-NODEPS:** One headless session with `claude-opus-5-5` ran in this ticket's worktree. Its `PATH` held only `claude`, `git` and `security`, which Claude Code needs to read its login on macOS. After `/mattpocock-skills:grilling`, the transcript has an attachment `hook_additional_context` whose content equals the bundled practice for `grilling`, and the model quoted its first and last line. The debug log says that the copy given with `--plugin-dir` replaced the installed plugin, and it lists the two Git calls of the mod.
- **Other worktree** (not a criterion): a sub-agent in a worktree of its own received the correction committed there. The main session received the changed one from its own checkout, although it ran in a subfolder.
- **Without Git** (not a criterion): in a directory that is no repository, the mod found `conf/.yobta/tutor.json` and delivered from the directory named in it.

### Claude Code 2.1.299

The [types in the tag `v2.1.299`](https://github.com/anthropics/claude-code/blob/v2.1.299/mods/types/claude-code.d.ts) were written by 2.1.277. They contain everything the mod uses except `e.command`, which the documentation dates to 2.1.299: `prompt.submit` and `tool.call` with `context`, `$.session.cwd`, `$.session.root`, `$.process.run` with `cwd`, `$.fs.exists`, `$.fs.list` and `$.fs.read`.

- **For ticket 04:** the same file has `session.compact` with `skip`, `agentId` and the trigger `precompute`, `$.session.append`, `$.session.id`, `$.store.get` and `$.store.set`. It has neither `lasts` for `$.state` nor `ifVersion` for `$.store`. Both came in 2.1.333.
- **Not verified:** the mod was not run on 2.1.299. An attempt to run its tests with a downloaded 2.1.299 was refused by the permission check of the session, so only the operator can allow that. That a hook gets the directory of a sub-agent's worktree from `$.session.cwd()` was seen only on 2.1.346.
- Claude Code honors `engines` since 2.1.323, according to the changelog. An older version is not stopped by it.

### Settled here

- A second command, `git rev-parse --show-toplevel`, gives the root of the checkout, because the search command names paths from that root without naming the root itself. Both run at the same time.
- Git also lists a tracked config that is gone from the disk. The mod passes over it and takes the next one.
- "The directory the session was started in" is `$.session.root()`. It follows `/cd` and a move into another worktree, but not a `cd` in the shell.
- The tests are in `tests/`, next to the script that runs them. A directory in `evals/` would count as an eval case.
- The README's text on what may be read, on warnings and on compaction already describes the state after tickets 03 and 04.

### For tickets 03 and 04

- `correction($, skill)` in `hooks/register.ts` is the shared path. `undefined` means that the skill has no correction. A fault throws, Claude Code then skips the hook, and the skill runs.
- A missing config also gives `undefined`. Ticket 03 has to tell it apart, because it is a fault there.
- Any failure of Git, a timeout included, now leads to the search without Git. Ticket 03 has to keep only the missing program and the missing repository there. Otherwise a failing Git could bring up a config that Git ignores.
- If the working directory is outside every repository, the mod looks around `$.session.root()`. An unrelated repository is searched like the project. Both belong to R-INSIDE.
- `open(on, project)` in `tests/project.ts` sets up all stand-ins and collects what the model and the operator see. It still lacks symlinks, errors on reading and compaction.
- For a live session inside this repository, use `--setting-sources project`. With `local`, Claude Code records the installed plugin for the worktree in `~/.claude/plugins/installed_plugins.json`.
