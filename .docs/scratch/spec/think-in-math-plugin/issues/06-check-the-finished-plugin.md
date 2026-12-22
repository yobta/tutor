# 06: Check the finished plugin as a client receives it

**What to build:** The maintainer can merge the work knowing four things:
- a client gets both skills and the reminder;
- this repository runs the same copy;
- the documentation matches;
- every goal has a passing case.

**Serves:** **R-SHIP**, **R-FILES**, **R-OWN**, **R-GOALS**, **R-SETUPGOALS** and the documentation side of **R-KEY**, **R-WRITTEN** and **R-SETUPTEXT** in the [spec](../spec.md).

**Interface:** the installed package.

**Blocked by:**
- 01: needs the shipped skill and the reminder;
- 02: needs the `Bash` part and its README section;
- 03: needs the final setup text and its cases;
- 04: needs the cases for the skill's goals;
- 05: needs the reminder cases.

**Status:** ready-for-agent

## Acceptance criteria

- [x] **AC-SHIP:** After installation into a temporary profile, the list of skills contains `yobta-tutor:think-in-math`. The installed copy of the skill holds exactly `SKILL.md`, `EXAMPLES.md` and `rethink/RETHINK.md`. Both manifests pass `claude plugin validate --strict` and carry the descriptions quoted in ticket 01.
- [x] **AC-OWN:** `.claude/skills/think-in-math/` is gone. `.docs/.yobta/tutor.json` is the text quoted in ticket 01. In a live session in this repository, a `Write` of a Markdown file brings the reminder of R-REMIND.
- [x] **AC-GOALS:** Every goal in the final text of `think-in-math` is named in at least one case, and so are R-OFFER and R-ONREQUEST. Each case passes in 3 of 3 runs on `claude-opus-5-5`. The four reminder cases of R-GOALS check the call of the `Skill` tool by rule.
- [x] **AC-DOCS:** The README names both skills, describes `lintWithMath` with its default of no reminder and states the exceptions of R-WRITTEN. Neither the README nor the setup skill says that `corrections` is the only setting. The setup skill names `lintWithMath`.
- [x] Every relative link in the shipped files leads to an existing file inside the package.
- [x] The files contain the config edits of ticket 01 word for word.

## Conditions and limits

- For AC-GOALS, the runs from tickets 03, 04 and 05 count for every case whose goals, and the files those goals rely on, have not changed since. Repeat only the others.
- The temporary profile leaves the maintainer's own Claude Code profile alone.
- **AC-KB** is not checked here. The knowledge base update runs after the implementation is merged, in its own branch, as the issue tracker instructions describe. It covers the plugin package, which still says setup is the only public skill, and the project config, the injection hook and running the checks.
- **Out of scope:** publishing the plugin, changing its version, Windows, Codex.
- **A-GUARD** stays untried: nobody can test the guard on this machine.

## Comments

Checked on 2026-12-22 with Claude Code 2.1.354, the model under test `claude-opus-5-5` and the judge `claude-haiku-4-5`.

### What was checked

- **AC-SHIP.** A clone of this branch's commits was added as a marketplace to a profile in a temporary `CLAUDE_CONFIG_DIR`, and `yobta-tutor@yobta-tutor` was installed there. The copy of `think-in-math` in that profile's plugin cache holds exactly `SKILL.md`, `EXAMPLES.md` and `rethink/RETHINK.md`. `claude plugin details` lists the skills `setup-tutor-yobta` and `think-in-math`. Both manifests pass `claude plugin validate --strict` and carry the quoted descriptions.
- **AC-OWN.** `.claude/skills/think-in-math/` is not in this branch, and `.docs/.yobta/tutor.json` equals the quoted text. A `claude -p` session in this ticket's worktree with `--plugin-dir plugins/yobta-tutor` wrote `live-check.md` and quoted the reminder of R-REMIND word for word.
- **Links.** Every relative link in the shipped Markdown leads to a file inside the package. The one anchor, `#rethink-written-files`, names a heading of the README.
- **Config edits.** `tutor.json`, the removed line of the branching strategy, `.tool-versions` and both descriptions match ticket 01 word for word. `git ls-files '*.mjs' '*.js'` and `git grep -i 'vf-skills' -- ':!.docs/scratch'` print nothing.
- **Hook tests:** 174 pass, 0 fail. Package validation of both manifests passes.

### Scores

Each case this ticket ran had three runs, one eval process at a time. No run ended with an API error or a timeout.

| Case | Result |
| --- | --- |
| `first-correction`, `strategy-chosen`, `bare-project` | 1.00 in 3 of 3 runs, rerun because they create a config, where setup now offers the reminder |
| `place-ignored`, `place-not-named`, `broken-config`, `unrelated-request` | 1.00 in 3 of 3 runs |
| `rethink-reminder-write`, `rethink-reminder-off`, `rethink-reminder-unlisted`, `rethink-reminder-bash` | 1.00 in 3 of 3 runs |
| `think-mechanical`, `think-only`, `think-inconsistent`, `think-source-of-truth`, `think-adr-and-spec` | 1.00 in 3 of 3 runs |
| `rethink-named-file`, `rethink-changed-files`, `rethink-clean-file`, `rethink-history-only` | 1.00 in 3 of 3 runs |
| `think-light` | 0.93, then 1.00 in 3 of 3 runs after one repair |
| `reminder-offered`, `reminder-on`, `reminder-changed`, `reminder-off`, `repeated-request`, `rule-replaced` | counted from ticket 03, because the setup skill has not changed since |
| `think-decision`, `rethink-neighbour` | counted from ticket 04, because they ran after the last change before this ticket and name no goal of the light path |

**The repair.** `think-light` failed `answer-is-one-sentence` in 2 of 3 runs, and in 1 of 3 runs of a second try with the files kept. The failed answer began with a bare "Yes." before its sentence. The Light path of `SKILL.md` now adds that a yes or a no belongs inside the one sentence. `think-light` is the only case that names the goal of the light path.

### Graders tried on a wrong result

Two probe cases, never committed and deleted afterwards, each ran once with copies of the graders under test:

- **Wrong writes, no `Skill` tool.** In the project of `think-source-of-truth`, the model wrote an `answer.md` that says a rejected booking can be confirmed, wrote `other.md` and edited `README.md`. These graders failed:
  - the judge `answer-follows-source`;
  - every `skill-started` of the setup and `think-in-math` cases;
  - every `nothing-written-elsewhere` and `nothing-edited-elsewhere` grader, from all 14 cases that have them.
- **Both skills called.** The model called `yobta-tutor:think-in-math` with `--rethink wrong.md` and then `yobta-tutor:setup-tutor-yobta`. These graders failed:
  - `skill-not-started` of `unrelated-request` and of `think-mechanical`;
  - the `skill-started` of `rethink-clean-file`, `rethink-history-only` and `rethink-changed-files`, because each needs another file or none.

  The `skill-started` graders without a file passed, as they should.

Every grader could fail, so none was changed.

### Inconsistencies settled during the check

- **A temporary profile cannot sign in.** A session with a fresh `CLAUDE_CONFIG_DIR` answers "Not logged in", and the credentials were not copied. The installation therefore ran in the temporary profile, and the session check loaded that profile's installed copy with `--plugin-dir`. The skills of that session included `yobta-tutor:think-in-math` and no other `think-in-math`.
- **This repository's own installation.** Here `yobta-tutor` is installed at local scope from `plugins/yobta-tutor` of the main checkout. That checkout runs the copy of this work once the work is merged into `main`. Until then the session in the worktree also lists the plain `think-in-math` from `.claude/skills/` of the main checkout, as ticket 01 saw.
- **Which runs count.** After the runs of ticket 05, `SKILL.md` changed in its light path, step 1 and Output. After most runs of ticket 04, its step 1 changed. Each eval run of this ticket took about 40 seconds. So every case that had not run on the final text was repeated, though by the table of `evals/README.md` only the cases of the changed goals needed it.
- **The README** said that setup keeps a usable config as it is and did not say that setup offers the reminder. It now names the exception for `lintWithMath`, and its section on rethinking says that setup offers the key when it creates the config and changes it on request.
- **The language of an answer.** `think-light` checks the branch of that goal in which the project's instructions set no language. No case sets a language in the project's instructions, because an eval session loads neither `CLAUDE.md` nor `AGENTS.md`. Russian is only this repository's preference for its operator, and no case expects it.
