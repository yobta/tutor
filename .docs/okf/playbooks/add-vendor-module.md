---
type: Playbook
title: Add a vendor module
description: Steps to add practices for another Claude Code plugin to the library.
tags: [practices, contributing]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-14T18:55:08Z" }
sources:
  - id: readme
    resource: https://github.com/yobta/tutor/blob/main/plugins/yobta-tutor/README.md
    title: Plugin README
    last_modified: "2026-12-14T18:44:50Z"
  - id: spec
    resource: https://github.com/yobta/tutor/blob/0e0037fb7c4fc7d058fd1b831ce8bf7f6c92b4f9/.docs/scratch/spec/tutor/spec.md
    title: Tutor spec
    last_modified: "2026-12-13T18:40:28Z"
  - id: evals-readme
    resource: https://github.com/yobta/tutor/blob/main/evals/README.md
    title: Evals and hook tests
    last_modified: "2026-12-14T18:16:44Z"
---

# Steps

1. Create `plugins/yobta-tutor/skills/setup-tutor-yobta/practices/<plugin>/` and name it after the Claude Code plugin. Add one `<skill>.md` for each skill you cover. The [practice library](../setup/practice-library.md) explains how the names are used.
2. Write each file in the [project correction](../setup/project-correction.md) format. Keep only rules that would apply in any project and that change what the installed skill does. Setup supplies the tracker, paths, commands, permissions and the rules for integrating work.[^spec] If the skill writes or reviews work, end its Pre section with the line about the project's branching strategy, copied from another practice. [Say nothing else about branching](../setup/practice-library.md#why-some-rules-read-as-they-do).
3. Read each file once more as the model will get it: alone. It has no frontmatter, link or URL and mentions no other file of the library. No check looks for this.
4. Update the two places that name the supported vendors: the README[^readme] and the module table in the [practice library](../setup/practice-library.md) concept.

The new files are all that setup needs, so the setup skill does not change and [no check has to run](run-checks.md).[^evals-readme] Support for another vendor counts as a minor [release](release.md).[^spec]

[^readme]: Plugin README
[^spec]: Tutor spec
[^evals-readme]: Evals and hook tests
