# 04: Bring back the rules of the current command after compaction

**What to build:** The conversation is compacted in the middle of a long task, and the model again has the rules of the command the operator called last and of the skills called since then. Each comes as its own complete message. Rules of earlier commands stay out.

**Serves:** **R-RESTORE** and **R-SEPARATE** in the [spec](../spec.md), and **R-WARN** for faults after compaction.

**Interface:** none that a client configures.

**Blocked by:** 02 (needs the mod that delivers corrections), 03 (needs the warnings and the checks on what may be read, which apply to restoring too)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **AC-SEPARATE:** In a hook test, four corrections with more than 10,000 characters in total come back after compaction as four messages, each identical to its file. The skill's text is unchanged.
- [ ] **AC-RESTORE:** In hook tests, the corrections named here are sent after compaction, and no others:

  | Before compaction | Sent |
  | --- | --- |
  | Operator types `/implement`; the model calls `tdd` and `code-review` | `implement` and `code-review`; `tdd` has no correction |
  | Operator types `/to-spec`, then `/to-tickets` | `to-tickets` |
  | Operator types `/implement`, then a skill without a correction | None |
  | Operator types no command; the model calls `grilling` twice | `grilling`, once |
  | Operator types `/implement`, then `/compact` | `implement` |
  | Operator types `/implement`; a sub-agent calls `code-review` | `implement` |
  | Operator types `/implement`; the session is resumed | `implement` |
  | Operator types `/implement`; its correction is deleted | None, without a warning |

- [ ] **AC-WARN, after compaction:** In a hook test, two unreadable corrections after compaction give one line that starts with `yobta-tutor:` and names both. The readable ones are still sent.
- [ ] **AC-PLANS:** The README states that corrections do not return after compaction on Team and Enterprise plans and on machines with managed settings.

## Conditions and limits

- The text sent is the one in the file at that moment, not the one sent earlier.
- A compaction computed ahead of time installs nothing, so it must not send anything either.
- **Exception:** on Team and Enterprise plans and on machines with managed settings, Claude Code does not pass the compaction event to installed mods. Do not build a way around this.
- Restoring inside a sub-agent's own conversation is out of scope.
- If the plugin no longer keeps a record of sessions on disk, the warning about that record goes away, in the README too.
- The skill must run even if restoring fails.
- Hook tests stay outside the plugin's directory. No Python and no dependency.

## How to verify

The hook tests cover the list. Whether the messages reach the model after a real `/compact` was shown in ticket 01. Repeat that once with the finished mod, with `/mattpocock-skills:implement` followed by `code-review`, and record it under `## Comments`.
