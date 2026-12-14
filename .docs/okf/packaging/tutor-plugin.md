---
type: Package
title: Tutor plugin and marketplace
description: How the repository packages one plugin behind its own marketplace, which files reach a client, and what a version number promises.
resource: https://github.com/yobta/tutor/tree/main/plugins/yobta-tutor
tags: [packaging, distribution, versioning]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T14:21:25Z" }
sources:
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-14T13:12:27Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T18:40:28Z"
  - id: config-spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/project-config/spec.md
    title: Project config spec
    last_modified: "2026-12-13T19:11:37Z"
  - id: checks
    resource: https://github.com/yobta/tutor/blob/main/tests/verify.py
    title: Offline checks
    last_modified: "2026-12-14T13:11:36Z"
  - id: marketplace
    resource: https://github.com/yobta/tutor/blob/main/.claude-plugin/marketplace.json
    title: Marketplace manifest
    last_modified: "2026-12-13T19:03:47Z"
  - id: manifest
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/.claude-plugin/plugin.json
    title: Plugin manifest
    last_modified: "2026-12-13T18:11:01Z"
  - id: hooks-json
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/hooks.json
    title: Hook registration
    last_modified: "2026-12-13T18:22:24Z"
---

# Overview

Tutor changes how installed Claude Code skills behave in one project and leaves the vendors' files alone. It works inside one repository and needs no orchestration service.[^spec]

The repository is a Claude Code marketplace named `yobta-tutor`. It lists one plugin, `yobta-tutor`, at the relative path `./plugins/yobta-tutor`.[^marketplace] Clients install it as `yobta-tutor@yobta-tutor`; the documented command uses project scope.[^readme]

# Names

Everything the plugin ships, prose included, calls it `yobta-tutor`. "Tutor" is the name of the project, and only internal documents may use it. The former names were `tutor` for the plugin and `tutor-setup` for the skill. They have no alias, and the marketplace manifest has no `renames` entry for them.[^config-spec]

# What ships

The package is everything under `plugins/yobta-tutor/`. Installation copies all of it:[^checks]

- the [injection hook](../runtime/injection-hook.md), its registration, its launcher and a vendored copy of the `tomli` parser with its license
- the [setup skill](../setup/setup-skill.md) with the correction format, the comparison procedure, the [practice library](../setup/practice-library.md) and the two starting points for a [branching strategy](../setup/setup-skill.md#the-branching-strategy)
- the plugin manifest and the README

The rest of the repository, this bundle included, stays out of the package, because the marketplace entry points only at that directory.[^marketplace] Relative links in shipped files must stay inside the package, and the offline checks enforce that.[^checks]

The setup skill is the only public skill, and one is enough, because it both creates and revises corrections. The practices are plain Markdown files and not skills. Claude Code therefore finds just the one skill, and the manifest needs no list of skills to publish.[^spec]

# What a client has to do

Installing the plugin creates nothing in the client's project, neither a config nor a correction. Claude Code finds `hooks/hooks.json` by itself, so neither the plugin manifest nor the client registers the hook again.[^spec] The registered commands locate the launcher through `CLAUDE_PLUGIN_ROOT`.[^hooks-json]

# Version policy

The policy takes effect with the first public release. Until then the plugin is a prototype that only its maintainer runs, and a version number promises nothing about compatibility. That is why 0.0.2 could follow 0.1.0.[^spec]

Versions follow [Semantic Versioning](https://semver.org/). The public interface consists of skill names, accepted project settings, the rule that finds a correction, and promised behavior.[^spec]

| Change | Release | Example |
| --- | --- | --- |
| Compatible fix | Patch | A repair to restoring corrections when skills are called in parallel |
| Compatible addition | Minor | Support for another vendor |
| Incompatible change | Major | Renaming a command without keeping the old one, or making clients' existing rules invalid |

If a release contains several kinds of change, the highest level applies.[^spec]

The `version` in `plugin.json` is the only one; the marketplace entry carries none.[^manifest][^marketplace] The steps for publishing a version are in [Release Tutor](../playbooks/release.md).

# Supported systems

The plugin targets macOS and Linux, with a POSIX shell and Python 3.9 or newer.[^spec] Windows is not supported.[^config-spec] A client project does not need Git.[^spec]

[^readme]: Plugin README
[^spec]: Tutor spec
[^config-spec]: Project config spec
[^checks]: Offline checks
[^marketplace]: Marketplace manifest
[^manifest]: Plugin manifest
[^hooks-json]: Hook registration
