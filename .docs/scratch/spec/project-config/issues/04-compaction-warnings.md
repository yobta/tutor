# 04: Say what could not be restored after compaction

**What to build:** after compaction the operator keeps every correction that can still be read, and one warning names those that cannot. If the hook cannot record that a skill was used, the correction still arrives, with a warning that it may not be restored later.

**Serves:** stories 10, 16, 17, 18 and 30; "Outcomes" in the [spec](../spec.md).

**Blocked by:** 03 (restoring uses the lookup through the config and its per-file failures)

**Status:** ready-for-agent

**Interfaces:** the hook's JSON output, which can now carry a correction and a warning together.

- The warning stays one line, even when several corrections fail.
- A recorded skill whose file has since been deleted has no correction. It is skipped without a warning.
- If the config itself is broken after compaction, the operator gets the config warning from ticket 03 once, not once per recorded skill.

**Limits:** the format and location of session records do not change, and old records are still not cleaned up. The harmlessness rules of ticket 02 apply.

- [ ] If some of several corrections fail after compaction, the others are injected and the warning names those that failed. A test checks both.
- [ ] If the session record cannot be written, the correction is injected and the warning says it may not be restored after compaction. A test checks both.
- [ ] Compaction in a session that used no corrections gives no output, even when the project has no config.
- [ ] In a real Claude Code session with this plugin, the warning is visible to the operator on all three events and the skill still runs. One response carries both a warning and a correction. Record what was observed under `## Comments`.
- [ ] All offline checks pass under `/usr/bin/python3`.

## Comments

### This plugin in a real session

Observed on 2026-12-13 in the interactive terminal UI of Claude Code 2.1.346 on macOS, with Haiku 5.5. One session in a throwaway project loaded this plugin through `--plugin-dir`. The project had two skills, `alpha` and `beta`, each with a correction that asks for an extra word in the reply. `SessionStart` came from a real `/compact`.

| Event | State | What the operator sees | Correction |
| --- | --- | --- | --- |
| `UserPromptExpansion` | Session record is read-only | `UserPromptExpansion says: yobta-tutor: the correction may not be restored after compaction: session record could not be written: <path> (Permission denied)` | Applied: the reply had the extra word |
| `PreToolUse` | Session record is read-only | The same text after `PreToolUse:Skill says:` | Applied |
| `UserPromptExpansion` | `alpha.md` is empty | `UserPromptExpansion says: yobta-tutor: correction could not be read: <path> (it is empty)` | None sent |
| `PreToolUse` | `alpha.md` is empty | The same text after `PreToolUse:Skill says:` | None sent |
| `SessionStart` (`compact`) | Both skills were used, then `alpha.md` was emptied | `SessionStart:compact says: yobta-tutor: correction could not be read: <path of alpha.md> (it is empty)` | The one for `beta` was restored |

- The skill ran in all four skill calls, and compaction completed. With nothing broken, no warning appeared.
- On each of the three events, one response carried both a warning and a correction. The session transcript records them as separate entries.
- Asked after compaction, the model named the extra word from the restored correction and found no warning in its context.
- The terminal wraps a long warning over several rows. The warning itself has no line breaks.
- After `alpha.md` was emptied, `alpha` still wrote its extra word: the earlier correction was still in the conversation. The warning means that nothing was sent this time, not that earlier rules were withdrawn.

Two cases were checked only offline: several corrections that fail at once, and a broken config after compaction.
