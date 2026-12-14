---
type: Data Store
title: Session records
description: List of corrected skills a session has used, kept so their corrections can be restored after compaction.
tags: [runtime, storage]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T12:50:03Z" }
sources:
  - id: inject
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/inject.py
    title: Hook implementation
    last_modified: "2026-12-13T19:05:24Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T18:40:28Z"
  - id: checks
    resource: https://github.com/yobta/tutor/blob/main/tests/verify.py
    title: Offline checks
    last_modified: "2026-12-14T12:44:13Z"
---

# Overview

Compaction can drop corrections that were injected earlier in a conversation. The [injection hook](injection-hook.md) therefore records each corrected skill a session uses and supplies those corrections again after compaction.[^inject]

# Schema

Each record is a text file at `sessions/<key>` under the plugin data directory. The key is a SHA-256 of the checkout path and the session ID, so two worktrees keep separate records even within one session. Each line is one skill name.[^inject]

A record holds names only, never correction text.[^spec] On restore, the hook looks up every name again through the current [project config](project-config.md), so the session gets the current text. It never reads the record of another session or checkout.[^inject]

| On restore | Result |
| --- | --- |
| The session used no corrected skill | Nothing is supplied and no warning appears, even without a config. |
| Several names lead to the same file | Its text appears once. |
| A file was deleted | Skipped without a warning. |
| Some files cannot be read | The others are supplied, and one warning names those that failed. |
| The config or the directory is wrong | Nothing is supplied, with one warning however many skills were used. |

If the record cannot be written when a skill is used, the correction still arrives, with a warning that it may not be restored after compaction.[^inject]

# Concurrency

Each use appends a single line, so skills called in parallel do not overwrite each other's entries.[^inject] The offline checks cover this case.[^checks]

Nothing in the hook deletes old records.[^inject]

[^inject]: Hook implementation
[^spec]: Tutor spec
[^checks]: Offline checks
