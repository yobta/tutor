---
type: Data Store
title: Skill bindings
description: Removed. Former mapping from skill names to correction files, kept in Claude's plugin data.
status: deprecated
superseded_by: /runtime/project-config.md
tags: [runtime, storage]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T19:06:55Z" }
sources:
  - id: config-spec
    resource: https://github.com/yobta/tutor/blob/main/.docs/scratch/spec/project-config/spec.md
    title: Project config spec
    last_modified: "2026-12-13T18:09:34Z"
---

Bindings no longer exist. The first prototype of the plugin kept a mapping from each skill name to a project file in Claude's plugin data, and setup maintained it with the commands `list` and `bind`. A clone or a moved checkout lost the mapping.

The [project config](project-config.md) replaces them: it names one directory, and the skill name determines the file.[^config-spec]

[^config-spec]: Project config spec
