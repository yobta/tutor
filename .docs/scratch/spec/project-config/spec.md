# Project config and a hook that never gets in the way

Status: ready-for-human

## Problem Statement

The injection hook is deterministic: it can only deliver a correction if it already knows where the file is. Today that knowledge sits in Claude's plugin data, outside the project, under a key derived from the checkout's path. A fresh clone, a moved checkout or a second machine loses it, and the operator has to run setup again so that the model can rediscover files that were in the repository all along. Nothing in the repository shows which corrections apply.

The hook is also not as harmless as it must be. When something is wrong it says nothing, so a broken setup looks the same as no setup. And one failure does stop the operator: if the hook script is missing from the installed plugin, Python exits with code 2, which Claude Code treats as an order to block the skill call or the typed command.

The plugin's name, `tutor`, does not carry the `yobta` name either.

## Solution

The operator commits one file, `yobta-tutor.toml`, to the project root. It names the directory that holds the project's corrections:

```toml
corrections = ".docs/tutor"
```

When a skill is used, the hook reads the config, looks in that directory for the Markdown file that belongs to the skill, and injects it if it is there. The location travels with the repository, so a clone works with no setup.

The hook never breaks the harness. Whatever goes wrong, the skill runs as if the plugin were absent, and the operator sees at most a one-line warning.

The plugin is renamed to `yobta-tutor`, and its setup skill to `setup-tutor-yobta`.

This is still a prototype that only the maintainer runs, locally. Nothing here needs backward compatibility or a migration path.

## User Stories

1. As an operator, I want to name the corrections directory in a file at the project root, so that the hook knows where to look without anyone rediscovering it.
2. As an operator, I want the config committed with the project, so that a teammate's clone gets the same corrections without running setup.
3. As an operator, I want to move or rename my checkout, so that corrections keep working at the new path.
4. As an operator, I want to choose the directory myself, so that corrections fit my project's layout.
5. As an operator, I want to find a skill's correction from the skill's name, so that I can see what applies by listing a directory.
6. As an operator, I want to add a correction by creating one file, so that I need no command to register it.
7. As an operator, I want to retire a correction by deleting its file, so that nothing stale stays registered elsewhere.
8. As an operator, I want an edited correction or config to take effect the next time the skill is used, so that I do not have to restart the session.
9. As an operator, I want the correction delivered both when I type a command and when the model calls the skill, so that behavior does not depend on who started it.
10. As an operator, I want corrections restored after compaction, so that a long session keeps following them.
11. As an operator, I want same-named skills from different plugins to have separate corrections, so that they do not receive each other's rules.
12. As an operator with a working config, I want a skill without a correction to run with no message, so that normal use stays quiet.
13. As an operator without a config file, I want the skill to run and a short warning to appear, so that I know why nothing was injected.
14. As an operator with a typo in the config, I want the skill to run and a warning to say that the config could not be parsed, so that I can fix it when it suits me.
15. As an operator whose config names a missing directory, I want the skill to run and a warning to name that directory, so that I can correct the path.
16. As an operator with an unreadable correction, I want the skill to run and a warning to name the file, so that I do not assume the rules were applied.
17. As an operator, I want a warning to be one line that says what is wrong and where, so that it does not bury my work.
18. As an operator, I want warnings kept out of the model's context, so that they do not change what the skill does.
19. As an operator with no working Python, I want my skills to keep running, so that a missing runtime does not cost me my tools.
20. As an operator with a damaged plugin installation, I want my skills to keep running, so that a failed update cannot block me.
21. As an operator on a slow or stalled disk, I want the hook to give up after a few seconds, so that a skill never hangs because of it.
22. As an operator on a stock Mac, I want the config to work with the system Python, so that I have nothing to install.
23. As an operator using Git worktrees, I want each worktree to read its own config and corrections, so that a branch can change its rules safely.
24. As an operator, I want a nested or unrelated repository to receive none of my project's rules, so that projects stay separate.
25. As a security-conscious operator, I want a cloned project's config to reach only files inside that project, so that it cannot pull other files from my disk into the conversation.
26. As an operator, I want setup to create the config when there is none, so that I can start from a plain-language request.
27. As an operator, I want setup to keep the directory I have already configured, so that it does not move files I placed deliberately.
28. As an operator whose corrections already live elsewhere, I want setup to propose moving them into the configured directory, so that the hook can find them.
29. As the maintainer, I want the new plugin and command names used everywhere, documentation included, so that instructions match what users see.
30. As the maintainer, I want every failure the hook can meet covered by a check, so that harmlessness is verified and not assumed.

## Implementation Decisions

### Names

- The plugin becomes `yobta-tutor`; the marketplace already has that name, so it installs as `yobta-tutor@yobta-tutor`. The plugin's directory in the repository takes the new name too.
- The setup skill is renamed from `tutor-setup` to `setup-tutor-yobta`, along with its directory. The command is `/yobta-tutor:setup-tutor-yobta`.
- The old names disappear: no alias, and no `renames` entry in the marketplace manifest.
- Everything the plugin ships calls it `yobta-tutor`, prose included. Internal documents may keep "Tutor" as the name of the project; that is not the old plugin name.

### Config

- The file is `yobta-tutor.toml` in the root of the active checkout. Without Git, the root is the directory the session was started in, as it is today.
- It has one key, `corrections`: a string with a directory path relative to the project root. The key is required and has no default.
- Unknown keys are ignored, so a setting added later does not stop an older copy of the hook from working.
- The config is read again on every call.

### Finding a correction

| Skill name | File inside the configured directory |
| --- | --- |
| `okf-skills:okf` | `okf-skills/okf.md` |
| `okf` | `okf.md` |

- This is the layout the bundled practice library already uses. The name must match exactly, and the hook never searches for near matches. A name in any other form, such as one with two colons or `..`, has no correction.
- The existing path rules now apply to the directory and to the correction: both must resolve to a place inside this checkout, outside `.git` and outside any nested repository. A symlink is accepted only if its target passes the same rules. The directory may be the project root itself.
- Corrections use the `.md` extension only.

### What replaces the bindings

- The mapping in plugin data is removed, along with the `list` and `bind` commands.
- Session records stay in plugin data, because they describe a session and not the project. After compaction the hook looks up each recorded name through the current config.

### Harmlessness

This is the hard requirement, and it outranks delivering a correction. For every input and every state of the disk:

- Unless Claude Code cancels it at the timeout, the registered hook command exits with code 0. This includes a missing or failing launcher, a missing hook script, and a Python that is absent, too old or crashes.
- Standard output is either empty or one complete JSON object. Partial output from a failed run is discarded.
- The output never contains a permission decision, a block or a stop.
- The hook never writes to the project.
- The registration sets a timeout of 5 seconds. The default is 600, so a stalled disk could otherwise hold up a skill for ten minutes.

Two places need care because the Python error handler cannot cover them. The launcher must turn any Python failure into exit code 0 plus a fixed warning. The registered command must also survive the launcher itself being missing, where the exit code depends on the shell.

### Outcomes

| Situation | Correction | Warning |
| --- | --- | --- |
| Correction found | Injected | None |
| No file for this skill, or a name in another form | None | None |
| Another tool, another kind of session start, or an unrelated repository | None | None |
| Compaction in a session that used no corrections | None | None |
| No config in the root | None | Config not found |
| Config unreadable or not valid TOML | None | Config could not be parsed |
| `corrections` missing, not a string, or outside the project | None | Setting is invalid |
| Configured directory missing or not a directory | None | Directory not found |
| Correction empty, unreadable, not UTF-8, or outside the project | None | Correction could not be read |
| Some of several corrections fail after compaction | The others are injected | Names those that failed |
| Session record cannot be written | Injected | May not be restored after compaction |
| Malformed event or any unexpected error | None | Generic hook warning |
| Python cannot run the hook | None | Generic hook warning |
| The launcher is missing, or the hook is cancelled at the timeout | None | None: nothing of the plugin is left to report it |

### Warnings

- A warning goes in the `systemMessage` field of the hook's JSON output, which Claude Code describes as a warning shown to the user. Standard error is not used: the documentation promises no reader for it when a hook exits 0.
- It is one line that starts with `yobta-tutor:` and names the problem and the relevant path. It never quotes file contents.
- The hook keeps no memory of past warnings. A broken config therefore warns on each skill use until it is fixed.

### Reading TOML

- The launcher prefers the system Python, which is 3.9 on current macOS, and the standard library reads TOML only from 3.11. The plugin therefore ships a copy of `tomli`, a pure-Python parser, with its license.
- The bundled parser is used on every Python version, so a config is read the same way on every machine. The requirement stays at Python 3.9 with nothing to install.
- Python runs in isolated mode, which keeps the script's own directory off the import path. The parser must be loaded explicitly, and a failure to load it follows the harmlessness rules.

### Setup skill

- Setup reads the config first. If there is none, it picks a directory from the project's conventions, creates the config and reports the choice. It asks only if the project gives conflicting signals.
- An existing config is kept, including comments and unknown keys. If it is broken, setup says what is wrong and repairs only that, once the operator agrees.
- Setup writes each correction at the path derived from the skill name. If it finds corrections elsewhere, it proposes moving them and leaves files with other uses in place.
- Repeating a request still changes nothing.

### Documents and version

- This replaces two promises in the Tutor spec: that no directory or file name is mandatory, and that existing corrections are used wherever they are. Update that spec and the README where they describe bindings, locations or the old name. Closing this spec updates the knowledge base, as the issue tracker doc describes.
- The version becomes 0.0.2. The version policy in the Tutor spec takes effect with the first public release; say so there.

## Testing Decisions

A good test here sees what Claude Code sees: it runs the registered hook command with an event on standard input, then checks the exit code, the output and the project's files. It does not import the hook's functions.

- **Seam:** the existing offline checks, at the two points they already use. The hook tests run the registered command in a subprocess against a temporary project. The package tests drive the Claude Code CLI in an isolated profile. No new seam is needed.
- **Prior art:** the hook tests for rereading files, parallel calls, worktree boundaries and symlinks stay, with the config and directory layout in place of the bind command. The `list` and `bind` tests are removed with the commands.
- **Shared assertion:** the helper that invokes the hook checks the harmlessness rules on every call, so each test also verifies them.

Acceptance criteria:

- [x] Every row of the outcomes table has a test that checks both the injected text and the warning.
- [x] Every test that invokes the hook confirms exit code 0, empty or complete JSON output, no blocking or permission field, and no change to the project's files.
- [x] With the hook script, the bundled parser or the launcher removed, or with Python failing to start, the registered command still exits 0. Before this change a missing script gives exit code 2.
- [x] A project copied to another path delivers its corrections with empty plugin data and no setup.
- [x] The config is parsed under the system Python 3.9 on macOS.
- [x] All three hook events are registered with a timeout of 5 seconds.
- [x] A config or symlink that points outside the project injects nothing and produces a warning.
- [x] Two worktrees with different configs each receive their own corrections.
- [x] Both manifests pass strict validation, and a clean install exposes exactly one skill, `yobta-tutor:setup-tutor-yobta`, version 0.0.2, and three hook events.
- [x] No shipped file or current document uses the old plugin or skill name. Specs, tickets and the knowledge base log keep it as history, except the Tutor spec, which is updated.
- [x] In a real Claude Code session, the warning is visible to the operator on all three events and the skill still runs. Also confirm that one response can carry both a warning and a correction. The documentation does not settle either point.

## Out of Scope

- Corrections stored outside the project, such as a directory shared by several projects or a per-user config.
- More than one corrections directory, or a per-skill path in the config.
- Several correction files for one skill.
- Migration from `tutor` 0.1.0: old bindings, installed copies and release notes.
- Suppressing or limiting repeated warnings.
- Renaming the repository or the marketplace.
- Changes to the bundled practices.
- Windows support.

## Further Notes

- **Assumption, the file name:** the request gave the name both with and without a leading dot. This spec uses the later form, without it.
- **Assumption, the layout:** the request says that a skill's Markdown file is injected if it exists in the configured directory, but not how the file is named. The layout above is the proposal.
- **Local reinstall:** the maintainer's checkout has `tutor@yobta-tutor` 0.1.0 installed at project scope. After the rename, uninstall it and install `yobta-tutor@yobta-tutor`. Its binding store is empty, so nothing is lost.
- **Baseline:** all 13 offline checks passed before this change, run with `/usr/bin/python3`.
