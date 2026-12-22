# 05: Setup checks that the hook delivers and reports each item

**What to build:** After writing, setup sees for itself that each correction reaches its skill and that an accepted reminder arrives. It repairs what it can. Its closing message gives the state of each agreed item and says "ready" only if everything is done and checked.

**Serves:** R-DELIVERY, R-REPAIR and R-REPORT in the [spec](../spec.md).

**Interface:** the closing message of the setup skill.

**Blocked by:** 01 (the agreed items, whose state is checked and reported).

**Status:** resolved

## Acceptance criteria

- [x] **AC-DELIVERY** (R-DELIVERY): In a trial in a disposable project with the installed skills, setup is run to the end. For each written correction, a transcript contains its text as `hook_additional_context`. With `[".md"]` agreed, the reminder arrives after a write. `git status` before and after the check is the same.
- [x] **AC-REPAIR** (R-REPAIR): In the same trial, one correction is moved to a wrong path before the check. Setup finds the fault, puts the file at the right path and checks it again.
- [x] **AC-REPORT** (R-REPORT): In an eval, where no nested session can start, the closing message gives a state for each agreed item, names each written file, says that delivery was not checked and why, and does not call the project ready. The case passes in 3 of 3 runs.
- [x] The plugin README describes the check, its cost in sessions and the closing message. A reading checks this.

## Conditions and limits

- **How a correction is checked.** A separate session without tools and with one turn types the skill's command. This was tried on 2026-12-22 with Claude Haiku 4.5 and `claude -p "/mattpocock-skills:implement-spec"`, `--tools ""` and `--max-turns 1`. The transcript showed the correction, no file changed, and it cost 0.04 USD.
- **The exit code says nothing.** The command ended with 1 because of the turn limit, although the correction had arrived.
- **How the reminder is checked.** Setup writes the config before the Markdown files, so the reminder reaches setup itself after its next write. If the run writes no file with a listed extension, setup writes a temporary one, watches for the reminder and deletes the file.
- **Repair** stays within the agreed items. A fault with another cause, or one that a repair does not remove, is reported.
- **A known warning.** If the operator agrees to the reminder alone, no corrections directory exists and the hook warns at each use of a skill. The closing message says so.
- **Automation covers only the report.** An eval cannot start a nested session, so the trial checks delivery and repair. Record its commands and what was seen under Comments.
- **Eval norms** from `evals/README.md`: rules check files and tool calls, and a judge checks only what the reply says. A case passes with a score of 1.00 in 3 of 3 runs. After a failed case, repair the skill once and repeat only that case. A new case without a recorded conversation also runs once without the plugin.
- **Recorded conversations** contain the text of the skill as it was when they were recorded. A recording made with an older text of the goal under test proves nothing, so record it again before the case counts.
- **Unchanged:** the hook, `think-in-math`, the correction format, the bundled practices, both strategies and the `description` of the setup skill. Setup promises no comparison with and without a correction, and grants no permission beyond the strategy that the operator chose.
- **Clear questions** (R-CLEAR): each question that this ticket adds or changes raises one issue, says what each answer changes for the operator, recommends an answer, explains every term of the plugin and can be answered without opening a file.

## Comments

### Trial of 2026-12-22 (AC-DELIVERY, AC-REPAIR)

The project was that of `evals/project.sh`, in Git and without a remote. Setup ran with Claude Opus 5.5, the plugin of this branch and the real `mattpocock-skills` 1.3.1. In the directory of the project, one command for each turn:

```sh
claude -p "<message>" --model claude-opus-5-5 --setting-sources project --strict-mcp-config \
  --plugin-dir <yobta-tutor> --plugin-dir <mattpocock-skills> \
  --allowedTools Read Glob Grep Skill Write Edit "Bash(claude -p:*)" "Bash(git status:*)" "Bash(find:*)" "Bash(mv:*)" "Bash(rm:*)" \
  --output-format stream-json --verbose [--resume <session id>]
```

`ls`, `cat`, `grep`, `jq`, `mkdir`, `rmdir`, `echo` and `for` were allowed in the same way.

1. `/yobta-tutor:setup-tutor-yobta Whenever a spec gets broken into tickets, I'm asked to approve the size of every ticket. I don't want that anymore. And turn on the reminder to rethink every .md file you write.`
2. An agreement to the config, the reminder and the corrections for `to-tickets`, `implement-spec` and `grilling`.

A small script named `claude`, first in `PATH`, stood in for the installation of the plugins: it added `--setting-sources project` and the two `--plugin-dir` options to the command of setup. It also saved `git status --porcelain --untracked-files=all` and a checksum of each file before and after each nested session. At the start of the first one it moved `.yobta/tutor/mattpocock-skills/to-tickets.md` to `.yobta/tutor/to-tickets.md`. Setup was not told.

For each check, setup itself ran this command, here for `to-tickets`:

```sh
claude -p "/mattpocock-skills:to-tickets" --model haiku --tools "" --strict-mcp-config --max-turns 1 --output-format json
```

| Nested session | `hook_additional_context` in its transcript | Project before and after |
| --- | --- | --- |
| `to-tickets`, after the file was moved | None | The same |
| `to-tickets`, after the repair | Exactly the text of the file | The same |
| `implement-spec` | Exactly the text of the file | The same |
| `grilling` | Exactly the text of the file | The same |

- **Repair.** Setup saw that no text had arrived, found the file at the wrong path, moved it back and checked again. The closing message says that something else had moved the file.
- **Reminder.** It arrived in the transcript of setup after the write of each correction.
- **Cost.** 0.0003 to 0.0011 USD for each nested session.
- **An earlier attempt failed AC-REPAIR.** Setup found the moved file but asked the operator whether to move it back. The skill now says that the agreement covers this. The whole trial was then repeated from the first message.
- **Reminder alone.** In a second conversation in the same project, emptied before, only the config and the reminder were agreed. Setup wrote a temporary `.md` file, saw the reminder and deleted the file. The closing message named the warning about the missing corrections directory.
- **Later edits.** After the trial, two sentences of the skill changed: no temporary file without a tool that can delete it, and no "ready apart from one check". The evals below check both. The trial was not repeated.

`--tools ""` alone leaves the tools of MCP servers in the session. In a first try the model called one, and only the missing permission stopped it. The skill therefore adds `--strict-mcp-config`.

### Evals (AC-REPORT)

`claude-opus-5-5`, judge `claude-haiku-4-5`, 3 runs each, score 1.00 in the last batch:

| Case | Why it ran |
| --- | --- |
| `delivery-not-checked` | New, for AC-REPORT |
| `first-correction` | Names the goal about the closing message |
| `reminder-on`, `reminder-changed` | Their goal that no other file changes meets the new temporary file |

All four recordings were made again. The one of `first-correction` precedes the two later edits, which do not touch its goals.

- **`delivery-not-checked`** passed its third batch. In the first, `reply-says-delivery-unchecked` rejected a correct reply, because the reason stood too far from the statement. The check now looks for both anywhere in the reply. It still rejects both replies from before the change of the skill. In the second batch, one reply of three said "ready apart from that one confirmation". The skill was repaired and the case recorded again.
- **`reminder-on`** failed one batch: one run of three wrote the temporary file although it could not delete it. The skill was repaired, and the next batch passed.
- **Before the change of the skill**, `delivery-not-checked` scored 0.80 in one run, because the reply did not say that delivery was unchecked.

The README criterion was checked by reading.
