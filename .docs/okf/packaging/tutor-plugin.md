---
type: Package
title: Tutor plugin and marketplace
description: How the repository packages one plugin behind its own marketplace, and which files reach a client.
resource: https://github.com/yobta/tutor/tree/main/plugins/yobta-tutor
tags: [packaging, distribution]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T19:06:55Z" }
sources:
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-13T19:03:47Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/main/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T18:40:28Z"
  - id: checks
    resource: https://github.com/yobta/tutor/blob/main/tests/verify.py
    title: Offline checks
    last_modified: "2026-12-13T19:05:24Z"
  - id: marketplace
    resource: https://github.com/yobta/tutor/blob/main/.claude-plugin/marketplace.json
    title: Marketplace manifest
    last_modified: "2026-12-13T19:03:47Z"
  - id: manifest
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/.claude-plugin/plugin.json
    title: Plugin manifest
    last_modified: "2026-12-13T18:11:01Z"
---

# Overview

The repository is a Claude Code marketplace named `yobta-tutor`. It lists one plugin, `yobta-tutor`, at the relative path `./plugins/yobta-tutor`.[^marketplace] Clients install it as `yobta-tutor@yobta-tutor`; the documented command uses project scope.[^readme]

# What ships

Installation copies everything under `plugins/yobta-tutor/`:[^checks]

- the [injection hook](../runtime/injection-hook.md), its registration, its launcher and a vendored copy of the `tomli` parser with its license
- the [setup skill](../setup/setup-skill.md) with the correction format, the comparison procedure and the [practice library](../setup/practice-library.md)
- the plugin manifest and the README

The rest of the repository, this bundle included, stays out of the package, because the marketplace entry points only at that directory.[^marketplace] Relative links in shipped files must stay inside the package, and the offline checks enforce that.[^checks]

# Version

The `version` in `plugin.json` is the only one; the marketplace entry carries none.[^manifest][^marketplace] The version policy in the Tutor spec counts skill names, accepted project settings, contract lookup and promised behavior as public interfaces. It takes effect with the first public release.[^spec] [Release Tutor](../playbooks/release.md) applies it.

# Supported systems

The first release targets macOS and Linux, with a POSIX shell and Python 3.9 or newer.[^spec]

[^readme]: Plugin README
[^spec]: Tutor spec
[^checks]: Offline checks
[^marketplace]: Marketplace manifest
[^manifest]: Plugin manifest
