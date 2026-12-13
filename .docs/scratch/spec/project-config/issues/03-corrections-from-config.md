# 03: Deliver corrections from the directory named in `yobta-tutor.toml`

**What to build:** the operator commits `yobta-tutor.toml` with a `corrections` directory and puts a Markdown file there for a skill. The hook delivers that file whenever the skill is used, in any clone and with no setup. If the config, the directory or the file is wrong, the skill still runs and a warning says what to fix.

**Serves:** stories 1 to 16 and 22 to 25; "Config", "Finding a correction", "What replaces the bindings" and "Reading TOML" in the [spec](../spec.md).

**Blocked by:** 02 (needs the warning output, the launcher that always exits 0, and the shared test assertion)

**Status:** ready-for-agent

**Interfaces:** the config file, the correction layout, and the removal of `list` and `bind`.

### Config

- `yobta-tutor.toml` sits in the root of the active checkout, or without Git in the directory the session was started in.
- `corrections` is required and has no default. It is a string with a directory path relative to the project root, and it may name the root itself.
- Unknown keys are ignored. The config is read again on every call.
- The plugin ships `tomli` with its license and uses it on every Python version. Python 3.9 stays sufficient, with nothing to install. Isolated mode keeps the script's directory off the import path, so load the parser explicitly.

### Lookup

| Skill name | File inside the configured directory |
| --- | --- |
| `okf-skills:okf` | `okf-skills/okf.md` |
| `okf` | `okf.md` |

- The name must match exactly, with no search for near matches. A name in any other form, such as one with two colons, `..` or a directory prefix (`apps/web:deploy`), has no correction and gives no warning.
- The directory and the correction must both resolve to a place inside this checkout, outside `.git` and outside any nested repository. A symlink is accepted only if its target passes the same rules.
- Only the `.md` extension counts.

### Removal

- The mapping in plugin data and the `list` and `bind` commands go away, with their tests. There is no migration.
- Session records stay. After compaction, each recorded name is looked up through the current config.
- The setup skill stops calling the removed commands. It reads the config and writes each correction at the path derived from the skill name.
- The README and the Tutor spec describe the config and the layout. The Tutor spec drops its two promises: that no directory or file name is mandatory, and that existing corrections are used wherever they are.

**Limits:** ticket 05 covers setup without a config, with a broken config, or with corrections elsewhere. Ticket 04 covers warnings about part of a restore and about session records. The harmlessness rules of ticket 02 apply to every new failure.

- [ ] Each situation below has a test that checks both the injected text and the warning:

  | Situation | Correction | Warning |
  | --- | --- | --- |
  | Correction found | Injected | None |
  | No file for this skill, or a name in another form | None | None |
  | No config in the root | None | Config not found |
  | Config unreadable or not valid TOML | None | Config could not be parsed |
  | `corrections` missing, not a string, or outside the project | None | Setting is invalid |
  | Configured directory missing or not a directory | None | Directory not found |
  | Correction empty, unreadable, not UTF-8, or outside the project | None | Correction could not be read |

- [ ] A typed command, a call through the Skill tool and a compacted session all deliver the correction. An edit to the correction or the config takes effect on the next use.
- [ ] Same-named skills from different plugins receive separate corrections. Skills called in parallel are all restored after compaction.
- [ ] A project copied to another path delivers its corrections with empty plugin data and no setup.
- [ ] Two worktrees with different configs each receive their own corrections. A nested or unrelated repository receives none.
- [ ] A config or symlink that points outside the project injects nothing and produces a warning.
- [ ] The config is parsed under the system Python 3.9 on macOS.
- [ ] With the bundled parser removed, the registered command exits 0 with the generic warning and no correction.
- [ ] The parser's license is part of the installed plugin.
- [ ] No shipped file, test or passage of the Tutor spec describes bindings, `list` or `bind` as current.
- [ ] All offline checks pass under `/usr/bin/python3`.
