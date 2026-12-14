---
type: Playbook
title: Find out why a correction has no effect
description: Steps to tell a correction that never arrives from one the model does not follow.
tags: [troubleshooting, hooks]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T12:50:03Z" }
sources:
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-13T19:03:47Z"
  - id: inject
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/inject.py
    title: Hook implementation
    last_modified: "2026-12-13T19:05:24Z"
  - id: sessions-seen
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/project-config/issues/02-harmless-hook.md
    title: Observed hook warnings
    last_modified: "2026-12-13T19:07:52Z"
  - id: evaluation
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/skills/setup-tutor-yobta/evaluation.md
    title: Comparison procedure
    last_modified: "2026-12-13T18:11:01Z"
---

# Trigger

A skill behaves as if its [project correction](../setup/project-correction.md) did not exist.

# Steps

1. Look for a line that contains `yobta-tutor:` on the screen. Claude Code puts the name of the event in front of it, as in `PreToolUse:Skill says: yobta-tutor: …`.[^sessions-seen] The line names the problem and, where one is at fault, the file or directory to fix; the [injection hook](../runtime/injection-hook.md) lists every warning. A warning that the hook could not run usually means that Python is missing, older than 3.9 or failing.[^readme]
2. With no warning, check that the plugin is enabled for this project. After installing it, restart Claude Code or run `/reload-plugins`.[^readme]
3. Check the file's path. The hook is silent when the configured directory holds no file for the skill, so a misplaced file looks like no correction. The path must follow from the exact skill name, including the plugin prefix and the case. See [project config](../runtime/project-config.md).
4. Check that the session works in the project it was started in. The hook is silent in an unrelated or nested repository. In a linked worktree, the config and the correction must exist in that worktree.[^inject]
5. Send the hook an event by hand, as shown below. If nothing comes back at all, even with the config removed, the launcher is probably missing: reinstall the plugin. If the text comes back and the plugin is enabled, the correction reaches the skill, and the question becomes whether the model follows it. Use the comparison procedure for that.[^evaluation]

# Examples

This runs the hook from a checkout of Tutor against a throwaway project and leaves real plugin data alone:

```sh
project=$(mktemp -d)
data=$(mktemp -d)
mkdir "$project/rules" "$project/rules/okf-skills"
echo 'corrections = "rules"' > "$project/yobta-tutor.toml"
echo "Answer in one line." > "$project/rules/okf-skills/okf.md"
printf '{"hook_event_name":"PreToolUse","tool_name":"Skill","tool_input":{"skill":"okf-skills:okf"},"cwd":"%s","session_id":"trial"}' "$project" |
  CLAUDE_PLUGIN_DATA="$data" CLAUDE_PROJECT_DIR="$project" sh plugins/yobta-tutor/hooks/run.sh
```

It prints what Claude Code would receive:

```json
{"hookSpecificOutput": {"hookEventName": "PreToolUse", "additionalContext": "Answer in one line.\n"}}
```

To test a real project, use its path and its plugin data directory instead. Keep a made-up `session_id`, because the hook adds the skill to that session's [record](../runtime/session-records.md).[^inject]

[^readme]: Plugin README
[^inject]: Hook implementation
[^sessions-seen]: Observed hook warnings
[^evaluation]: Comparison procedure
