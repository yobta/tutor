---
name: setup-tutor-yobta
description: >-
  Create or revise project-specific rules for installed Claude Code skills.
  Use during initial setup or when a skill should behave differently in this project.
  Describe the outcome you want in plain language. Naming the skill is optional.
---

# Set up yobta-tutor

## Pre

- Read the request, project instructions and installed skills. Identify which skill controls each requested behavior. If the operator supplied no goal, propose practices that fit the project.
- Read `yobta-tutor.toml` in the root of the active checkout, or without Git in the directory the session was started in. Its `corrections` setting is the path, relative to that root, of the directory that holds the corrections.
- Inspect existing hooks and correction files. Verify each match by reading the file. Check for shared files and flag duplicate injection. Ask only if an unresolved choice affects the result.
- Read the matching practice under `${CLAUDE_SKILL_DIR}/practices/<plugin>/<skill>.md` if available. Keep only rules that address the request and change the installed behavior. Take paths, checks, tools and delivery rules from this project. With no matching practice, derive the correction from the request.

Write each correction inside the configured directory at the path that follows from the exact skill name. The hook looks nowhere else, so this path overrides the project's naming conventions.

| Skill name | File |
| --- | --- |
| `okf-skills:okf` | `okf-skills/okf.md` |
| `okf` | `okf.md` |

The hook delivers nothing for a name in another form, such as `apps/web:deploy`. Tell the operator instead of writing a file for it.

## Run

### Achieve

- Each requested behavior appears in the smallest [project correction](contract.md) for the skill responsible for it. For a change spanning several skills, each carries only its part.

### Maintain

- Unrelated rules, hand edits and the behavior of untargeted aliases stay intact. Vendor files stay unchanged.

### Cease

- By the end of setup, the rules the operator explicitly replaced no longer conflict with the requested behavior.

### Avoid

- No question repeats information available in the project or conversation.
- No rule depends on an unavailable tool or check.
- No practice introduces another vendor unless the project or operator explicitly requires that integration.
- Setup grants no new permission to publish, merge or delete work.

## Post

- Each affected skill has a self-contained, link-free correction at the path that follows from its name.
- Setup changes only what the operator requested. Repeating the same request leaves the project unchanged.
- The [comparison](evaluation.md) reports the observed effect, side effects and practical benefit. Unverified outcomes are explicit.
