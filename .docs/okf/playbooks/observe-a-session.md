---
type: Playbook
title: Watch what reaches the model
description: How to run a disposable session with a checkout of the plugin and read in its output and transcript which corrections and warnings arrived.
tags: [testing, troubleshooting, hooks]
generated: { by: claude-code/claude-opus-5-6, at: "2026-12-23T10:40:36Z" }
sources:
  - id: prototype
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/01-prototype-the-mod.md
    title: Prototype of the mod
    last_modified: "2026-12-14T17:45:29Z"
  - id: delivery
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/02-mod-delivers-corrections.md
    title: Ticket on delivery
    last_modified: "2026-12-14T17:52:12Z"
  - id: faults
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/03-faults-never-cost-a-skill.md
    title: Ticket on faults
    last_modified: "2026-12-14T18:01:06Z"
  - id: first-evals
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/05-setup-writes-the-new-config.md
    title: Ticket on the config and the first evals
    last_modified: "2026-12-14T18:14:08Z"
  - id: check-ticket
    resource: https://github.com/yobta/tutor/blob/a74fabf3d3305b78132a8b0750a2787436a1a65b/.docs/scratch/spec/setup-finishes-the-job/issues/05-check-delivery-and-report.md
    title: Ticket on the delivery check
    last_modified: "2026-12-22T17:45:27Z"
---

# When

Use this to [find out why a correction has no effect](diagnose-missing-correction.md), or before a change to the [hook](../runtime/injection-hook.md) that relies on behavior of Claude Code nobody has seen yet. No ordinary change needs it: the [checks](run-checks.md) are enough.

# Steps

Run this in the root of a checkout of Tutor. The project is disposable, and the made-up word stands only in the correction:

```sh
plugin=$PWD/plugins/yobta-tutor
project=$(mktemp -d)
cd "$project" && git init -q
mkdir -p .claude/skills/hello .yobta/tutor
printf -- '---\nname: hello\ndescription: Greets the user.\n---\n\nGreet the user in one line.\n' > .claude/skills/hello/SKILL.md
echo '{}' > .yobta/tutor.json
echo 'End the greeting with the word marzipan.' > .yobta/tutor/hello.md
claude -p /hello --model claude-haiku-4-5 --setting-sources project --plugin-dir "$plugin" \
  --output-format stream-json --verbose > session.jsonl
```

| Look for | Where | Meaning |
| --- | --- | --- |
| The made-up word in `result` | Last row of `session.jsonl` | The model follows the correction. |
| A row with the subtype `ui_log` and the plugin `yobta-tutor` | `session.jsonl` | A warning. Its text is without the prefix `yobta-tutor:`. |
| `hook_additional_context` | Transcript | A correction that arrived with a typed command or a Skill call, in full |
| `plugin_note` | Transcript | A correction sent after compaction. With `heldContent` it still waits for the next prompt, and with `sentAs` it was sent. |

The transcript is `~/.claude/projects/<project>/<session>.jsonl`, with the `session_id` from the output. Its rows `api-request` and `api-request-blob` hold every request: `tail` lists the hashes of the messages in the order sent, and `keep` counts those reused from the previous request.[^prototype] After a compaction, read the transcript and not only the reply, because the summary may contain the word too.

# Watch out for

- **In this repository, use `--setting-sources project`.** With `local`, Claude Code records the installed plugin for the worktree in `~/.claude/plugins/installed_plugins.json`.[^delivery] The copy given with `--plugin-dir` replaces the installed one.[^delivery] A vendor plugin needs a `--plugin-dir` of its own.
- **`--tools ""` leaves the tools of MCP servers in the session.** Add `--strict-mcp-config` for one without any tool.[^check-ticket]
- **`/compact`** works in an interactive session, in `claude -p` with several prompts through `--input-format stream-json`, and as `claude -p --resume <session> /compact`. Only in the last way does the process end before the corrections are sent.[^prototype]
- **Writing to `.claude`:** Claude Code protects this directory. `claude -p` refuses the write even with a matching `--allowedTools`, because nobody can answer the question. With `--permission-mode auto` it worked.[^first-evals]
- **How Claude Code words an error** can be seen with a throwaway mod that makes the call and drops the prompt, so that no model is asked.[^faults]

Seen with Claude Code 2.1.346.

[^prototype]: Prototype of the mod
[^delivery]: Ticket on delivery
[^faults]: Ticket on faults
[^first-evals]: Ticket on the config and the first evals
[^check-ticket]: Ticket on the delivery check
