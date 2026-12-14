---
type: Playbook
title: Add a vendor module
description: Steps to add practices for another Claude Code plugin to the library.
tags: [practices, contributing]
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
  - id: checks
    resource: https://github.com/yobta/tutor/blob/main/tests/verify.py
    title: Offline checks
    last_modified: "2026-12-14T13:11:36Z"
---

# Steps

1. Create `plugins/yobta-tutor/skills/setup-tutor-yobta/practices/<plugin>/` and name it after the Claude Code plugin. Add one `<skill>.md` for each skill you cover. The [practice library](../setup/practice-library.md) explains how the names are used.
2. Write each file in the [project correction](../setup/project-correction.md) format. Keep only rules that would apply in any project and that change what the installed skill does. Setup supplies the tracker, paths, commands, permissions and the rules for integrating work.[^spec] If the skill writes or reviews work, end its Pre section with the line about the project's branching strategy, copied from another practice. [Say nothing else about branching](../setup/practice-library.md#why-some-rules-read-as-they-do).
3. Keep each file self-contained. The checks reject frontmatter, Markdown links, wiki links, URLs, and any mention of a `practices/` or `cases/` path.[^checks]
4. Add the new practices to `PRACTICES` in `tests/verify.py`. The checks accept extra files, so without this step they would not notice if one went missing later. One of the checks requires the line about the branching strategy in every practice on the list. Only `grilling` is exempt, so a new practice without the line needs an exemption there.[^checks]
5. Update the two places that name the supported vendors: the README[^readme] and the module table in the [practice library](../setup/practice-library.md) concept.
6. [Run the offline checks](run-checks.md).

The new files are all that setup needs, so the setup skill itself does not change. Support for another vendor counts as a minor [release](release.md).[^spec]

[^readme]: Plugin README
[^spec]: Tutor spec
[^checks]: Offline checks
