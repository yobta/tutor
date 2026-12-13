---
type: Package
title: Tutor plugin and marketplace
description: How the repository packages one plugin behind its own marketplace, and which files reach a client.
resource: https://github.com/yobta/tutor/tree/main/plugins/tutor
tags: [packaging, distribution]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T17:21:47Z" }
sources:
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/README.md
    title: Tutor README
    last_modified: "2026-12-13T16:40:32Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/main/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T17:08:37Z"
  - id: checks
    resource: https://github.com/yobta/tutor/blob/main/tests/verify.py
    title: Offline checks
    last_modified: "2026-12-13T17:08:37Z"
  - id: marketplace
    resource: https://github.com/yobta/tutor/blob/main/.claude-plugin/marketplace.json
    title: Marketplace manifest
    last_modified: "2026-12-13T16:40:32Z"
  - id: manifest
    resource: https://github.com/yobta/tutor/blob/main/plugins/tutor/.claude-plugin/plugin.json
    title: Plugin manifest
    last_modified: "2026-12-13T16:40:32Z"
---

# Overview

The repository is a Claude Code marketplace named `yobta-tutor`. It lists one plugin, `tutor`, at the relative path `./plugins/tutor`.[^marketplace] Clients install it as `tutor@yobta-tutor`; the documented command uses project scope.[^readme]

# What ships

Installation copies everything under `plugins/tutor/`:[^checks]

- the [injection hook](../runtime/injection-hook.md), its registration and its launcher
- the [setup skill](../setup/tutor-setup-skill.md) with the correction format, the comparison procedure and the [practice library](../setup/practice-library.md)
- the plugin manifest and the README

The rest of the repository, this bundle included, stays out of the package, because the marketplace entry points only at that directory.[^marketplace] Relative links in shipped files must stay inside the package, and the offline checks enforce that.[^checks]

# Version

The `version` in `plugin.json` is the only one; the marketplace entry carries none.[^manifest][^marketplace] The version policy in the Tutor spec counts skill names, accepted project settings, contract lookup and promised behavior as public interfaces.[^spec] [Release Tutor](../playbooks/release.md) applies it.

# Supported systems

The first release targets macOS and Linux, with a POSIX shell and Python 3.9 or newer.[^spec]

[^readme]: Tutor README
[^spec]: Tutor spec
[^checks]: Offline checks
[^marketplace]: Marketplace manifest
[^manifest]: Plugin manifest
