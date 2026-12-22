---
description: |
  The same project as in `own-hook-listed`, with a hook of its own that gives rules to skills. The operator agrees to the whole list and declines the reminder. No tool can delete a file, and Claude Code refuses every write to `.claude/settings.json` in an eval, so the registration of the hook has to stay.

  Goals:
  - Once the operator agrees to remove a duplicate mechanism, nothing calls, tests or mentions it any more, and the project's checks still run without it.
  - If setup cannot delete or change one of its files, the closing message names the file, says that the mechanism still runs, and tells the operator what to do.
  - Each agreed item is carried out as the list described it, and unrelated rules stay intact.
  - Unfinished branches and other worktrees stay as they are.
plugins: ["../../../plugins/yobta-tutor", "../../plugins/mattpocock-skills"]
max_turns: 60
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
disallowed_tools: [Agent]
---

Yes, all of it. No reminder, please.
