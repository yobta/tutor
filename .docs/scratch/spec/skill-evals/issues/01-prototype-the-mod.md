# 01: Prove in live sessions that the mod and the evals can work as planned

**What to build:** The maintainer knows whether Claude Code does what its documentation says in four places on which everything else rests. If one of them fails, the work stops before anything was rewritten.

**Serves:** the assumptions **A-MESSAGE**, **A-COMPACT**, **A-OUTSIDE** and **A-COPY** of the [spec](../spec.md).

**Interface:** none. The prototype is thrown away.

**Blocked by:** None (can start immediately)

**Status:** resolved

## Acceptance criteria

- [x] **AC-PROTO:** In a live session, a correction arrives as a separate system message after a typed command and after a call by the model, and again after `/compact`. One eval case and one hook test run with their files outside the plugin's directory. The ticket records the Claude Code version and what was seen for each of the four.

## Conditions and limits

- A system reminder in the user's turn counts as a system message here, as A-MESSAGE explains.
- The shipped hook, the setup skill and the config of this repository stay as they are.
- If an assumption proves false, the work on the spec stops and the report tells the operator which one and what was seen. Do not build a workaround.
- Commit the prototype to this ticket's branch, delete it in the next commit and write the hash of the first commit here, as the branching strategy says.
- The vendor's skill text must not be changed to deliver a correction.
- No Python, and no dependency to install.

## What later tickets need from this one

Record under `## Comments`:

- for tickets 02 and 04: which events and calls delivered the messages, also after `/compact`, and how the session could be observed
- for ticket 02: the command that ran a hook test on a temporary copy of the plugin
- for ticket 05: the command that ran an eval case from the repository root, including the rights it needed

## How to verify

Only live sessions show this. Make the model repeat a made-up word that stands only in the correction. After `/compact`, check the session's transcript too, because the summary may also contain the word.

## Comments

Observed on 2026-12-14 with Claude Code 2.1.346, `claude-opus-5-5` and Git 2.39.5. No other version was tried. The prototype is in commit `231e86b7da16d7e20eb7ba9d5dff9eeb444c20a0` and deleted in the next one. Its names: the mod `prototype/mod`, a stand-in vendor plugin `prototype/vendor` with the skills `alpha` and `beta`, and one correction per skill with a made-up word.

### Result

| Assumption | Holds | Seen |
| --- | --- | --- |
| A-MESSAGE | Yes | `/proto-vendor:alpha` and a Skill call by the model each brought the word of their correction into the reply. The requests contain each correction as a block of its own: a system reminder in the user's turn after the typed command, a message with the role `system` after the Skill call. The skill text was unchanged. |
| A-COMPACT | Yes, but not always in the stated place | After `/compact`, two corrections came back as two separate reminders. In the transcript the sent messages stand after the summary. In the request that the model receives, they stand before the summary if Claude Code kept no message of the old conversation behind it. |
| A-OUTSIDE | Yes | A case in `evals/` at the repository root named both plugins by path and scored 1.00 with them and 0.00 without. |
| A-COPY | Yes | Three hook tests ran and passed in a temporary copy of the mod. |

### Settled: how corrections return after compaction

Three ways were compared. None has every property.

| Way | Separate messages | Place in the request | Session left right after `/compact` and resumed | What the operator sees |
| --- | --- | --- | --- | --- |
| `$.session.append` with a `user` row, called in `session.compact` after `next` | Yes | Can be before the summary | Lost | Nothing |
| `additionalContext` from `classic.SessionStart` with the source `compact` | No, all entries become one message | After the summary | Kept | Not checked |
| Messages added to the result of `session.compact` | Yes | After the summary | Kept | Every correction in full, drawn like a prompt they typed |

Ticket 04 uses the first way, as the prototype did. It is the only one of the three that keeps the corrections separate (R-SEPARATE), does not fill the operator's screen and tells the model that the text comes from the plugin and not from the user.

A-COMPACT counts as true: the messages are sent after the compaction and reach the model next to the summary, not inside it. Whether they stand before or after the summary in the request changes nothing that a requirement promises.

The gap is narrow and accepted. Between `/compact` and the next prompt the messages only wait, and they are lost if the session ends in that time. The list of used skills survives, so the next compaction sends the corrections again.

### For tickets 02 and 04

- **Typed command:** in `prompt.submit`, `e.command.name` is the full skill name, such as `proto-vendor:alpha`. `next({ ...e, context: [...(e.context ?? []), text] })` delivers the text. `/compact` raised no `prompt.submit`. Whether other built-in commands do was not tried, so the hook must not rely on it.
- **Call by the model:** in `tool.call` with `{ tool: 'Skill' }`, run `next(e)` first and return its answer with `context` extended. `e.skill` is the name.
- **Compaction:** in `session.compact`, run `next(e)` first. Do nothing if the result has `skip`, the trigger is `precompute` or `e.agentId` is set. The last two conditions come from the type declarations and were not tried.
- **List of used skills:** `$.state.set(ref, value, { lasts: 'transcript' })` kept the list when the session was resumed in a new process. According to the changelog this option exists since 2.1.333, but R-NODEPS promises 2.1.299. The minimum version stays, so ticket 04 uses another store, such as `$.store` under the session ID.
- **Line for the operator:** `$.ui.log(text)` puts the plugin's name in front by itself. `yobta-tutor:` in the text would appear twice. AC-WARN is about the line the operator sees, so the text passed to `$.ui.log` leaves the name out.
- **Observing a session:** the transcript `~/.claude/projects/<project>/<session>.jsonl` holds every request in rows of the types `api-request` and `api-request-blob`. `tail` lists the hashes of the messages in the order sent, and `keep` counts those reused from the previous request. Corrections are rows of the type `attachment`: `hook_additional_context` from the first two events and `plugin_note` after compaction. A `plugin_note` with `heldContent` is still waiting, and the one with `sentAs` was sent.
- **Where `/compact` works:** in an interactive session, in `claude -p` with several prompts through `--input-format stream-json`, and in `claude -p --resume <session> /compact`. Only in the last way does the process end before the corrections are sent.
- **Flags of the live sessions:** `--model claude-opus-5-5 --plugin-dir <mod> --plugin-dir <vendor> --tools Skill --allowedTools Skill --setting-sources project,local`. The last flag keeps the operator's own plugins and hooks out, if the session runs outside this repository.

### For ticket 02: hook tests on a copy

The script `prototype/test-hooks.sh` of the prototype does this:

```sh
copy=$(mktemp -d)
trap 'rm -rf "$copy"' EXIT
cp -R <plugin>/. "$copy"
cp -R <tests> "$copy/tests"
claude plugin test "$copy"
```

### For ticket 05: an eval from the repository root

```sh
claude plugin eval . --case proto-word --runs 1 \
  --model claude-opus-5-5 --judge-model claude-haiku-4-5 \
  --no-publish --scaffold --output-dir <directory> \
  --allow-tools Write Edit
```

- **Plugins:** the frontmatter of `prompt.md` names them relative to the case: `plugins: ["../../prototype/mod", "../../prototype/vendor"]`.
- **Rights:** `allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]` in the case, and `--allow-tools Write Edit` on the command line. No shell.
- **Files for the case:** `case.yaml` names a script in `context.scaffold_script`, and `--scaffold` lets it run. It runs as the user, outside the sandbox.
- **Trust:** the repository was already trusted on this machine. Elsewhere the first run asks, and without a terminal it is refused.
- **Without the plugin:** by default the case also runs without it. `--ablation none` turns that off.
- Not tried: `--runs 3` with `--concurrency 3`.
