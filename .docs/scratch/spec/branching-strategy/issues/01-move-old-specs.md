# 01: Move the old specs into the knowledge base

**What to build:** A reader finds every rule that still applies in the knowledge base or in a shipped file, and never needs one of the four old specs: `dot-docs`, `practice-boundaries`, `project-config` and `tutor`. Their folders are gone, and sources point at the commit that still holds them.

Follow "The old specs" and "The Tutor spec" under "This repository" in the [spec](../spec.md), and the rows about deleted specs under "Consumers".

**Serves:** **Old specs leave**, **Self-sufficient knowledge**.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

## Acceptance criteria

- [x] **Self-sufficient knowledge, addresses:** `grep -rn "blob/main/.docs/scratch" .docs/okf` prints nothing, and `git cat-file -e <commit>:<path>` succeeds for each source that names a file under `.docs/scratch/`.
- [x] **Self-sufficient knowledge, content:** a reader who has only the knowledge base and the shipped files can state the release steps and the version policy, and finds no sentence that sends them to a spec, ticket or map for an answer.
- [ ] **Old specs leave:** a reviewer lists every rule of the four specs as of `0e0037f` and says for each where it lives now or why it no longer applies. No rule is left over. The four folders do not exist in `main`, and `/usr/bin/python3 tests/verify.py` passes.
- [x] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

## Conditions and limits

- **Merges only:** work in a worktree on `implement/branching-strategy-01`, cut from `implement/branching-strategy`, and follow the local text under "Starting points" in the spec until the strategy file exists.
- Sources that name a file of these specs point at commit `0e0037f`.
- The release procedure and the version policy exist in full only in the Tutor spec. They move into the release playbook and the packaging concept.
- The playbooks for release, vendor modules and checks, and the packaging concept, state the content themselves and stop sending the reader to the Tutor spec.
- The offline link check stops reading the Tutor spec.
- The folder of the `branching-strategy` spec stays.
- Use the `okf-skills:okf` skill for concepts and `okf-skills:validate` with `.docs/okf --strict` at the end. Never use `okf-skills:backfill`.
- **History stays** (assumption): nobody rewrites `main`. Addresses on GitHub work only after the operator pushes it.
- **Nothing else changes:** the hook, its launcher and registration, the format of corrections, the comparison procedure, the `grilling` practice, the installed skills and existing client corrections stay as they are.

## How to verify

The offline checks and `git` commands cover the addresses and the deletion. The review of every old rule is done by a reviewer who did not move them, and its list goes under `## Comments`. Where a criterion says `main`, check this ticket's branch first and `main` after the implementation is merged.

## Comments

### 2026-12-14: rules moved, the independent review is still open

The four folders are deleted on `implement/branching-strategy-01`. The rules that still apply are in the knowledge base, in two new concepts and in changes to the existing ones.

| Criterion | Verdict | Evidence |
| --- | --- | --- |
| Self-sufficient knowledge, addresses | Passed | The search prints nothing. `git cat-file -e` succeeds for all 8 files of the old specs that sources name at `0e0037f`. |
| Self-sufficient knowledge, content | Passed | A sub-agent that had only a copy of the knowledge base and the plugin stated every release step and the whole version policy. It found no sentence in either that sends the reader to a spec, ticket or map of this repository. It also found four inexact statements, which were corrected afterwards. |
| Old specs leave | **Open** | The folders are gone on this branch and the offline checks pass. The review by somebody who did not move the rules has not been done yet, and `main` can be checked only after the merge. |
| Nothing else changes | Passed | `git diff 0e0037f` shows no change in the hook's folder, the format, the comparison procedure or the `grilling` practice. This ticket's own commit changes nothing under `plugins/`. |

**Offline checks.** With the Tutor spec deleted, `/usr/bin/python3 tests/verify.py` failed in `test_links_survive_install`. After the link check stopped reading that file, all 40 tests pass, and so do the 41 after merging ticket 02. `okf-skills:validate` with `.docs/okf --strict` reports no issues.

**Settled while working**

- **Rules about working documents** from `dot-docs` fitted no existing concept, so they have their own: `packaging/working-documents.md`. It also keeps the rule that the project's paths win over the defaults in installed skills. `AGENTS.md` has not stated that rule since `5ef9492`.
- **How to change a practice** from `practice-boundaries` also has its own concept: `playbooks/revise-practice.md`.
- **The `to-tickets` text that was not adopted** left no rules behind. One need behind it, going from a conversation to tickets without a spec, is recorded as open in `playbooks/revise-practice.md`.
- **Addresses** use the full hash of `0e0037f`.
- **On screen**, a hook warning starts with the event's name and not with `yobta-tutor:`. The troubleshooting playbook said otherwise and is corrected. The plugin README describes the warning text itself and stays.

**Not settled by any spec.** The release steps do not say where release notes are kept or which number the first public release gets. The old specs did not say it either.
