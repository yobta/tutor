---
type: Playbook
title: Release Tutor
description: Steps for publishing a new version of the plugin, checking that it arrives and rolling it back.
tags: [release, packaging]
generated: { by: claude-code/claude-opus-5-6, at: "2026-12-22T13:06:36Z" }
sources:
  - id: root-readme
    resource: https://github.com/yobta/tutor/blob/main/README.md
    title: Root README
    last_modified: "2026-12-22T13:06:04Z"
  - id: readme-spec
    resource: https://github.com/yobta/tutor/blob/adddaf865c6234e3d9dc5956b23db9e58e017201/.docs/scratch/spec/readme/spec.md
    title: Spec of the root README
    last_modified: "2026-12-22T13:06:22Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T18:40:28Z"
  - id: rename
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/project-config/issues/01-rename-plugin.md
    title: Ticket that renamed the plugin
    last_modified: "2026-12-13T19:11:37Z"
  - id: evals-readme
    resource: https://github.com/yobta/tutor/blob/main/evals/README.md
    title: Evals and hook tests
    last_modified: "2026-12-14T18:16:44Z"
  - id: final
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/08-verify-the-finished-plugin.md
    title: Ticket on the finished plugin
    last_modified: "2026-12-14T18:48:15Z"
  - id: strategy
    resource: https://github.com/yobta/tutor/blob/main/.docs/agents/branching-strategy.md
    title: Branching strategy of this repository
    last_modified: "2026-12-14T13:12:27Z"
---

# Steps

1. Classify each change as a patch, a minor or a major change under the [version policy](../packaging/tutor-plugin.md#version-policy). The highest level decides the release. Until the first public release the policy does not apply, and the number promises nothing.
2. Change the version in `plugins/yobta-tutor/.claude-plugin/plugin.json`, the only place it is kept. Write down the changes that users will notice and any migration they need.
3. Read what will ship. A release repeats no [checks](run-checks.md), because each change has already had its own.[^evals-readme] Nothing automated looks for these faults: a link in a shipped file that is broken or leaves the package, a link inside a practice, a public skill other than the setup skill, and a test or an eval in the plugin's directory.
4. Try the candidate in a disposable Claude Code profile. A temporary directory in `CLAUDE_CONFIG_DIR` gives you one, and installing needs no login.[^final]
   - The installed files are the ones that Git tracks in `plugins/yobta-tutor`.
   - The installed version and the list of commands are the expected ones.
   - A client's correction is the same before and after the upgrade. For the first release there is nothing to upgrade, so a fresh install is the baseline.
5. Have the operator publish the reviewed revision of this repository, because only the operator pushes.[^strategy] Tag that same revision `v<version>` and provide the release notes. The tag keeps each earlier version reproducible.
6. Install the published version in a client repository with the commands of the root README.[^root-readme] `--sparse` [keeps the working directories of this repository out](../packaging/tutor-plugin.md#how-a-client-gets-it) of the client's copy of the marketplace.[^readme-spec]

   ```sh
   claude plugin marketplace add yobta/tutor --sparse .claude-plugin plugins
   claude plugin install yobta-tutor@yobta-tutor --scope project
   ```

7. With background updates enabled, [confirm that an installed copy receives the new version](https://code.claude.com/docs/en/plugins/install#keep-plugins-updated) after a reload or at the next launch.

The steps were planned for the first release.[^spec] As of 2026-12-14 there has been none, so nobody has tried steps 5 to 7.

# Roll back

Release a corrected version with a higher number that restores the earlier compatible behavior.[^spec]

# Watch out for

- Installing from a local directory puts a copy in the profile, but Claude Code reads the plugin from the working tree, as `claude plugin list` shows.[^final] Such an installation therefore cannot show that published updates arrive.[^spec] It also breaks when the plugin's directory moves: uninstall the plugin before the move and install it again afterwards.[^rename]
- Third-party marketplaces update in the background only after a user or an administrator [enables it](https://code.claude.com/docs/en/plugins/host-marketplace#keep-users-up-to-date).[^spec]
- Publishing in Anthropic's public directory is a separate step. It needs a decision about the license and has its own submission checks.[^spec]

[^spec]: Tutor spec
[^rename]: Ticket that renamed the plugin
[^evals-readme]: Evals and hook tests
[^final]: Ticket on the finished plugin
[^strategy]: Branching strategy of this repository
[^root-readme]: Root README
[^readme-spec]: Spec of the root README
