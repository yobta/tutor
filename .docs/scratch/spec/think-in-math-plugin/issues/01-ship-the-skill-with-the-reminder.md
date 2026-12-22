# 01: Ship `think-in-math` in the plugin and remind after `Write` and `Edit`

**What to build:** A client installs `yobta-tutor` and gets `yobta-tutor:think-in-math`. In a project whose `tutor.json` lists `".md"` under `lintWithMath`, the model writes `docs/a.md` with `Write`, `Edit`, `MultiEdit` or `NotebookEdit`. Right after the call it reads a reminder to rethink that file. Without the key nothing happens. This repository runs the plugin's copy, and its old capsule with the Node and `sh` hooks is gone.

**Serves:** **R-SHIP**, **R-FILES**, **R-NOFRONTHOOKS**, **R-SKILLTEXT**, **R-ANYFILE**, **R-NOSOURCE**, **R-KEY**, **R-OFF**, **R-WHICH**, **R-MATCH**, **R-REMIND**, **R-PATH**, **R-ONCE**, **R-NOFILTER**, **R-CORRECTIONS**, **R-OWN**, **R-STRATEGY** and **R-NONODE** in the [spec](../spec.md). It also serves **R-WATCH**, **R-WRITTEN**, **R-NOBLOCK**, **R-TIME** and **R-WARN** for the tools that name their file.

**Interface:**
- the skill name `yobta-tutor:think-in-math`;
- the key `lintWithMath` of `tutor.json`;
- the text of the reminder;
- the descriptions in both manifests.

**Blocked by:** None (can start immediately). The prototype (AC-PROTO) is done.

**Status:** ready-for-agent

## Acceptance criteria

- [x] **AC-NOFRONTHOOKS:** The frontmatter of the shipped `SKILL.md` has no `hooks` key.
- [x] **AC-SKILLTEXT:** The shipped `SKILL.md` names `lintWithMath` and says that without it no reminder arrives. It contains neither "Stop hook" nor "Codex". `RETHINK.md` takes named files of any extension and keeps `.md` for a rethink without named files.
- [x] **AC-NOSOURCE:** `git grep -i 'vf-skills' -- ':!.docs/scratch'` prints nothing. The spec and its tickets are left out, because the criterion itself quotes the name. They are deleted with the knowledge base update.
- [x] **AC-KEY:** In hook tests, `"lintWithMath": [".md", 1, "mdx", ".mdx"]` gives a reminder for `a.md` and `b.mdx`, and none for `c.MD` or `d.txt`. `[]` gives none.
- [x] **AC-OFF:** In hook tests, a `Write` of `a.md` gives the model nothing and the operator no line in each of these cases: no config, a config that is not JSON, `{}`, `"lintWithMath": true` and `"lintWithMath": ".md"`.
- [x] **AC-WHICH:** In hook tests, a file in another worktree of the same repository follows that worktree's config. A file in an unrelated repository gets no reminder, though the session's config sets the key.
- [x] **AC-REMIND:** In a hook test, the model reads exactly the text quoted below, with `docs/a.md` for a file in the session's directory and the absolute path for a file in another worktree. The operator sees nothing.
- [x] **AC-ONCE:** In a hook test, a second `Write` of `a.md` in the same prompt gives no reminder. The same `Write` after a new prompt of the operator does give one, and after a task notification it gives none. In a sub-agent, a file that the main conversation was already reminded of gets its own reminder.
- [x] **AC-CORRECTIONS:** All hook tests that exist before this work pass unchanged.
- [x] **AC-STRATEGY:** `.docs/agents/branching-strategy.md` lacks the removed line and is otherwise unchanged.
- [x] **AC-NONODE:** `.tool-versions` contains no `nodejs` line. `git ls-files '*.mjs' '*.js'` prints nothing.
- [x] In hook tests, these give a reminder for a listed file:
  - a finished `Write`, `Edit`, `MultiEdit` and `NotebookEdit`;
  - a `Write` inside a sub-agent.

  A denied call gives none, and a `Write` that ended with an error gives none. This is the part of AC-WATCH that needs no `Bash`. Ticket 02 checks the whole criterion.
- [x] In hook tests with a failing Git while the config is looked up and with an error thrown inside the hook after it has read the key, a `Write` runs exactly once and returns its own result unchanged. The failing Git gives no line. The error gives one `yobta-tutor:` line for the session. This is the part of AC-NOBLOCK and AC-WARN that needs no `Bash`. Ticket 02 checks both whole.
- [x] `claude plugin validate --strict .` and `claude plugin validate --strict plugins/yobta-tutor` pass, and the hook tests pass.
- [x] In a live session in this repository, a `Write` of a Markdown file brings the reminder, and the skill list contains `yobta-tutor:think-in-math`. Ticket 06 repeats this as AC-OWN with the finished plugin.

## The reminder

From the spec (R-REMIND), with the files separated by spaces:

```
You have just written <files>. Before you end this turn, call the Skill tool: yobta-tutor:think-in-math with --rethink and these files. Skip it only if this write was itself the fix from a rethink. The hook started this rethink: write only the files the command of this turn lets you write, and give the proposed text for the rest.
```

`RETHINK.md` recognises a rethink that the hook started by the last sentence. Keep it word for word.

## Conditions and limits

- **One change.** The move of the skill, the deletion of the old capsule and the working reminder land together, so that no state of the branch has two reminders or none.
- **What ships:** `SKILL.md`, `EXAMPLES.md` and `rethink/RETHINK.md`. Delete these:
  - the capsule's `.claude-plugin/`, `hooks/` and `agents/`;
  - `rethink/rethink-written-md.mjs`, `rethink/transcript.mjs`, `rethink/with-runtimes.sh` and `rethink/codex-hooks.json`;
  - the frontmatter `hooks`.
- **Skill text.** In the Rethink section of `SKILL.md`:
  - remove the sentences about the Stop hook, about Codex and about a duty in a harness without hooks;
  - state that the plugin's hook reminds the model after it writes a file whose extension `lintWithMath` lists, and that without the key no reminder arrives.

  Everything else about how the skill models, translates and rethinks stays as it is.
- **The key.**
  - Only an array turns the reminder on.
  - An element counts if it is a string that starts with a dot. It matches the end of a file name, case included.
  - Other elements are skipped silently.
  - `corrections` and the rule that ignores unknown keys stay as they are.
- **Which config.** Run the existing search from the directory of the written file. Exception: if that checkout belongs to another repository than the one the session was started in, the file gets no reminder.
- **Silence.** No config, a broken config, a missing key, a value that is not an array and a fault while the config is looked up all give no reminder and no line.
- **Once per prompt.**
  - Each agent keeps a list of the files it was reminded of, in the mod's memory and not on disk.
  - Only a prompt of the operator clears the main conversation's list. That is a prompt with origin `composer`, `bridge` or `sdk`. A task notification raises `prompt.submit` too, with origin `task-notification` (P-PROMPT), and does not clear it.
  - A sub-agent's list lives as long as the sub-agent.
- **No other filter.** The hook skips no generated page, resolved spec or ignored file that `Write` names. The skill's own History rule decides.
- **Never costs a call.**
  - The hook runs the tool first and adds the reminder to its result.
  - A denied call, and a call of these tools that ended with an error, get nothing.
  - The look for the config and the files stops after five seconds.
  - After the key has been read, a fault shows one `yobta-tutor:` line per session. The line never quotes a file, and the model does not get it.
- **Facts from the prototype** (commit `3b07c6a`, Claude Code 2.1.354):
  - P-CONTEXT: a `context` on the result reaches the model.
  - P-SUBAGENT: `agentId` is set in a sub-agent. A sub-agent with its own worktree has that worktree as `$.session.cwd()`.
  - P-MULTIEDIT: a matcher that names `MultiEdit` works, though 2.1.354 has no such tool.
- **The README** describes:
  - the second skill;
  - `lintWithMath`, which is off without the key;
  - that `corrections` is no longer the only setting.

  Ticket 02 adds the limits for `Bash`.
- **Not here:** writes through `Bash` are ticket 02. Setup is ticket 03. Evals are tickets 04 and 05.
- **Unchanged:** the delivery of corrections, its warnings and tests, the bundled practices and branching strategies, the plugin's and the setup skill's names.
- **Prohibited:** blocking the end of a turn, any script or runtime besides Git, any file for Codex, and naming another repository as the skill's source.
- **A-GUARD** (assumption): the built-in guard on Team and Enterprise plans leaves `tool.call` running.

## Config edits

The operator approved these exact texts (D18).

`.docs/.yobta/tutor.json`, whole:

```json
{
  "corrections": "plugins/yobta-tutor/skills/setup-tutor-yobta/practices",
  "lintWithMath": [".md"]
}
```

Removed from `.docs/agents/branching-strategy.md`:

```markdown
- After writing Markdown in a worktree, call `think-in-math` with `--rethink` and the files. Its reminder does not look inside worktrees.
```

Removed from `.tool-versions`:

```
nodejs 26.12.0
```

The `description` of the plugin's manifest:

```json
"description": "Set up and apply project-specific instructions for installed Claude Code skills, and think in math before writing."
```

The `description` of the plugin's entry in the marketplace manifest:

```json
"description": "Adapt installed skills to a project's workflow with per-skill corrections, and think in math before writing."
```

## Comments

Inconsistencies settled during the implementation:

- **One change.** The reminder in the mod came in its own commit, before the move. That commit leaves the key out of this repository's config, so the mod stays silent here and the old capsule still reminds. The next commit moves the skill, deletes the capsule and sets the key. No commit of the branch has two reminders or none.
- **The matcher.** The mod names the four tools by a pattern built from the one table of the tools and their path arguments, which the hook tests import too. The tool names of Claude Code 2.1.354 lack `MultiEdit`, so a list of names failed `claude plugin validate --strict` with a type error, and the validator shows the built pattern as `tool=?`.
- **`RETHINK.md`.** It said that the hook says it started a rethink "in the reason it gives". A reason belonged to the deleted Stop hook, so the sentence now says "in the reminder it gives". The last sentence of the reminder, by which a rethink is recognised, is unchanged.
- **The description of the skill** still speaks of rethinking written .md files. Under `RETHINK.md`, a rethink of named files takes any extension. The description was left alone, because a change of it requires the evals about when the skill starts, and those come with tickets 04 and 05.
- **A relative path.** `Write`, `Edit`, `MultiEdit` and `NotebookEdit` take absolute paths. A call with any other path gets no reminder and no line.
- **The time limit.** If it runs out before the key is read, the call gets neither a reminder nor a line, as for any fault while the config is looked up. After the key it gives the one line of the session. A file whose look ran out is not counted as reminded, so its next write brings the reminder.
- **A sub-agent's list** stays in memory until Claude Code unloads the mod, which is at least as long as the sub-agent runs.
- **The stand-in** in `tests/project.ts` answers a tool other than `Skill` with `file ran` or `file failed`. It can also refuse a call. The answers for `Skill` are as before, so the existing tests are unchanged.
- **The live check** ran `claude -p` with `--plugin-dir plugins/yobta-tutor` in this ticket's worktree, Claude Code 2.1.354. The `Write` of `docs-live-check.md` brought the reminder word for word, and the skill list had `yobta-tutor:think-in-math`. It also had a plain `think-in-math`, read from `.claude/skills/` of the main checkout above the worktree. That copy goes once this work is merged into `main`.
