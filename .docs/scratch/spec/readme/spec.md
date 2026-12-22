# Root README

Status: ready-for-agent

## Problem Statement

The repository has no README in its root, so its GitHub page does not say what the plugin is for. The plugin's own README explains every rule in about 1,900 words, and it installs only from a local checkout. A newcomer cannot quickly learn what the plugin solves, how to install it and how to use it.

## Solution

A very short `README.md` in the root answers three questions: what the plugin solves, how to install it and how to use it. It links to the plugin's README for everything else.

## Needs

| Name | Who | Need | Satisfied when |
| --- | --- | --- | --- |
| N-WHY | Newcomer | Decide whether the plugin is useful to them | The README names the problem and what the plugin does about it |
| N-INSTALL | Newcomer | Install the plugin without cloning the repository | The commands of the README install it from GitHub |
| N-USE | Newcomer | Get a first result | The README gives the command to run and an example request |
| N-LEAN | Operator | A README without filler | Every sentence helps to answer one of the three questions |

## Decisions of the operator

Source: the request of 2026-12-22, "i need the read me, very lean zero slop, what it solves, how to install, how to use".

| Name | Decision |
| --- | --- |
| D1 | The project gets the README it lacks. |
| D2 | It is very lean and has no filler. |
| D3 | It covers what the plugin solves, how to install it and how to use it. |

## Facts

| Name | Fact |
| --- | --- |
| F-PUBLIC | `yobta/tutor` is a public GitHub repository. Its root is a marketplace named `yobta-tutor` with one plugin, `yobta-tutor`. |
| F-BEHIND | On 2026-12-22 `origin/main` is 77 commits behind the local `main`. The plugin on GitHub has no `think-in-math` yet. |
| F-NAME | Public text calls the plugin `yobta-tutor`. Only internal documents may call it "Tutor". |
| F-PACKAGE | Clients receive only `plugins/yobta-tutor/`. A file in the root does not reach them. |

## Assumptions

- **A-ROOT:** "The read me" means the missing README in the root, not a rewrite of the plugin's README. The operator has not confirmed this.

## User Stories

1. As a newcomer, I want the first lines to name the problem, so that I can leave at once if I do not have it.
2. As a newcomer, I want commands I can copy, so that I can install the plugin without cloning the repository.
3. As a newcomer, I want to know which Claude Code version I need, so that I do not install a plugin that will not work.
4. As a new user, I want an example request, so that I know what to type after installing.
5. As a new user, I want to know that corrections are files in my repository, so that I commit them.
6. As a new user, I want to learn about `think-in-math`, so that I do not miss the second skill.
7. As a user with a special case, I want a link to the full reference, so that the short README can leave details out.
8. As the operator, I want each detail kept in one place, so that the two READMEs do not drift apart.

## Requirements

- **R-FILE** (D1, A-ROOT; N-WHY): The repository has a `README.md` in its root, written in English.
- **R-SOLVES** (D3; N-WHY): The README says that installed skills do not know the project's own rules, and that `yobta-tutor` corrects them per project without editing the vendor's files.
- **R-INSTALL** (D3, F-PUBLIC; N-INSTALL): The README gives these commands and says to run them in the project that will use the plugin:

  ```sh
  claude plugin marketplace add yobta/tutor
  claude plugin install yobta-tutor@yobta-tutor --scope project
  ```

- **R-RELOAD** (D3; N-INSTALL): The README says to restart Claude Code or run `/reload-plugins` after installing.
- **R-VERSION** (D3; N-INSTALL): The README names the oldest supported Claude Code version, which is the one under `engines` in the plugin's manifest.
- **R-SETUP** (D3; N-USE): The README gives the command `/yobta-tutor:setup-tutor-yobta` with one example request.
- **R-COMMIT** (D3; N-USE): The README tells the user to commit the files that setup writes.
- **R-THINK** (D3; N-USE): The README gives the command `/yobta-tutor:think-in-math` and says what the skill does.
- **R-LINK** (D2; N-LEAN): The README links to `plugins/yobta-tutor/README.md` for details.
- **R-LEAN** (D2; N-LEAN): Every sentence helps to answer one of the three questions, and no sentence repeats another.
- **R-NAME** (F-NAME; N-WHY): The README calls the plugin `yobta-tutor`. Exception: the repository address `yobta/tutor`.
- **R-TRUE** (D3; N-USE): No statement of the README contradicts the shipped plugin. Leaving out an exception that the plugin's README explains is not a contradiction.

### Prohibited outcomes

- **R-NOSLOP** (D2; N-LEAN): The README contains no badges, emoji, slogans, praise of the plugin, table of contents or description of the repository's files.
- **R-NOLIST** (D2; N-LEAN): The README does not list the bundled practices or their vendors. The plugin's README lists them.

### What stays unchanged

- **R-KEEP** (A-ROOT, F-PACKAGE; N-LEAN): Nothing under `plugins/`, `evals/`, `tests/` or `.claude-plugin/` changes, the plugin's version included.

There are no configuration edits.

## Expectations of people

- **E-PUSH** (F-BEHIND; N-INSTALL): The operator pushes `main` after the README is merged into it. There is no deadline and no exception. Until then the README is not on GitHub, and installing from there gives the older plugin.

## Implementation Decisions

The following draft meets the requirements. Its wording and headings are a proposal, except for the commands that the requirements quote.

````markdown
# yobta-tutor

Installed Claude Code skills don't know your project's rules. `yobta-tutor` corrects them per project without editing the vendor's files. You describe the behavior you want, it saves short Markdown corrections in your repository, and Claude gets them when the skill runs.

## Install

You need Claude Code 2.1.299 or newer. Run in your project:

```sh
claude plugin marketplace add yobta/tutor
claude plugin install yobta-tutor@yobta-tutor --scope project
```

Then restart Claude Code or run `/reload-plugins`.

## Use

Say what a skill should do differently:

```
/yobta-tutor:setup-tutor-yobta When breaking a spec into tickets, don't ask me to approve their sizes
```

Commit the files it writes. Run it again to change them.

To have Claude build a formal model of a problem before it answers:

```
/yobta-tutor:think-in-math Should we cache this query?
```

Configuration, limits and troubleshooting are in the [plugin's README](plugins/yobta-tutor/README.md).
````

### Affected consumers

| Consumer | Adjustment | Check |
| --- | --- | --- |
| GitHub's repository page | None. It shows the root README by itself. | C-PAGE |
| Knowledge base, the concept about the package | Its update after the merge adds the root README, what it covers and that it does not ship. | C-OKF |
| Knowledge base, the playbook for adding a vendor | None, because of R-NOLIST. | C-LEAN |
| Installed plugin, evals and hook tests | None. Nothing in them reads the root README. | C-KEEP |

## Testing Decisions

- A good check follows the README as a newcomer would and looks at the result.
- No new automated test is added. `evals/README.md` asks for no eval for this kind of change.
- The install commands are tried with a temporary `CLAUDE_CONFIG_DIR` in a temporary project, so that the operator's own installation stays as it is.
- C-PAGE and C-CURRENT can be checked only after E-PUSH. They do not hold up the merge.

## Acceptance Criteria

Before the merge:

- [ ] **C-FILE** (R-FILE): In a checkout of the implementation branch, `README.md` exists in the root and is in English.
- [ ] **C-SOLVES** (R-SOLVES): The text before the first install command states the problem, the correction per project and that the vendor's files stay unedited.
- [ ] **C-INSTALL** (R-INSTALL): The README contains both quoted commands verbatim and says to run them in the user's project. Run in that order with an empty temporary `CLAUDE_CONFIG_DIR` in a new Git project, both exit with 0. `claude plugin list` run there then shows `yobta-tutor@yobta-tutor`.
- [ ] **C-RELOAD** (R-RELOAD): The install section names both a restart and `/reload-plugins`.
- [ ] **C-VERSION** (R-VERSION): The version in the README equals the one under `engines` in the plugin's manifest, `2.1.299` on 2026-12-22.
- [ ] **C-USE** (R-SETUP, R-COMMIT, R-THINK): The README contains `/yobta-tutor:setup-tutor-yobta` with an example request, the advice to commit the written files, and `/yobta-tutor:think-in-math` with what it does. Both names match skills in the plugin's `skills` directory.
- [ ] **C-LINK** (R-LINK): The link to `plugins/yobta-tutor/README.md` leads to an existing file.
- [ ] **C-LEAN** (R-LEAN, R-NOSLOP, R-NOLIST): A reviewer assigns every sentence to one of the three questions, the link to details included under use. No sentence is left over or says the same as another. The README has none of the things that R-NOSLOP and R-NOLIST prohibit.
- [ ] **C-NAME** (R-NAME): `grep -niE 'tutor' README.md` shows no name for the plugin other than `yobta-tutor`. The address `yobta/tutor` and the skill name `setup-tutor-yobta` are allowed.
- [ ] **C-TRUE** (R-TRUE): A reviewer compares each statement with the plugin's README and skills and finds no contradiction.
- [ ] **C-KEEP** (R-KEEP): `git diff --stat main...HEAD -- plugins evals tests .claude-plugin` prints nothing on the implementation branch.

After the merge:

- [ ] **C-OKF** (R-FILE): After the knowledge base update, the concept about the package names the root README, and `okf-skills:validate` with `.docs/okf --strict` reports nothing.
- [ ] **C-PAGE** (R-FILE): After E-PUSH, `https://github.com/yobta/tutor` shows the README.
- [ ] **C-CURRENT** (R-INSTALL, R-THINK): After E-PUSH, the steps of C-INSTALL install a plugin that contains `think-in-math`.

## Why this suffices

- **N-WHY:** R-FILE puts the text where GitHub shows it, R-SOLVES gives the reason to use the plugin, and R-NAME keeps its name the same as in the commands.
- **N-INSTALL:** R-VERSION, R-INSTALL and R-RELOAD are all the steps from nothing to a loaded plugin. F-PUBLIC makes the address reachable, and E-PUSH makes the installed plugin match the README.
- **N-USE:** R-SETUP and R-THINK cover both skills of the plugin, R-COMMIT keeps the result, and R-TRUE makes the advice reliable.
- **N-LEAN:** R-LEAN, R-NOSLOP and R-NOLIST keep filler out. R-LINK gives details a place elsewhere, and R-KEEP keeps that place intact.

The requirements do not conflict: the short text only leaves out what the linked README already says.

## Out of Scope

- Shortening the plugin's README
- A license, a repository description on GitHub and a release
- Translations

## Further Notes

The work is one small file, so it needs no tickets.
