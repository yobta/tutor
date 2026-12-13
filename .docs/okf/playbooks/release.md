---
type: Playbook
title: Release Tutor
description: Order of steps for publishing a new version of the plugin.
tags: [release, packaging]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T19:06:55Z" }
sources:
  - id: spec
    resource: https://github.com/yobta/tutor/blob/main/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T18:40:28Z"
---

# Steps

The Tutor spec holds the full release procedure and the version policy. The policy takes effect with the first public release; until then, versions such as 0.0.2 follow no rule.[^spec] In outline:

1. Decide whether the change is a patch, a minor or a major release, using the highest level that applies.
2. Change the version in `plugins/yobta-tutor/.claude-plugin/plugin.json`, the [only place it is kept](../packaging/tutor-plugin.md). Write down the user-visible changes and any migration.
3. [Run the offline checks](run-checks.md).
4. Try the candidate in a disposable Claude Code profile, and compare a client's correction before and after the upgrade.
5. Publish the reviewed revision, tag it `v<version>` and provide release notes.
6. Confirm that an installed copy receives the update.

# Watch out for

- An installation from a local directory reads the working tree, so it cannot show that hosted updates work.
- Third-party marketplaces update in the background only after a user or an administrator enables it.
- To roll back, release a higher version that restores the earlier behavior.

All three come from the Tutor spec.[^spec]

[^spec]: Tutor spec
