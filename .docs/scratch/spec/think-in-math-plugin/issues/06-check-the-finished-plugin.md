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

- [ ] **AC-SHIP:** After installation into a temporary profile, the list of skills contains `yobta-tutor:think-in-math`. The installed copy of the skill holds exactly `SKILL.md`, `EXAMPLES.md` and `rethink/RETHINK.md`. Both manifests pass `claude plugin validate --strict` and carry the descriptions quoted in ticket 01.
- [ ] **AC-OWN:** `.claude/skills/think-in-math/` is gone. `.docs/.yobta/tutor.json` is the text quoted in ticket 01. In a live session in this repository, a `Write` of a Markdown file brings the reminder of R-REMIND.
- [ ] **AC-GOALS:** Every goal in the final text of `think-in-math` is named in at least one case, and so are R-OFFER and R-ONREQUEST. Each case passes in 3 of 3 runs on `claude-opus-5-5`. The four reminder cases of R-GOALS check the call of the `Skill` tool by rule.
- [ ] **AC-DOCS:** The README names both skills, describes `lintWithMath` with its default of no reminder and states the exceptions of R-WRITTEN. Neither the README nor the setup skill says that `corrections` is the only setting. The setup skill names `lintWithMath`.
- [ ] Every relative link in the shipped files leads to an existing file inside the package.
- [ ] The files contain the config edits of ticket 01 word for word.

## Conditions and limits

- For AC-GOALS, the runs from tickets 03, 04 and 05 count for every case whose goals, and the files those goals rely on, have not changed since. Repeat only the others.
- The temporary profile leaves the maintainer's own Claude Code profile alone.
- **AC-KB** is not checked here. The knowledge base update runs after the implementation is merged, in its own branch, as the issue tracker instructions describe. It covers the plugin package, which still says setup is the only public skill, and the project config, the injection hook and running the checks.
- **Out of scope:** publishing the plugin, changing its version, Windows, Codex.
- **A-GUARD** stays untried: nobody can test the guard on this machine.
