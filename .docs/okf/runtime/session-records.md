---
type: Data Store
title: Session records
description: List of corrected skills a session has used, kept so their corrections can be restored after compaction.
tags: [runtime, storage]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T17:20:47Z" }
sources:
  - id: inject
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/hooks/inject.py
    title: Hook implementation
    last_modified: "2026-12-13T16:40:32Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/main/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T17:08:37Z"
  - id: checks
    resource: https://github.com/yobta/tutor/blob/main/tests/verify.py
    title: Offline checks
    last_modified: "2026-12-13T17:08:37Z"
---

# Overview

Compaction can drop corrections that were injected earlier in a conversation. The [injection hook](injection-hook.md) therefore records each corrected skill a session uses and supplies those corrections again after compaction.[^inject]

# Schema

Each record is a text file at `sessions/<key>` under the plugin data directory. The key is a SHA-256 of the checkout path and the session ID, so two worktrees keep separate records even within one session. Each line is one skill name.[^inject]

A record holds names only, never correction text.[^spec] On restore, the hook looks up every name again through the [skill bindings](skill-bindings.md). The session therefore gets the current text, and deleted files are skipped. When several names lead to the same file, its text appears once.[^inject]

# Concurrency

Each use appends a single line, so skills called in parallel do not overwrite each other's entries.[^inject] The offline checks cover this case.[^checks]

Nothing in the hook deletes old records.[^inject]

[^inject]: Hook implementation
[^spec]: Tutor spec
[^checks]: Offline checks
