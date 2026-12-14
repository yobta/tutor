# 04: Bring back the rules of the current command after compaction

**What to build:** The conversation is compacted in the middle of a long task, and the model again has the rules of the command the operator called last and of the skills called since then. Each comes as its own complete message. Rules of earlier commands stay out.

**Serves:** **R-RESTORE** and **R-SEPARATE** in the [spec](../spec.md), and **R-WARN** for faults after compaction.

**Interface:** none that a client configures.

**Blocked by:** 02 (needs the mod that delivers corrections), 03 (needs the warnings and the checks on what may be read, which apply to restoring too)

**Status:** resolved

## Acceptance criteria

- [x] **AC-SEPARATE:** In a hook test, four corrections with more than 10,000 characters in total come back after compaction as four messages, each identical to its file. The skill's text is unchanged.
- [x] **AC-RESTORE:** In hook tests, the corrections named here are sent after compaction, and no others:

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

- [x] **AC-WARN, after compaction:** In a hook test, two unreadable corrections after compaction give one line that starts with `yobta-tutor:` and names both. The readable ones are still sent.
- [x] **AC-PLANS:** The README states that corrections do not return after compaction on Team and Enterprise plans and on machines with managed settings.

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

## Comments

Checked on 2026-12-14 with Claude Code 2.1.346. 102 hook tests pass, and the plugin passes `claude plugin validate --strict`. The new tests are in `tests/compaction.test.ts`.

### Live session

A headless session with `claude-opus-5-5` ran in this ticket's worktree, with the vendor plugin `mattpocock-skills` 1.3.1. The operator's turn was `/mattpocock-skills:implement`, and the model then called `mattpocock-skills:code-review`.

| Step | Seen |
| --- | --- |
| `/compact`, and again without a prompt between | Each compaction added one message per skill, with the complete text of its practice. The next request carried all four, and the model quoted the first bullet of both practices. |
| The session resumed in a new process with `claude-haiku-4-5`, a prompt, then `/compact` | The session kept its ID. Both corrections came back, once each. |
| `/mattpocock-skills:grilling` | The stored list held only this skill. |

### What `prompt.submit` reports

Seen with a throwaway mod:

| Typed | Event |
| --- | --- |
| `/compact`, `/model`, `/cost`, `/context` | None |
| `/init`, `/security-review`, `/simplify` | `e.command` with the name. `$.command.list()` gives the source `builtin` for all three. |
| A project command or a plugin's skill | `e.command` with the name, source `user` or `plugin` |
| `/foo-bar`, which does not exist, and `/apps/web:deploy` | A plain prompt without `e.command` |
| A skill command during a running turn | None until that turn ends. The event then comes with the start of the command's own turn and without `turnId`, so the list changes at the right moment. |

`e.origin.kind` was `composer` in the terminal and `sdk` with `claude -p`.

### Settled here

- **Built-in commands.** Claude Code does not tell its own commands, such as `/init`, from the skills it ships, such as `/simplify`. The hook treats them alike: without a correction they leave the list as it is, and with one they start it anew. R-RESTORE would have `/simplify` start it anew in both cases, but then `/init` would do so too.
- **Who typed it.** Only a command from the terminal, from Remote Control or from `claude -p` and the SDK starts the list anew. One that a schedule or another plugin sends joins the list like a call by the model.
- **A command that another hook stops** does not change the list.
- **Where the list is.** `$.store` has one entry per session: the session ID and the names of the skills. Claude Code writes it to `~/.claude/plugins/store/`. Names without a correction are stored too, so a correction written later in the session also comes back.
- **Old sessions.** The entries of the last 1,000 sessions stay. When a new one is added, the oldest goes.
- **Writing at the same time.** The hook makes its changes one after another, so parallel Skill calls do not overwrite each other. Each session writes only its own entry. Four processes with 30 writes each into one store lost none, at 1 to 3 ms per write.
- **No delay.** A skill does not wait for the store. Only a compaction waits for changes that are still under way. If the store fails, the correction of the skill is still delivered, and the operator sees `the correction may not be restored after compaction: the list of used skills could not be stored`.
- **Two skills with the same text**, for example through a symlink, bring it back once.

### Known limits

- After two `/compact` in a row without a prompt between them, the model gets each correction twice, because the messages of the first are still waiting. The copies are equal, so this costs only tokens.
- `/rewind` does not rewind the list, and a forked session starts with an empty one. Both follow from the store and were not tried.
- **Not verified on 2.1.299.** Every call that this ticket adds is in the types of that release: `$.store.get`, `set`, `delete` and `keys`, `$.session.id`, `$.session.append`, `$.command.list` and `session.compact`.
