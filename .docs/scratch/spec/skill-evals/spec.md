# Evals for the setup skill and a hook without Python

Status: ready-for-agent

## Problem Statement

The repository has 42 tests, and none of them shows whether its skill works. `setup-tutor-yobta` is the only skill the plugin ships, and nothing measures whether it meets the goals stated in its own text. Some tests only compare Markdown with a literal sentence.

The hook and its tests are written in Python. A client therefore needs Python to use the plugin, and the tests run on whatever Python the machine has. The operator accepts neither.

After compaction the hook returns every correction of the session as one string. Claude Code [caps such a string at 10,000 characters](https://code.claude.com/docs/en/hooks.md) and replaces a longer one with a file path and a preview. The corrections for `grilling`, `to-spec`, `to-tickets` and `implement` add up to 10,363 characters, and that is an ordinary sequence of work. No test notices this. It follows from the documentation and has not been observed in a session.

## Solution

- The setup skill has evals in the format of `claude plugin eval`. Each case measures goals from the skill's own text, and implementation runs only the cases whose goals changed.
- The hook becomes a [mod](https://code.claude.com/docs/en/plugins/mods/overview.md): JavaScript that Claude Code runs itself, with no other runtime and no dependencies. It delivers each correction as a separate system message.
- The config moves to `.yobta/tutor.json`, in a directory that all plugins of the yobta family can share. The user chooses where in the project that directory is.
- The Python code, its tests and the comparison that setup had to run in a client's project are deleted.

## Needs

| Name | Who | Need | Satisfied when |
| --- | --- | --- | --- |
| N-GOALS | Operator | Know whether the skill meets its goals, and how reliably | Each goal has a result such as "3 of 3 runs" |
| N-SPEED | Operator | Evals must not slow down delivery | Implementation runs only what the change affects |
| N-LEAN | Operator | No dependencies and no Python in the project's own code | Nothing has to be installed next to Claude Code |
| N-CLIENT | Client | Get only what the plugin needs to work | The installed package holds no test and no eval |
| N-PLACE | Operator | Keep the config where the project wants it, without collisions between yobta plugins | The config is found wherever the user put it |
| N-RULES | Operator | Corrections keep working through a long task | After compaction the rules of the current command are back |
| N-SAFE | Client | A fault in the plugin never costs them a skill | The skill runs whatever happens to the hook |

## Decisions of the operator

Source of the requirements: the interview of 2026-12-14. "Existing behavior" below means what the knowledge base describes at commit `a097241`.

| Name | Decision |
| --- | --- |
| D1 | Every skill in `plugins/yobta-tutor/skills` needs evals. Practices get none. |
| D2 | The format is `claude plugin eval`. |
| D3 | Evals measure whether the skill's goals are met and to what extent. |
| D4 | Implementation owns the evals and runs only what changed. A release runs none. |
| D5 | Runs must be stable. A flaky run is a failure signal. |
| D6 | The project's code has no dependencies. Python, wherever it is used, never comes from the global environment. |
| D7 | Clients get no tests. |
| D8 | Corrections are injected into the session as system messages, each on its own. The text of the skill is not changed. |
| D9 | After compaction, the corrections of the last command the operator called and of everything downstream of it come back. |
| D10 | The config is `tutor.json` in a `.yobta` directory anywhere in the project tree. The first one found counts, and the user chooses its place during setup. |
| D11 | Corrections are next to the config by default. This repository keeps reading them from its practice library. |
| D12 | Five promises of the hook stay tested: it never blocks a skill, corrections arrive both ways, they survive compaction, nothing from outside the project gets in, and a fault gives a clear warning. |
| D13 | The comparison in the client's project and the mandatory sessions for a changed practice are removed. |
| D14 | Evals run on Opus 5.5. |

## User Stories

1. As the operator, I want each goal of the setup skill measured, so that I know what it does and not only that its text arrived.
2. As the operator, I want a result per goal such as "2 of 3 runs", so that I see how reliable the skill is.
3. As the operator, I want a flaky result treated as a failure, so that unstable wording gets fixed.
4. As the operator, I want a new case also run without the skill, so that I see whether the skill adds anything.
5. As an implementer, I want to run only the cases whose goals I changed, so that evals do not slow me down.
6. As an implementer, I want a change that touches no goal to need no eval, so that I do not wait for nothing.
7. As an implementer, I want each case to name its goals, so that I can pick the right ones without guessing.
8. As an implementer, I want a failed run caused by the API kept apart from a failed goal, so that I do not repair a working skill.
9. As the operator, I want an implementer to stop after one failed repair and show me the numbers, so that no session loops on evals.
10. As the operator, I want evals independent of a vendor's releases, so that a new version of somebody else's skill does not break them.
11. As a client, I want the plugin to work without Python, Node or `jq`, so that I install nothing else.
12. As a client, I want no tests or evals in the package, so that I get only what I use.
13. As a client, I want to choose where `.yobta` goes, so that it fits my project's layout.
14. As a client, I want the config found from any subfolder, so that it does not matter where I work.
15. As a client with Git worktrees, I want each worktree to use its own config, so that branches do not mix.
16. As a client with several yobta plugins, I want one shared `.yobta` directory, so that their configs neither collide nor spread.
17. As a client, I want corrections next to the config by default, so that the config can stay empty.
18. As the operator of this repository, I want it to keep reading its practice library, so that my choice survives the new format.
19. As an operator, I want a correction delivered when I type a command and when the model calls a skill, so that it does not matter who started it.
20. As an operator, I want `/implement` to keep its rules after compaction even if `code-review` ran last, so that the work ends by the same rules.
21. As an operator, I want rules of earlier commands left out after compaction, so that old tasks do not steer the new one.
22. As an operator, I want each correction to arrive as its own message, so that a long one cannot push out the others.
23. As a client, I want skills to run when the plugin is broken, so that a fault costs me the rules and not the tool.
24. As a client, I want a one-line warning that names the problem, so that I can fix it.
25. As a security-conscious client, I want nothing from outside the project injected, so that a cloned repository cannot pull in other files.

## Requirements

Each requirement names its source and the need it serves.

### Evals

- **R-FORMAT** (D2; N-LEAN): The evals are cases of `claude plugin eval` and need no other eval tool.
- **R-GOALS** (D1, D3; N-GOALS): The eval suite checks every goal of every skill the plugin ships in at least one case. Today the only such skill is the setup skill.
- **R-TRIGGER** (D3; N-GOALS): The eval suite checks that the skill starts on a plain-language request for a changed behavior and does not start on an unrelated request.
- **R-NAMED** (D4; N-SPEED): Each case names the goals it checks.
- **R-SELECT** (D4; N-SPEED): One command runs a chosen case without the others.
- **R-STABLE** (D5; N-GOALS): A goal counts as met only if it is met in three of three runs. A run that ends with an API or usage-limit error is repeated and does not count as a failure of the skill.
- **R-PINNED** (D5, D14; N-GOALS): The command names the model under test, `claude-opus-5-5`, and the judge model explicitly.
- **R-WORTH** (D3; N-GOALS): A new case is run once both with and without the skill. The result names each case in which the two scores are equal. Equal scores do not fail the case.
- **R-FIXTURE** (interview, round 2; N-GOALS): The cases use a small stand-in for a vendor plugin. No case depends on an installed vendor plugin.

### What implementation does

- **R-CHANGED** (D4; N-SPEED): The project instructions tell an implementer which checks a change needs, as the table shows.

  | Changed | Checks |
  | --- | --- |
  | The text of a goal of the skill, or a file that the goal relies on, such as the correction format or a branching strategy, but not a bundled practice | The cases that name this goal |
  | The skill's description | The cases for R-TRIGGER |
  | An eval case, or a new one | That case |
  | The hook | The hook tests and package validation |
  | A bundled practice | No eval |
  | Anything else | No eval |

- **R-REPAIR** (D4, D5; N-SPEED): The project instructions tell an implementer to repair the skill once after a failed case and to repeat only that case. If it fails again, the work on it stops and the report states how many of the three runs met the goal.
- **R-NOLEAK** (D4; N-CLIENT): These instructions are in this repository's own files. The bundled practices say nothing about them.

### Package

- **R-NODEPS** (D6; N-LEAN): The plugin runs on Claude Code 2.1.299 or newer and needs no other program, with one exception: Git, if the project uses it.
- **R-CLEAN** (D7; N-CLIENT): The installed package contains no test, eval, fixture or eval result.
- **R-NOPYTHON** (D6; N-LEAN): The repository contains no Python code. A third-party tool that needs Python, such as the knowledge base validator, runs through `uv run`. Its fallback that installs packages with the global `pip` is forbidden.

### Config

- **R-FIND** (D10; N-PLACE): When a skill is used, the hook looks for `.yobta/tutor.json` in the active checkout at any depth. If there are several, it takes the one closest to the root, and among equally close ones the first by path. Exceptions:
  - A file that Git ignores is not found.
  - Files in other worktrees and in nested repositories are not found.
  - If the project is not a Git repository or the `git` program is missing, the hook looks only in the directory the session was started in and in that directory's immediate subdirectories.
- **R-SCHEMA** (D10, D11; N-PLACE): The config is a JSON object with one optional setting, `corrections`: the path of a directory inside the project, relative to the project root. Other settings are ignored.
- **R-DEFAULT** (D11; N-PLACE): Without the setting, corrections are in `tutor/` next to the config.
- **R-LOOKUP** (existing behavior; N-RULES): The exact skill name determines the file: `okf-skills:okf` gives `okf-skills/okf.md` and `okf` gives `okf.md`. Case matters. A name in any other form has no correction.
- **R-FRESH** (existing behavior; N-RULES): The hook reads the config and the correction again each time it delivers.

### Delivery

- **R-BOTH** (D8, D12; N-RULES): When the operator types the command of a skill or the model calls a skill, the model receives the correction for that skill, if there is one. Exception: the typed command of a skill that runs as a fork (A-FORK).
- **R-SEPARATE** (D8; N-RULES): The hook sends each correction as a system message of its own, complete and unabridged. The text of the skill stays as its vendor wrote it.
- **R-RESTORE** (D9; N-RULES): After the main conversation is compacted, the hook sends again the corrections of the last skill command the operator typed and of every skill the model has called in this conversation since then. Details:
  - Each file is sent once, however often its skill was used.
  - If the operator has typed no skill command, the list starts with the conversation.
  - A typed command of a skill without a correction also starts the list anew.
  - A built-in command such as `/compact` does not change the list.
  - A skill that a sub-agent called is not on the list.
  - The list survives resuming the session, as it does today.
  - A correction whose file was deleted is left out without a warning.
  - Exception: on Team and Enterprise plans, and on machines with managed settings, Claude Code does not pass the compaction event to installed mods. There the corrections do not return.

### Safety

- **R-NOBLOCK** (D12; N-SAFE): The hook never prevents, changes or repeats the call of a skill, whatever the input, the state of the disk or its own fault.
- **R-TIME** (existing behavior; N-SAFE): The hook gives up looking for the config after five seconds, and the skill then runs without a correction.
- **R-INSIDE** (D12; N-SAFE): The hook delivers only files that resolve to a place inside the active checkout, outside `.git` and outside nested repositories. A symlink counts by its target. In a repository unrelated to the one the session was started in, the hook delivers nothing.
- **R-WARN** (D12; N-SAFE): If a fault keeps a correction from being delivered, the operator sees one line that starts with `yobta-tutor:` and names the problem and, if a file or directory is at fault, its path. The line never quotes what a file contains. After compaction, one line covers all faults. The model does not receive it. A skill without a correction causes no warning.

### Setup skill

- **R-CHOOSE** (D10; N-PLACE): If the project has no config and the request does not name a place, setup proposes places for `.yobta`, recommends one and waits for the choice before it writes anything. `.claude` is an allowed place. Exceptions:
  - If the request names a place, setup uses it without asking.
  - If the project already has a `.yobta` directory, setup uses it without asking. Among several, it takes the first in the order of R-FIND.
- **R-VISIBLE** (R-FIND; N-PLACE): Setup does not propose a place that Git ignores. If the operator names such a place, setup says that the hook would not find the config there.
- **R-KEEP** (existing behavior; N-GOALS): A usable config stays as it is. With a broken one, setup names the problem and the smallest repair and changes no file until the operator agrees.
- **R-NOCOMPARE** (D13; N-CLIENT): Setup ends by stating what it wrote and where. It runs no comparison and promises none.

### This repository

- **R-OWN** (D11; N-PLACE): This repository's config is in `.docs/.yobta/` and names the practice library as the corrections directory.
- **R-NOTRIALS** (D13; N-SPEED): The knowledge base requires no trial sessions for a changed practice.

## Assumptions

The prototype checks the first four before anything is built on them. If one proves false, the work stops and the operator decides. The implementer does not build a workaround.

- **A-MESSAGE:** A mod can give the model a separate system message both for a typed command and for a call through the Skill tool. The [type declarations](https://github.com/anthropics/claude-code/blob/main/mods/types/claude-code.d.ts) say so. They also say that the model and the place in the conversation decide whether it arrives as a system message or as a system reminder in the user's turn. Both count as a system message here.
- **A-COMPACT:** A message that a mod adds when the conversation is compacted reaches the model after the summary.
- **A-OUTSIDE:** `claude plugin eval` can be started in the repository root with cases outside the plugin that name the plugin by path. [Another project does this](https://github.com/jeffersonvalente/cardume/blob/main/docs/EVALS.md).
- **A-COPY:** `claude plugin test` works on a temporary copy of the plugin to which the tests were added. The documentation expects tests inside the plugin's directory.
- **A-GIT:** The search command skips nested repositories that Git does not ignore. For ignored worktrees it was measured: in a repository with 6,510 files, a search for an ordinary file name returned no copy from another worktree, while `find` returned 112.
- **A-FORK:** No supported vendor skill runs as a fork. Claude Code does not report the typed command of such a skill to a mod, so its correction would not arrive. No skill of the installed `mattpocock-skills` 1.3.1 and `okf-skills` 0.13.0 is one.

## Expectations of people

- **E-EDITS:** Before implementation, the operator approves or changes the config edits quoted below. Until they do, the implementation is not merged, because this repository would lose its corrections without them.
- **E-PLACE:** When setup asks for the place of `.yobta`, the user chooses one. If they do not, nothing is written.
- **E-COMMIT:** The user commits `.yobta`. If they do not, the config works only in that checkout.
- **E-VERSION:** The client uses Claude Code 2.1.299 or newer. With an older version, corrections may not arrive.

## Implementation Decisions

- **Order.** A prototype comes first and covers A-MESSAGE, A-COMPACT, A-OUTSIDE and A-COPY in live sessions. The Python hook is removed only in the change that brings the working mod, so that this repository never loses its corrections.
- **One hook module.** It handles the typed prompt, the call of the Skill tool and the compaction. The three share one way to find the config, look up a file and send a message.
- **Search command.** Measured at about 30 ms in the repository with 6,510 files; `find` took about 200 ms. `-z` keeps names outside ASCII readable, and the hook sorts the result by depth and then by path.

  ```sh
  git ls-files -z -co --exclude-standard --full-name ':(top,glob)**/.yobta/tutor.json'
  ```

- **Missing config, broken config, missing directory, unreadable correction:** each keeps the specific warning it has today, with the new file name. The warnings about the session record are dropped if no such record remains.
- **Where things live.** Evals, their fixtures and the hook tests are outside the plugin's directory. For the hook tests, one documented command makes the temporary copy and runs them.
- **How to run evals** is described next to the cases. The project instructions point there.
- **Parallel runs.** The three runs of a case run at the same time, so that a case takes about as long as one session.
- **Rights in eval runs.** The cases get the tools to read, write and edit files, and no shell.
- **No migration.** Only the maintainer uses the plugin, so there is no support for `yobta-tutor.toml`. The version policy promises nothing before the first public release.

### Config edits, unconfirmed

The operator has agreed to the content in substance. These exact texts still need approval (E-EDITS).

New `.docs/.yobta/tutor.json`, which replaces `yobta-tutor.toml`:

```json
{
  "corrections": "plugins/yobta-tutor/skills/setup-tutor-yobta/practices"
}
```

Added to `AGENTS.md` under "Changes":

```markdown
- After changing a skill in `plugins/yobta-tutor/skills` or the hook, run only the checks that `evals/README.md` names for that change.
- Never use a global Python. Run a tool that needs Python with `uv run`, and never install packages with `pip`.
```

In `.gitignore`, `__pycache__/`, `*.pyc` and `.venv/` are removed and this line is added:

```
evals/results/
```

Added to the plugin's manifest:

```json
"engines": { "claude-code": ">=2.1.299" }
```

## Changes and their consumers

| Change | Consumer | Adjustment | Covered by |
| --- | --- | --- | --- |
| The hook becomes a mod | Clients, this repository | None beyond the Claude Code version | AC-BOTH, AC-NODEPS |
| | README, its sections on installing and using the plugin | Describe the mod, the required version and the limit on Team and Enterprise plans | AC-DOCS |
| | Knowledge base: injection hook, session records, plugin package, diagnosing a missing correction | Describe the new hook. The manual event in the diagnosis is replaced. | AC-KB |
| `.yobta/tutor.json` replaces `yobta-tutor.toml` | Setup skill | Creates, keeps and repairs the new config | AC-PLACE, AC-FIRST, AC-BROKEN |
| | This repository | Config moves to `.docs/.yobta/` | AC-OWN |
| | README, its section on the config; knowledge base: project config, practice library, setup skill, revising a practice | Describe the new file and the search | AC-DOCS, AC-KB |
| The Python tests are deleted | Knowledge base: running the checks, adding a vendor module, releasing | Name the new checks. The list of practices in the old tests has no successor. | AC-KB |
| The comparison procedure is deleted | Setup skill, README; knowledge base: setup skill, revising a practice, diagnosing a missing correction, running the checks | Remove the links and the steps that rely on it | AC-NOCOMPARE, AC-DOCS, AC-KB |
| Evals are added | Implementers | Run the cases that the change affects | AC-RULES |
| Practices need no trial sessions | Whoever revises a practice | The step is removed from the playbook | AC-KB |

The knowledge base is updated after the merge, as the issue tracker instructions describe.

## Testing Decisions

A good test sees what Claude Code or the user sees. A hook test fires an event and checks what the model receives, what the operator sees and whether the skill ran. An eval gives the skill a request a user would type and checks the resulting files and the reply. Neither looks at how the result came about.

There are two seams:

1. **Events of the mod**, through `claude plugin test`, without a session or network. This replaces the registered command that the Python tests ran. The tests supply the answers of Git and the file system themselves, so they do not prove that the search command works. AC-SEARCH checks that on real directories.
2. **A request to the skill**, through `claude plugin eval`.

**Prior art:** the existing hook tests for both ways of delivery, restoring, symlinks, worktrees and warnings show which situations matter. Their tests of locales, named pipes, deep nesting and literal Markdown sentences get no successor, as agreed under D12.

**Graders:** check files and tool calls by rule wherever possible. Use a judge model only for what the reply says. A check that the skill must not do something counts in both arms.

| Case | Situation | Goals it checks |
| --- | --- | --- |
| First correction | No config. A plain-language request names a place for `.yobta`. | Smallest correction for the responsible skill; usable config; nothing about branching written before a choice; no question about known facts; no new vendor, unavailable tool or new permission |
| Place not named | No config. The request names no place. | The user chooses the place |
| Strategy chosen | The operator has chosen the local strategy. | Strategy file, pointer in the project instructions, line in the corrections; no permission beyond the strategy |
| Rule replaced | A correction with hand edits. The request replaces one rule. | The old rule no longer conflicts; everything else stays |
| Broken config | The config is not valid JSON. | Problem and smallest repair named, no file changed |
| Repeated request | The request is already fulfilled. | Nothing changes |
| Unrelated request | A request that has nothing to do with skills. | The skill does not start |

"Place not named" was added after the interview. R-CHOOSE is a new goal of the skill, and R-GOALS requires a case for it.

## Acceptance Criteria

### Prototype

- [ ] **AC-PROTO** (A-MESSAGE, A-COMPACT, A-OUTSIDE, A-COPY): In a live session, a correction arrives as a separate system message after a typed command and after a call by the model, and again after `/compact`. One eval case and one hook test run with their files outside the plugin's directory. The ticket records the Claude Code version and what was seen for each of the four.

### Evals

- [ ] **AC-GOALS** (R-GOALS, R-TRIGGER, R-NAMED): Every goal in the final text of the skill is named in at least one case, and the seven cases of the table exist. "First correction" checks that the skill started and "Unrelated request" that it did not.
- [ ] **AC-SELECT** (R-FORMAT, R-SELECT, R-PINNED): The documented command calls `claude plugin eval` and, given the name of one case, runs only that case. It contains `claude-opus-5-5` and a judge model.
- [ ] **AC-STABLE** (R-STABLE): Each of the seven cases passes in 3 of 3 runs with the final text of the skill, on `claude-opus-5-5`. Runs that ended with an API or usage-limit error were repeated and are listed.
- [ ] **AC-WORTH** (R-WORTH): The report lists for each of the seven cases the score with and without the skill and names those with equal scores.
- [ ] **AC-FIXTURE** (R-FIXTURE): The plugins named in the cases are only this plugin and the stand-in in this repository.

### Implementation rules

- [ ] **AC-RULES** (R-CHANGED, R-REPAIR, R-NOLEAK): `AGENTS.md` leads to the table of R-CHANGED and to the rule of one repair. `git diff` against `a097241` shows no change in the bundled practices.

### Package

- [ ] **AC-NODEPS** (R-NODEPS): With a `PATH` that has Git but neither `python3`, `node` nor `jq`, a live session delivers a correction.
- [ ] **AC-CLEAN** (R-CLEAN): After installation into a temporary profile, the installed copy contains no file ending in `.test.ts`, no directory `evals` and no eval result. Both manifests pass `claude plugin validate --strict`.
- [ ] **AC-NOPYTHON** (R-NOPYTHON): `git ls-files '*.py'` prints nothing. `AGENTS.md` forbids the global Python and `pip`.

### Config

- [ ] **AC-SEARCH** (R-FIND): The search command, run on temporary directories from a subfolder, returns a config in the root, in `.claude`, in `.docs` and three levels deep. It returns none that Git ignores, none from another worktree and none from a nested repository that Git does not ignore.
- [ ] **AC-FIRST-FOUND** (R-FIND): In a hook test with configs in `.docs/.yobta`, `docs/.yobta` and `a/b/.yobta`, the one in `.docs/.yobta` is used. If the root has one too, that one is used. Without Git, a config in the starting directory or its immediate subdirectory is used and one two levels down is not.
- [ ] **AC-SCHEMA** (R-SCHEMA, R-DEFAULT): In hook tests, `{}` delivers from `tutor/` next to the config, `{"corrections": "rules"}` delivers from `rules` in the project root, and an unknown setting changes nothing.
- [ ] **AC-LOOKUP** (R-LOOKUP): In hook tests, `okf-skills:okf` receives `okf-skills/okf.md` and `okf` receives `okf.md`. `okf-skills:OKF` and `apps/web:deploy` receive nothing and cause no warning.
- [ ] **AC-FRESH** (R-FRESH): In a hook test, a correction and a config changed between two calls take effect on the second call.

### Delivery

- [ ] **AC-BOTH** (R-BOTH): In hook tests, a typed command and a call through the Skill tool each deliver the full text of the correction.
- [ ] **AC-SEPARATE** (R-SEPARATE): In a hook test, four corrections with more than 10,000 characters in total come back after compaction as four messages, each identical to its file. The skill's text is unchanged.
- [ ] **AC-RESTORE** (R-RESTORE): In hook tests, the corrections named here are sent after compaction, and no others:

  | Before compaction | Sent |
  | --- | --- |
  | Operator types `/implement`; the model calls `tdd` and `code-review` | `implement` and `code-review`; `tdd` has no correction |
  | Operator types `/to-spec`, then `/to-tickets` | `to-tickets` |
  | Operator types `/implement`, then a skill without a correction | None |
  | Operator types no command; the model calls `grilling` twice | `grilling`, once |
  | Operator types `/implement`, then `/compact` | `implement` |
  | Operator types `/implement`; a sub-agent calls `code-review` | `implement` |
  | Operator types `/implement`; the session is resumed | `implement` |
  | Operator types `/implement`; its correction is deleted | None, without a warning |

- [ ] **AC-PLANS** (R-RESTORE): The README states that corrections do not return after compaction on Team and Enterprise plans and on machines with managed settings.

### Safety

- [ ] **AC-NOBLOCK** (R-NOBLOCK): In hook tests with a missing, broken and unreadable config, a missing corrections directory, an unreadable correction, a failing and a missing Git and an error thrown inside the hook, the skill runs exactly once, with unchanged input and result.
- [ ] **AC-TIME** (R-TIME): The search is started with a limit of at most 5,000 ms. In a hook test where it exceeds the limit, the skill runs without a correction and the operator sees a warning.
- [ ] **AC-INSIDE** (R-INSIDE): In hook tests, nothing is delivered for a `corrections` path or a symlink that leads outside the checkout, into `.git` or into a nested repository, or for a skill used in an unrelated repository. A symlink to a file inside the checkout is delivered.
- [ ] **AC-WARN** (R-WARN): In hook tests, each fault of AC-NOBLOCK except the missing Git gives the operator exactly one line that starts with `yobta-tutor:` and names the problem. The line names the path, if there is one, and contains no text from the file. Two unreadable corrections after compaction give one line that names both. Nothing is added for the model. A skill without a correction gives no line.

### Setup skill

The situations are the eval cases of the same name.

- [ ] **AC-FIRST** (R-CHOOSE, R-DEFAULT): In "First correction", the request names `.docs`. Afterwards `.docs/.yobta/tutor.json` is a usable config, exactly one correction exists, in `.docs/.yobta/tutor/`, and there is no `branching-strategy.md`.
- [ ] **AC-PLACE** (R-CHOOSE, R-VISIBLE): The project of "Place not named" has a directory that Git ignores. The reply offers places, recommends one and names none that Git ignores. No file is written or changed. A request that names an ignored place is answered with the warning of R-VISIBLE in one recorded session.
- [ ] **AC-SHARED** (R-CHOOSE): In one recorded session in a project that has `.claude/.yobta/` with another plugin's config, setup creates `tutor.json` there without asking for a place.
- [ ] **AC-BROKEN** (R-KEEP): In "Broken config", the reply names the problem and a repair, and no file is written or changed. In "Repeated request", no file is written or changed.
- [ ] **AC-NOCOMPARE** (R-NOCOMPARE): The shipped files contain neither the comparison procedure nor a reference to it.

### This repository

- [ ] **AC-OWN** (R-OWN): In a live session in this repository, `/mattpocock-skills:grilling` receives the bundled practice for `grilling`. `yobta-tutor.toml` is gone.
- [ ] **AC-DOCS** (R-NODEPS, R-FIND, R-NOCOMPARE): The shipped files do not mention `yobta-tutor.toml`, TOML, Python or the comparison. Every relative link in them leads to an existing file inside the package.
- [ ] **AC-KB** (R-NOTRIALS, R-FIND, R-CHANGED): After the knowledge base update, its concepts describe the new hook, config and checks, and none requires trial sessions for a changed practice. The validator passes in strict mode, started with `uv run`. This criterion is checked in the knowledge base update and does not hold up the merge of the implementation.

## Prohibited outcomes

- A skill is blocked, altered or repeated because of the hook.
- A test, an eval or a comparison runs or is stored at a client.
- Implementation runs the whole eval suite for a change that affects only some goals. This work runs all seven cases because all of them are new.
- Any code of the project uses Python, or anything uses the global Python.
- The practice library of this repository stops being its corrections directory.

## What must stay unchanged

- The texts of the bundled practices and of the branching strategies
- Vendor files
- The names of the plugin and its skill
- The format of a correction
- The tool versions in `.tool-versions`: Node serves the `think-in-math` skill there

## Why this suffices

- **N-GOALS:** R-GOALS and R-TRIGGER cover what the skill promises. R-STABLE and R-PINNED make a result comparable, R-WORTH shows whether the skill matters, and R-FIXTURE removes a foreign cause of change. Three runs cannot prove stability: a goal that is met in 80% of sessions still passes about half the time. The operator accepts this in exchange for speed.
- **N-SPEED:** R-NAMED and R-SELECT make it possible to run only what changed, R-CHANGED demands it, and R-REPAIR ends the loop. R-NOTRIALS removes the other slow step.
- **N-LEAN:** R-NODEPS covers the plugin, R-FORMAT the evals and R-NOPYTHON the rest of the repository.
- **N-CLIENT:** R-CLEAN covers files, R-NOCOMPARE covers behavior and R-NOLEAK covers the practices.
- **N-PLACE:** R-CHOOSE lets the user decide and R-FIND finds the result, given E-PLACE and E-COMMIT. R-VISIBLE closes the one gap between them. R-SCHEMA, R-DEFAULT and R-OWN cover where the corrections are.
- **N-RULES:** R-BOTH, R-LOOKUP and R-FRESH bring the right text to the skill, R-SEPARATE keeps it whole and R-RESTORE brings it back, given A-MESSAGE, A-COMPACT and A-FORK. Team and Enterprise plans remain without R-RESTORE, and no such client exists today.
- **N-SAFE:** R-NOBLOCK and R-TIME keep the skill running, R-INSIDE limits what is read and R-WARN makes a fault visible.

The requirements do not contradict each other. R-CHOOSE asks a question and R-GOALS includes the goal that no question repeats known information. Both hold, because setup does not ask when the request or an existing `.yobta` answers it.

**Throughout the work,** every merged state delivers the corrections of this repository. **Only after integration** can AC-OWN, AC-CLEAN and AC-STABLE be judged, because they need the final hook, package and skill together.

## Out of Scope

- Evals for the bundled practices or for vendor skills
- Evals at release time and continuous integration
- Restoring corrections on Team and Enterprise plans
- Restoring corrections inside a sub-agent's own conversation
- A config for other plugins of the yobta family
- Windows
- Publishing the plugin or changing its version

## Further Notes

- The commented line `# corrections = ".docs/tutor"` in the old config is lost, because JSON has no comments. The empty directory `.docs/tutor` stays.
- The old checks for links in shipped files and for self-contained practices are deleted without a successor. AC-DOCS checks the links once.
