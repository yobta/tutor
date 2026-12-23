---
type: Playbook
title: Find out why a correction has no effect
description: Steps to tell a correction that never arrives from one the model does not follow.
tags: [troubleshooting, hooks]
generated: { by: claude-code/claude-opus-5-6, at: "2026-12-23T10:40:36Z" }
sources:
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-23T10:31:53Z"
  - id: hook
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/register.ts
    title: Hook implementation
    last_modified: "2026-12-14T18:48:15Z"
  - id: delivery
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/02-mod-delivers-corrections.md
    title: Ticket on delivery
    last_modified: "2026-12-14T17:52:12Z"
---

# Trigger

A skill behaves as if its [project correction](../setup/project-correction.md) did not exist.

# Steps

[Setup](../setup/setup-skill.md#after-the-agreement) checks the delivery of what it writes. These steps are for a correction that was written by hand, or that stopped working later.

1. Look for a line that starts with `yobta-tutor:` on the screen. It names the problem and, where one is at fault, the file or directory to fix. The [injection hook](../runtime/injection-hook.md#warnings) lists every line.
2. With no such line, check that the plugin is enabled for this project. After installing it, restart Claude Code or run `/reload-plugins`.[^readme] Check with `claude --version` that Claude Code is 2.1.299 or newer. A version before 2.1.323 ignores the requirement in the plugin's manifest and does not say so.[^delivery]
3. Check the correction's path. The hook is silent when the corrections directory holds no file for the skill, so a misplaced file looks like no correction. The path must follow from the exact skill name, including the plugin prefix and the case.
4. Check which [config](../runtime/project-config.md#how-it-is-found) counts. Another one closer to the root may win, and one that Git ignores is not found.
5. Check that the session works in the project it was started in. The hook is silent in an unrelated or nested repository. In a linked worktree, the config and the correction must exist in that worktree.[^hook]
6. If the correction is missing only after compaction, see [what does not come back](../runtime/session-records.md#what-does-not-come-back).
7. Find the correction in the session's transcript, as [Watch what reaches the model](observe-a-session.md) describes. If its text is there, it reached the model, which does not follow it: make the wording clearer. If it is not there, run the example on that page, which separates a problem of the project from one of the plugin.

If the rules arrive twice, another hook of the project delivers them too. Run setup, which proposes to remove it.[^readme]

The typed command of a skill that runs as a fork gets no correction.[^readme]

[^readme]: Plugin README
[^hook]: Hook implementation
[^delivery]: Ticket on delivery
