---
name: setup-tutor-yobta
description: >-
  Create or revise project-specific rules for installed Claude Code skills.
  Use during initial setup, when a skill should behave differently in this project,
  or to choose or change the project's branching strategy.
  Describe the outcome you want in plain language. Naming the skill is optional.
---

# Set up yobta-tutor

## Pre

- Read the request, project instructions and installed skills. Identify which skill controls each requested behavior. If the operator supplied no goal, propose practices that fit the project.
- Read the config, `tutor.json` in a `.yobta` directory anywhere in the active checkout. If there are several, the one closest to the root counts, and among equally close ones the first by path. It is a JSON object with two optional settings. `corrections` is the path, relative to the root, of the directory that holds the corrections. Without it they are in `tutor/` next to the config. `lintWithMath` is an array of file extensions, each a string that starts with a dot, such as `[".md"]`. When the model writes a file whose name ends with one of them, it is reminded to rethink that file with `think-in-math`. Without the key there is no reminder. The hook finds no config that Git ignores, and none in another worktree or a nested repository. Without Git it looks only in the directory the session was started in and in that directory's immediate subdirectories. Settle the config before writing any other file:

  | Config | What to do |
  | --- | --- |
  | Missing | Create `tutor.json` with the content `{}` in a `.yobta` directory where the hook finds it: at the place the request names, else in the `.yobta` directory the project already has, even if only another plugin uses it. Choose among several as above. If there is neither, read the project's ignore rules, propose places that Git does not ignore, recommend one, and write nothing until the operator has chosen. Suitable places are the root, the directory with the project's instructions for agents and `.claude`. If the operator names a place where the hook would not find the config, say so and wait for another choice. |
  | Usable | Keep the file as it is, except for `lintWithMath`, which changes only when the operator agrees to the reminder or asks for a change. A directory that does not exist yet is created with its first correction. |
  | Broken: invalid JSON, not an object, or `corrections` is not the path of a directory inside the project | Name the problem and the smallest edit that repairs it. Leave every file untouched until the operator agrees. Then make only that edit and continue with the request. |

- Inspect existing hooks, and search the whole project for correction files. Verify each match by reading the file; a vendor's own skill file is never a correction. Check for shared files and flag duplicate injection. Ask only if an unresolved choice affects the result.
- For each correction outside the configured directory, propose moving it to the path that follows from its skill name, and move it once the operator agrees. A file that is also linked, loaded or meant for people stays in place: propose copying only its rules for the skill. Until the operator answers, write no correction for that skill.
- Read the matching practice under `${CLAUDE_SKILL_DIR}/practices/<plugin>/<skill>.md` if available. Keep only rules that address the request and change the installed behavior. Take paths, checks, tools and delivery rules from this project. With no matching practice, derive the correction from the request.
- If the config was missing or the operator asks about branching, offer two branching strategies, [local](strategies/local.md) and [remote](strategies/remote.md). Skip this without Git, or if the project already has a strategy and the operator did not ask to change it. Show how the two differ: who merges, when the knowledge base is updated and when a worktree is removed. Recommend the remote one if the project already works through pull requests or several people push to it, and the local one otherwise. Settle the base branch, who merges and, without a knowledge base, what happens to finished specs.
- If the config was missing, or the operator asks for the reminder without naming extensions, offer the reminder: say in one or two sentences what `lintWithMath` does, recommend `[".md"]` and wait for the operator's choice.

Write each correction inside the configured directory at the path that follows from the exact skill name. The hook looks nowhere else, so this path overrides the project's naming conventions.

| Skill name | File |
| --- | --- |
| `okf-skills:okf` | `okf-skills/okf.md` |
| `okf` | `okf.md` |

The hook delivers nothing for a name in another form, such as `apps/web:deploy`. Tell the operator instead of writing a file for it.

## Run

### Achieve

- Each requested behavior appears in the smallest [project correction](contract.md) for the skill responsible for it. For a change spanning several skills, each carries only its part.
- Once the operator chooses a strategy, its agreed text is in `branching-strategy.md` next to the project's other instructions for agents, or in `docs/agents/` if there is no such place. The base branch replaces `<base>`, and rows and lines for things the project does not have, such as maps or a knowledge base, are left out.
- With that file, `AGENTS.md` or `CLAUDE.md`, whichever holds the project's instructions, tells agents to read it before any change. If neither exists, setup creates `CLAUDE.md`.
- With that file, each installed skill whose practice has the line about the branching strategy has a correction with that line, copied word for word, at the end of Pre.
- Once the operator agrees to the reminder, or asks to turn it on or to change its extensions, the config has `lintWithMath` with the extensions the operator chose, each a string that starts with a dot.
- Once the operator asks to turn the reminder off, the config has no `lintWithMath`.

### Maintain

- Unrelated rules, hand edits and the behavior of untargeted aliases stay intact. Vendor files stay unchanged.

### Cease

- By the end of setup, the rules the operator explicitly replaced no longer conflict with the requested behavior.

### Avoid

- No question repeats information available in the project or conversation.
- No rule depends on an unavailable tool or check.
- No practice introduces another vendor unless the project or operator explicitly requires that integration.
- Setup grants no new permission to publish, merge or delete work, except those stated in a strategy that the operator chose.
- Neither the strategy file nor the pointer to it is written before the operator chooses, or if the operator declines.
- No config gets `lintWithMath` before the operator agrees to the reminder, or if the operator declines.

## Post

- The project has a usable config, and the operator knows where the corrections are.
- Each affected skill has a self-contained, link-free correction at the path that follows from its name.
- Setup changes only what the operator requested. Repeating the same request leaves the project unchanged.
- The closing message states what setup wrote and where.
