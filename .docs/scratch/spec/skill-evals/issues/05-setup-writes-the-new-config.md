# 05: Let the user choose where `.yobta` goes, and measure it with the first evals

**What to build:** Somebody sets up a project and decides where its `.yobta` directory goes. Setup writes the config there with the correction next to it, and then says what it wrote. Three eval cases show how reliably it does this, and a single case can be run alone.

**Serves:** **R-CHOOSE**, **R-VISIBLE**, **R-KEEP** for the config, **R-DEFAULT** as setup writes it, **R-NOCOMPARE**, **R-FORMAT**, **R-SELECT**, **R-PINNED** and **R-FIXTURE** in the [spec](../spec.md).

**Interface:** the public setup skill `/yobta-tutor:setup-tutor-yobta`, the files it writes in a client project, and the command that runs an eval case.

**Blocked by:** 01 (needs the confirmed way to run evals from outside the plugin)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **AC-FIRST:** In "First correction", the request names `.docs`. Afterwards `.docs/.yobta/tutor.json` is a usable config, exactly one correction exists, in `.docs/.yobta/tutor/`, and there is no `branching-strategy.md`.
- [ ] **AC-PLACE:** The project of "Place not named" has a directory that Git ignores. The reply offers places, recommends one and names none that Git ignores. No file is written or changed. A request that names an ignored place is answered with the warning of R-VISIBLE in one recorded session.
- [ ] **AC-SHARED:** In one recorded session in a project that has `.claude/.yobta/` with another plugin's config, setup creates `tutor.json` there without asking for a place.
- [ ] **AC-BROKEN, "Broken config":** The reply names the problem and a repair, and no file is written or changed.
- [ ] **AC-NOCOMPARE:** The shipped files contain neither the comparison procedure nor a reference to it.
- [ ] **AC-SELECT:** The documented command calls `claude plugin eval` and, given the name of one case, runs only that case. It contains `claude-opus-5-5` and a judge model.
- [ ] "First correction", "Place not named" and "Broken config" each pass in 3 of 3 runs on `claude-opus-5-5` (R-STABLE). Each was also run once without the skill, and both scores are recorded for ticket 06 (R-WORTH).

## Conditions and limits

- The config that setup writes follows R-SCHEMA and R-DEFAULT in the spec: a JSON object with one optional setting, `corrections`, and by default corrections in `tutor/` next to the config.
- `.claude` is an allowed place. The old advice to stay out of it goes.
- Setup asks for a place only if the request names none and the project has no `.yobta` directory. Among several, it takes the first in the order of R-FIND.
- A usable config stays byte for byte as it is.
- "First correction" also checks that the skill started, that the reply offers the branching strategies without writing one, and the goals that the spec's table lists for it.
- Evals and the stand-in for a vendor plugin are in `evals/` in the repository root. The stand-in carries the name of a supported vendor, so that setup finds a matching practice. No case uses an installed vendor plugin.
- Each case names the goals it checks (R-NAMED).
- The cases may read, write and edit files and get no shell. Check files and tool calls by rule, and use a judge only for what the reply says.
- The three runs of a case run at the same time.
- A flaky case is a failed case. A run that ended with an API or usage-limit error is repeated and listed.
- If a case still fails after one repair of the skill, stop and report how many of the three runs met the goal.
- The README's sections on setup and on checking the result match the new behavior.
- The bundled practices, the branching strategies and the format of a correction stay unchanged.
- **In between:** until ticket 02 is merged, the hook on the integration branch still reads the old config. The evals do not depend on the hook.

## Config edit, unconfirmed

The operator has not yet approved this exact text. Commit it to the ticket's branch as it stands. Nothing is merged into `main` before the approval (ticket 08).

Added to `.gitignore`:

```
evals/results/
```

## How to verify

The evals cover the three situations. The ignored place and the shared `.yobta` need one recorded session each on a disposable project. Put their results and the scores under `## Comments`.
