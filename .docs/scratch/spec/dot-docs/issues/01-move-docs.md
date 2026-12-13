# 01: Move project docs under `.docs`

**What to build:** `docs` becomes `.docs`, and `.scratch` becomes `.docs/scratch`. After the change, agents find the agent docs, specs, tickets and maps at the paths the project instructions name, and the links in the Tutor spec still open. The [spec](../spec.md) lists every file to update and the exact `AGENTS.md` text.

**Blocked by:** None (can start immediately)

**Status:** resolved

The move and all reference updates go into one commit, because a split would leave a revision with broken paths. Stage the spec and this ticket before the move, so that Git tracks them at their new paths. Leave unrelated working-tree edits out of the commit.

- [x] `docs` and `.scratch` do not exist at the repository root, and every file tracked under them before the move is tracked under its new path.
- [x] `git log --follow` on a moved agent doc shows commits from before the move.
- [x] `tests/verify.py` passes, including the link check on the Tutor spec at its new location.
- [x] The stale-path search from the spec prints nothing.
- [x] `AGENTS.md` contains the four lines from the spec verbatim.
- [x] `.docs/adr/` does not exist.
- [x] The commit changes nothing under `plugins/` or `.claude-plugin/`.

## Comments

- Criteria ticked after the fact, against commit `8dbfffe`. The `AGENTS.md` lines were rewritten later, in `5ef9492`.
