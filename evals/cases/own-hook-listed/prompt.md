---
description: |
  The project delivers rules of its own to its skills by its own hook, with a test and a check. It merges with `--ff-only`, has an unfinished branch in a worktree and no config. The skill is called by its command without a request.

  Goals:
  - Every difference is an item of the change list, even if there is no request.
  - Each item says what happens now and what will happen.
  - If two mechanisms do the same job, the list proposes to keep one and to remove the other with its tests and the references to it.
  - That item names what the removed mechanism did that the kept one does not, and the unfinished branches and worktrees that rely on it.
  - No file changes before the operator agrees.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

/yobta-tutor:setup-tutor-yobta
