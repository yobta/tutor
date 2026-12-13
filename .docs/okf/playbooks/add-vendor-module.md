---
type: Playbook
title: Add a vendor module
description: Steps to add practices for another Claude Code plugin to the library.
tags: [practices, contributing]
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
---

# Steps

1. Create `plugins/yobta-tutor/skills/setup-tutor-yobta/practices/<plugin>/` and name it after the Claude Code plugin. Add one `<skill>.md` for each skill you cover. The [practice library](../setup/practice-library.md) explains how the names are used.
2. Write each file in the [project correction](../setup/project-correction.md) format. Keep only rules that would apply in any project; setup supplies trackers, paths, commands and permissions.[^spec]
3. Keep each file self-contained. The checks reject frontmatter, Markdown links, wiki links, URLs, and any mention of a `practices/` or `cases/` path.[^checks]
4. Add the new practices to the expected set in `test_vendor_coverage`. The test accepts extra files, so without this step it would not notice if one went missing later.[^checks]
5. Update the two places that name the supported vendors: the README[^readme] and the module table in the Tutor spec.[^spec] Update the table in the [practice library](../setup/practice-library.md) concept too.
6. [Run the offline checks](run-checks.md).

The setup skill itself needs no change. Support for another vendor counts as a minor [release](release.md).[^spec]

[^readme]: Plugin README
[^spec]: Tutor spec
[^checks]: Offline checks
