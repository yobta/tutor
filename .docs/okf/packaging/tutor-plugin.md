---
type: Package
title: Tutor plugin and marketplace
description: How the repository packages one plugin with two skills behind its own marketplace, which files reach a client, and what a version number promises.
resource: https://github.com/yobta/tutor/tree/main/plugins/yobta-tutor
tags: [packaging, distribution, versioning]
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
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-22T11:03:11Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T18:40:28Z"
  - id: config-spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/project-config/spec.md
    title: Project config spec
    last_modified: "2026-12-13T19:11:37Z"
  - id: evals-spec
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/spec.md
    title: Spec for the evals and the mod
    last_modified: "2026-12-14T18:48:15Z"
  - id: delivery
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/02-mod-delivers-corrections.md
    title: Ticket on delivery
    last_modified: "2026-12-14T17:52:12Z"
  - id: final
    resource: https://github.com/yobta/tutor/blob/103f650f92ba9e0068d3a831773b9e3540ee859a/.docs/scratch/spec/skill-evals/issues/08-verify-the-finished-plugin.md
    title: Ticket on the finished plugin
    last_modified: "2026-12-14T18:48:15Z"
  - id: marketplace
    resource: https://github.com/yobta/tutor/blob/main/.claude-plugin/marketplace.json
    title: Marketplace manifest
    last_modified: "2026-12-21T23:12:10Z"
  - id: manifest
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/.claude-plugin/plugin.json
    title: Plugin manifest
    last_modified: "2026-12-21T23:12:10Z"
  - id: hooks-json
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/hooks/hooks.json
    title: Hook registration
    last_modified: "2026-12-14T17:52:12Z"
  - id: math-spec
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/spec.md
    title: Spec for think-in-math in the plugin
    last_modified: "2026-12-22T12:41:10Z"
  - id: math-final
    resource: https://github.com/yobta/tutor/blob/1af8a99/.docs/scratch/spec/think-in-math-plugin/issues/06-check-the-finished-plugin.md
    title: Ticket on the finished plugin with think-in-math
    last_modified: "2026-12-22T12:41:10Z"
---

# Overview

Tutor changes how installed Claude Code skills behave in one project and leaves the vendors' files alone. It works inside one repository and needs no orchestration service.[^spec]

The repository is a Claude Code marketplace named `yobta-tutor`. It lists one plugin, `yobta-tutor`, at the relative path `./plugins/yobta-tutor`.[^marketplace] Clients install it as `yobta-tutor@yobta-tutor`; the documented command uses project scope.[^readme]

The manifests describe the plugin in these words:[^math-spec]

| Manifest | `description` |
| --- | --- |
| Plugin, `plugin.json` | Set up and apply project-specific instructions for installed Claude Code skills, and think in math before writing. |
| Marketplace entry, `marketplace.json` | Adapt installed skills to a project's workflow with per-skill corrections, and think in math before writing. |

# Names

Everything the plugin ships, prose included, calls it `yobta-tutor`. "Tutor" is the name of the project, and only internal documents may use it. The former names were `tutor` for the plugin and `tutor-setup` for the skill. They have no alias, and the marketplace manifest has no `renames` entry for them.[^config-spec]

The two skills are `yobta-tutor:setup-tutor-yobta` and `yobta-tutor:think-in-math`. The prefix keeps `think-in-math` apart from a skill of the same name in another plugin.[^math-spec]

# What ships

The package is everything under `plugins/yobta-tutor/`. Installation copies all of it:[^final]

- the [injection hook](../runtime/injection-hook.md), one TypeScript module with its registration
- the [setup skill](../setup/setup-skill.md) with the correction format, the [practice library](../setup/practice-library.md) and the two starting points for a [branching strategy](../setup/setup-skill.md#the-branching-strategy)
- the [Think in Math skill](../thinking/think-in-math.md): `SKILL.md`, `EXAMPLES.md` and `rethink/RETHINK.md`, with no script, no hook registration and no file for Codex[^math-spec]
- the plugin manifest and the README

The rest of the repository stays out of the package, because the marketplace entry points only at that directory.[^marketplace] That is why the evals are in `evals/` and the hook tests in `tests/`: clients get only what the plugin needs to work.[^evals-spec] Relative links in shipped files must stay inside the package. No [check](../playbooks/run-checks.md#what-no-check-covers) enforces that.

The plugin has two public skills. The [setup skill](../setup/setup-skill.md) both creates and revises corrections, so one skill is enough for them.[^spec] [Think in Math](../thinking/think-in-math.md) has the model think before it decides, writes or replies, and the hook's [rethink reminder](../runtime/rethink-reminder.md) starts it after a write.[^math-spec] The practices are plain Markdown files and not skills. Claude Code finds both skills in `skills/` by itself, and the manifest needs no list of skills to publish.[^spec][^math-final]

The plugin's copy of `think-in-math` is its only source, and no file of this repository names another repository as the source of the skill.[^math-spec]

# What a client has to do

Installing the plugin creates nothing in the client's project, neither a config nor a correction. Claude Code finds `hooks/hooks.json` by itself, and that file names the module to run.[^hooks-json] Neither the plugin manifest nor the client registers the hook again. The rethink reminder stays off until the client sets `lintWithMath` in the [config](../runtime/project-config.md#schema), by hand or through setup. The client commits the config. Otherwise the key works only in that checkout.[^math-spec]

# How a client gets it

The [root README](https://github.com/yobta/tutor/blob/main/README.md) is what visitors of the repository see. It says only what the plugin solves, how to install it and how to use it, and it leaves details to the plugin's README. It does not ship. It lists neither the bundled practices nor their vendors, and it has no badges, slogans or other filler.[^readme-spec] It repeats the oldest supported Claude Code version from the manifest, so change both together.

A client installs from GitHub with these commands, in the project that will use the plugin:[^root-readme]

```sh
claude plugin marketplace add yobta/tutor --sparse .claude-plugin plugins
claude plugin install yobta-tutor@yobta-tutor --scope project
```

Installing must bring nothing from outside the plugin.[^readme-spec] Claude Code keeps two copies in `plugins/` of its own directory. This is what they held on 2026-12-22:[^readme-spec]

| Copy | Content |
| --- | --- |
| `cache/`, the installed plugin | The files of `plugins/yobta-tutor/`, and `.in_use`, which Claude Code adds |
| `marketplaces/`, the clone of the marketplace | With `--sparse`, the two named directories and the files in the repository's root. Without it, the whole repository, `.docs/`, `evals/` and `tests/` included |

The option also holds after `claude plugin marketplace update`. Git always checks out the root files in this mode. Only a separate repository for the marketplace would keep them out, and that was left out of scope.[^readme-spec]

# Version policy

The policy takes effect with the first public release. Until then the plugin is a prototype that only its maintainer runs, and a version number promises nothing about compatibility. That is why 0.0.2 could follow 0.1.0,[^spec] and why the config got a new place and format without a migration.[^evals-spec]

Versions follow [Semantic Versioning](https://semver.org/). The public interface consists of skill names, accepted project settings, the rule that finds a correction, and promised behavior.[^spec]

| Change | Release | Example |
| --- | --- | --- |
| Compatible fix | Patch | A repair to restoring corrections when skills are called in parallel |
| Compatible addition | Minor | Support for another vendor |
| Incompatible change | Major | Renaming a command without keeping the old one, or making clients' existing rules invalid |

If a release contains several kinds of change, the highest level applies.[^spec]

The `version` in `plugin.json` is the only one; the marketplace entry carries none.[^manifest][^marketplace] The steps for publishing a version are in [Release Tutor](../playbooks/release.md).

# Supported systems

- **Claude Code 2.1.299 or newer.** The manifest says so under `engines`.[^manifest] Claude Code honors that entry only since 2.1.323, so an older version installs the plugin anyway, and corrections may not arrive.[^delivery] The plugin was tried on 2.1.346, the reminder on 2.1.354, and neither [on 2.1.299](../runtime/injection-hook.md#what-to-know-before-changing-it).[^math-spec]
- **No other program,** except Git if the project uses it.[^readme] A live session delivered a correction with neither Python, Node nor `jq` on its `PATH`.[^delivery] No part of the plugin needs Node, `sh` or another runtime, the reminder included.[^math-spec]
- **Claude Code only.** No file of the plugin serves Codex or another harness.[^math-spec]
- **macOS and Linux.**[^spec] Windows is not supported.[^evals-spec]
- **Any plan.** On Team and Enterprise plans and on machines with managed settings, corrections [do not return after compaction](../runtime/session-records.md#what-does-not-come-back).[^readme] The [rethink reminder](../runtime/rethink-reminder.md#what-to-know-before-changing-it) is assumed to work there, because the guard of those plans is not documented to switch off `tool.call`. Nobody has tried it.[^math-spec]

# This repository

This repository runs the copy it ships. `yobta-tutor` is installed here at local scope from `plugins/yobta-tutor` of the main checkout. A session in a worktree therefore runs the main checkout's copy, and `--plugin-dir plugins/yobta-tutor` loads the worktree's own copy instead.[^math-final] The former copy of `think-in-math` in `.claude/skills/` is gone, the [config](../runtime/project-config.md#schema) sets `lintWithMath` to `[".md"]`, and `.tool-versions` no longer pins Node.[^math-spec]

The check of the finished plugin on 2026-12-22 installed it from a clone of the branch into a profile in a temporary `CLAUDE_CONFIG_DIR`. The installed copy of `think-in-math` held exactly its three files, and `claude plugin details` listed both skills. A session with a fresh profile answers "Not logged in", so the session check loaded that installed copy with `--plugin-dir`.[^math-final]

[^readme]: Plugin README
[^spec]: Tutor spec
[^config-spec]: Project config spec
[^evals-spec]: Spec for the evals and the mod
[^delivery]: Ticket on delivery
[^final]: Ticket on the finished plugin
[^marketplace]: Marketplace manifest
[^manifest]: Plugin manifest
[^hooks-json]: Hook registration
[^math-spec]: Spec for think-in-math in the plugin
[^math-final]: Ticket on the finished plugin with think-in-math
[^root-readme]: Root README
[^readme-spec]: Spec of the root README
