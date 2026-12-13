---
type: Playbook
title: Find out why a correction has no effect
description: Steps to tell a correction that never arrives from one the model does not follow.
tags: [troubleshooting, hooks]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T17:21:47Z" }
sources:
  - id: inject
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/hooks/inject.py
    title: Hook implementation
    last_modified: "2026-12-13T16:40:32Z"
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/README.md
    title: Tutor README
    last_modified: "2026-12-13T16:40:32Z"
  - id: evaluation
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/skills/tutor-setup/evaluation.md
    title: Comparison procedure
    last_modified: "2026-12-13T16:40:32Z"
---

# Trigger

A skill behaves as if its [project correction](../setup/project-correction.md) did not exist. The [injection hook](../runtime/injection-hook.md) stays silent when a binding or a file is missing, so check each link in the chain.

# Steps

1. Check that the plugin is enabled for this project. After installing it, restart Claude Code or run `/reload-plugins`.[^readme]
2. Run `/tutor:tutor-setup` and ask it to list the current bindings without changing anything. The skill name must match exactly, including the plugin prefix, and the path must point to an existing file. See [skill bindings](../runtime/skill-bindings.md) for accepted paths.
3. If the list is empty in a project that had corrections, the checkout was probably moved or freshly cloned. Ask setup to bind the existing files again.[^readme]
4. Check that the session works in the project it was started in. The hook returns nothing for an unrelated or nested repository. In a linked worktree, the correction file must exist in that worktree.[^inject]
5. Send the hook an event by hand, as shown below. An error from the shell or from Python means that the hook cannot start; it needs Python 3.9 or newer.[^readme] If the text comes back and the plugin is enabled, the correction reaches the skill, and the question becomes whether the model follows it. Use the comparison procedure for that.[^evaluation]

# Examples

This runs the hook from a checkout of Tutor against a throwaway project and leaves real plugin data alone:

```sh
project=$(mktemp -d)
data=$(mktemp -d)
echo "Answer in one line." > "$project/okf.md"
sh plugins/tutor/hooks/run.sh "$data" "$project" bind okf-skills:okf okf.md
printf '{"hook_event_name":"PreToolUse","tool_name":"Skill","tool_input":{"skill":"okf-skills:okf"},"cwd":"%s","session_id":"trial"}' "$project" |
  CLAUDE_PLUGIN_DATA="$data" CLAUDE_PROJECT_DIR="$project" sh plugins/tutor/hooks/run.sh
```

It prints the binding, then the context Claude Code would receive:

```json
{"okf-skills:okf": "okf.md"}
{"hookSpecificOutput": {"hookEventName": "PreToolUse", "additionalContext": "Answer in one line.\n"}}
```

To test a real project, use its path and its plugin data directory instead. Keep a made-up `session_id`, because the hook adds the skill to that session's [record](../runtime/session-records.md).[^inject]

[^inject]: Hook implementation
[^readme]: Tutor README
[^evaluation]: Comparison procedure
