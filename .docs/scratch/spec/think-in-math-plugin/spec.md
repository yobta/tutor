# Think in Math in the plugin, with a reminder the project turns on

Status: resolved

## Problem Statement

The `think-in-math` skill lives in this repository's `.claude/skills/`, outside the plugin. Clients of `yobta-tutor` do not get it.

Its reminders to rethink written Markdown break the plugin's conventions:

- A PostToolUse hook in `sh` and a Stop hook in Node do the work. The plugin otherwise needs nothing but Git, and its one hook is a mod.
- The Stop hook comes from the skill's frontmatter. It is off until the skill is called in a session.
- The PostToolUse hook skips everything under `worktrees`. The branching strategy therefore carries a line that makes agents rethink by hand in a worktree.
- The capsule carries Codex files that the plugin does not support.

No project can turn the reminders off, and no project can choose which files they cover.

## Solution

- The skill moves into the plugin and is called `yobta-tutor:think-in-math`. The plugin's copy is its only source.
- The mod of the plugin gives the reminder. When the model writes a file whose extension the project lists, the model reads a reminder to rethink it.
- The project lists the extensions under one key of `tutor.json`, `lintWithMath`. Without the key, nothing happens.
- Setup offers the key when it creates a config and on request.
- The old hooks, their scripts and the Codex files are deleted.
- Every goal of the skill gets an eval case, as the project requires of every skill the plugin ships.

## Needs

| Name | Who | Need | Satisfied when |
| --- | --- | --- | --- |
| N-SHIP | Client | Get `think-in-math` with the plugin | The installed plugin offers the skill |
| N-LEAN | Operator | The plugin keeps needing nothing but Git | No script of the skill needs Node, `sh` or another runtime |
| N-OPTIN | Client | Decide whether written files are rethought and which ones | Without the key no reminder arrives. With it, a reminder arrives exactly for the listed extensions |
| N-WHERE | Operator | Reminders also work in worktrees and for sub-agents | A file written in a worktree, by any agent, gets its reminder |
| N-SAFE | Client | The reminder never costs a tool call | Every call runs once and returns its own result |
| N-GOALS | Operator | Know whether the skill meets its goals | Every goal has a result such as "3 of 3 runs" |

## Decisions of the operator

Source of the requirements: the interview of 2026-12-21, its rounds named in brackets. In round 3 the operator handed the design of D11 to the LLM. After it was proposed, the operator moved on to the spec. The prototype then revised R-WRITTEN and R-ONCE.

| Name | Decision |
| --- | --- |
| D1 | "Math linting" means a rethink: `think-in-math --rethink` of written files. A rethink the model or the operator calls works with or without the key. (round 1) |
| D2 | The plugin's copy of the skill is its only source. No file of this repository names another repository as its source. (rounds 1, 3) |
| D3 | The skill keeps the name `think-in-math`. (round 1) |
| D4 | Codex support is removed. Support for other harnesses is out of scope. (round 1) |
| D5 | The hook follows the plugin's conventions: it is part of the mod and needs nothing but Git. (request) |
| D6 | One flat key, `lintWithMath`, holds an array of file extensions. (rounds 1, 3) |
| D7 | If the array is found, the hook proceeds. Otherwise the call continues without side effects. (round 1) |
| D8 | An element is a string that starts with a dot. It matches the end of a file name, case included. Any other element is skipped. An empty array matches nothing. (round 2) |
| D9 | The reminder reaches the agent that wrote the file, a sub-agent included. The key comes from the config of the checkout that holds the file, if that checkout belongs to the session's repository. The line about worktrees leaves the branching strategy. (round 2) |
| D10 | A written file with a listed extension gets a reminder. Nothing blocks the end of a turn. A write through Bash counts too. (round 3) |
| D11 | The LLM designs how Bash writes are found, how a loop is prevented and what a fault does. (round 3) |
| D12 | The hook filters nothing else. The skill's own rules decide what a rethink skips. (rounds 2, 3) |
| D13 | The skill knows nothing about the key. A rethink of named files accepts any extension. A rethink without files and the search for neighbours stay with `.md`. (round 2) |
| D14 | Setup offers the key when it creates a config and when the operator asks. It recommends `[".md"]` and waits for the choice. (rounds 1, 2) |
| D15 | This repository sets the key and deletes its copy in `.claude/skills/`. (round 2) |
| D16 | Evals follow the project's rule: every goal of every skill the plugin ships is checked in at least one case. (spec, S1) |
| D17 | The tests use the two existing seams. (spec, S2) |
| D18 | The configuration edits quoted in this spec are approved word for word. (spec, S3) |

## User Stories

1. As a client, I want `think-in-math` to come with `yobta-tutor`, so that I install one plugin and not a copied folder.
2. As a client, I want to call the skill as `/yobta-tutor:think-in-math`, so that it cannot be confused with a skill of the same name from another plugin.
3. As a client, I want the skill to need nothing but Claude Code and Git, so that I install no Node.
4. As a client, I want no reminder unless my project asks for one, so that the plugin does not change how the model works by surprise.
5. As a client, I want to list the extensions that get a reminder, so that I can add `.mdx` or leave out everything but `.md`.
6. As a client, I want a typo in one extension to leave the others working, so that one mistake does not silently switch the feature off.
7. As a client, I want a broken or missing key to stay silent, so that projects without the feature see no warnings.
8. As an operator, I want a reminder right after the model writes a listed file, so that the model rethinks while the file is fresh.
9. As an operator, I want a write through Bash to count, so that `sed -i`, a heredoc or a generator does not get past the reminder.
10. As an operator, I want one reminder per tool call with all its files, so that a command that writes several files does not flood the context.
11. As an operator, I want no second reminder for a file in the same prompt, so that the fix of a rethink does not start another rethink.
12. As an operator, I want a new prompt to make every file eligible again, so that a later edit of the same file is rethought too.
13. As an operator working in worktrees, I want the reminder in a worktree as well, so that agents no longer need a manual rule.
14. As an operator, I want a sub-agent that writes a file to get the reminder itself, so that the agent with the context does the rethink.
15. As an operator, I want each worktree's own config to decide, so that a branch can try another list.
16. As an operator, I want no reminder for a file in an unrelated repository, so that work elsewhere is not steered by this project's config.
17. As a client, I want a failing Git or a slow disk never to break a tool call, so that the reminder costs at most itself.
18. As a client, I want one warning per session if the reminder cannot work, so that I learn of the fault without noise on every call.
19. As a client, I want a rethink I call by hand to work without the key, so that the key only governs the automatic reminder.
20. As a client, I want setup to offer the key when it creates my config, so that I learn the feature exists.
21. As a client, I want to ask setup to turn the reminder on, change the list or turn it off, so that I need not edit JSON by hand.
22. As a client, I want setup to write the key only after I agree, so that nothing is enabled behind my back.
23. As a client on a Team or Enterprise plan, I want the reminder to work, so that my plan does not cost me the feature.
24. As the operator, I want every goal of `think-in-math` measured, so that a change to its text shows what it broke.
25. As an implementer, I want to run only the cases whose goals I changed, so that evals do not slow me down.
26. As the operator, I want this repository to use the plugin's copy, so that it runs what clients run.
27. As a reader of the branching strategy, I want no rule that the hook now covers, so that the instructions say only what agents must do.

## Requirements

Each requirement names its source and the need it serves.

### The skill in the plugin

- **R-SHIP** (D2, D3; N-SHIP): The plugin ships the skill under its skills directory. Claude Code lists it as `yobta-tutor:think-in-math`.
- **R-FILES** (D4, D5; N-LEAN): The shipped skill consists of `SKILL.md`, `EXAMPLES.md` and `rethink/RETHINK.md`. It contains no script, no hook registration and no file for Codex.
- **R-NOFRONTHOOKS** (D5; N-LEAN): The frontmatter of `SKILL.md` declares no hooks.
- **R-SKILLTEXT** (D1, D10, D13; N-OPTIN): The Rethink section of `SKILL.md` states the following:
  - The plugin's hook reminds the model after it writes a file whose extension the project's `lintWithMath` lists.
  - Without the key, no reminder arrives.

  The sentences about the Stop hook, about Codex and about a duty in a harness without hooks are removed.
- **R-ANYFILE** (D13; N-OPTIN): A rethink of named files accepts a file of any extension. A rethink without named files and the search for neighbours still take `.md` files only.
- **R-NOSOURCE** (D2; N-SHIP): No file of this repository names another repository as the source of the skill.

### The key

- **R-KEY** (D6, D8; N-OPTIN): `tutor.json` accepts an optional key `lintWithMath`. Its value is an array. Each element that is a string starting with a dot is an extension. Other elements are skipped. `corrections` and the rule that ignores unknown keys stay as they are.
- **R-OFF** (D7; N-OPTIN): In each of these cases the hook adds nothing to the model's context and shows the operator no line for the reminder:
  - no config;
  - a broken config;
  - no `lintWithMath`;
  - a value that is not an array;
  - a fault, such as a failing Git, that keeps the hook from reading the config.
- **R-WHICH** (D9; N-WHERE): For a written file, the hook reads the config that the existing search picks in the checkout that holds the file. Exception: if that checkout does not belong to the repository the session was started in, the file gets no reminder. Without Git, the existing rule for a project without Git applies.

### The reminder

- **R-WATCH** (D10, P-SUBAGENT, P-ERROR, P-MULTIEDIT; N-OPTIN, N-WHERE): The hook looks at every finished call of `Write`, `Edit`, `MultiEdit`, `NotebookEdit` and `Bash`, in the main conversation and in sub-agents. Exceptions:
  - A denied call gets nothing.
  - A call of `Write`, `Edit`, `MultiEdit` or `NotebookEdit` that ended with an error gets nothing.
  - A `Bash` call counts whether or not it ended with an error.
- **R-WRITTEN** (D10, D11, P-GIT, P-MTIME, P-BACKGROUND; N-OPTIN): The written files of a call are:
  - for `Write`, `Edit` and `MultiEdit`, the file in `file_path`;
  - for `NotebookEdit`, the file in `notebook_path`;
  - for `Bash`, each file in the active checkout that Git lists as changed or untracked after the call and did not list before the call;
  - for `Bash`, also each file in that list whose state or modification time changed during the call.

  Git lists every untracked file on its own, also inside an untracked directory.

  Exceptions for `Bash`:
  - files that Git ignores are not seen;
  - files outside the active checkout are not seen;
  - without Git, no file is seen;
  - a write that lands after its call returned, as with a background command, is seen only if it lands during a later `Bash` call, and that call's reminder names it;
  - a file that another process writes during the call is named as well.
- **R-MATCH** (D8; N-OPTIN): A written file counts if its name ends with one of the extensions.
- **R-REMIND** (D10, D11, P-CONTEXT; N-OPTIN): For a call with counted files, the model reads one reminder after the tool's result. The operator does not see it. Its text is the following, with the files separated by spaces:

  ```
  You have just written <files>. Before you end this turn, call the Skill tool: yobta-tutor:think-in-math with --rethink and these files. Skip it only if this write was itself the fix from a rethink. The hook started this rethink: write only the files the command of this turn lets you write, and give the proposed text for the rest.
  ```

- **R-PATH** (D11; N-WHERE): A file inside the session's current directory is named by its path from there. Any other file is named by its absolute path.
- **R-ONCE** (D11, P-PROMPT; N-OPTIN): A file is named in at most one reminder per agent between two prompts of the operator. A prompt of the operator is one typed, sent over Remote Control or sent through the SDK. A task notification or a plugin's prompt does not count. A sub-agent keeps its own list for as long as it runs.
- **R-NOFILTER** (D12; N-OPTIN): The hook applies no filter beyond R-WATCH, R-WRITTEN, R-MATCH and R-ONCE.
- **R-NOBLOCK** (D11; N-SAFE): The hook never prevents, changes or repeats a tool call. The tool's result reaches the model unchanged, with at most the reminder added.
- **R-TIME** (D11; N-SAFE): The hook stops finding the files and the config of one call after five seconds. That call then gets no reminder. A `Bash` call whose first look at the changes runs out of time is run without it.
- **R-WARN** (D11; N-SAFE): After the hook has read the key, a fault that keeps a reminder from being given shows the operator one line per session. The line starts with `yobta-tutor:`, names the problem and never quotes a file. The model does not receive it. A fault is a failing Git or disk, the time limit or an error inside the hook.
- **R-CORRECTIONS** (D5; N-SAFE): The delivery of corrections, its warnings and its tests stay as they are.

### Setup

- **R-OFFER** (D14; N-OPTIN): When setup creates a config, it offers the reminder. It explains what the key does, recommends `[".md"]` and writes the key only after the operator agrees.
- **R-ONREQUEST** (D14; N-OPTIN): When the operator asks to turn the reminder on, to change its extensions or to turn it off, setup makes that change and nothing else in the config. Turning it off removes the key. This is the one exception to the rule that setup keeps a usable config as it is.
- **R-SETUPTEXT** (D6; N-OPTIN): Setup's description of the config names `lintWithMath` beside `corrections`.

### Evals

- **R-GOALS** (D16; N-GOALS): Every goal in the final text of `think-in-math` is checked in at least one case. Among them are these goals of the reminder:
  - with the key, a written listed file leads to a call of the skill with `--rethink` and that file;
  - without the key, no such call follows;
  - a file whose extension is not listed leads to no such call;
  - a file written through `Bash` leads to the call.
- **R-SETUPGOALS** (D16; N-GOALS): R-OFFER and R-ONREQUEST are checked in cases of the setup skill.
- **R-CHANGED** (D16; N-GOALS): The table in `evals/README.md` names the cases a change of `think-in-math` needs, by the same rules as for the setup skill.

### This repository

- **R-OWN** (D15; N-SHIP): This repository's config holds the key, as quoted under configuration edits. The copy in `.claude/skills/think-in-math/` is deleted.
- **R-STRATEGY** (D9; N-WHERE): The branching strategy no longer tells agents to rethink by hand in a worktree.
- **R-NONODE** (D5; N-LEAN): `.tool-versions` no longer pins Node.

## Assumptions

- **A-GUARD:** The built-in guard on Team and Enterprise plans and with managed settings leaves `tool.call` running. The [administration page](https://code.claude.com/docs/en/plugins/mods/admin.md) does not list it among the switched-off hooks. Nobody can try this on this machine.

## What the prototype showed

The prototype is commit `3b07c6a2f86d9a7fe8e11856639d500bad9e8abb` of this branch. It was seen with Claude Code 2.1.354 in `claude -p` sessions, in a throwaway repository and in a worktree of this one. Each name is cited by the requirements that rely on it.

- **P-CONTEXT:** A `context` added to the result of `tool.call` reaches the model after `Write`, `Edit` and `Bash`. The model quoted each marker.
- **P-SUBAGENT:** Inside a sub-agent the same holds, and `agentId` is set. In the main conversation it is absent. In a sub-agent with a worktree of its own, `$.session.cwd()` names that worktree, and `$.session.root()` still names the session's directory.
- **P-GIT:** `git status --porcelain -z --untracked-files=all`, run through `$.process.run`, names each untracked file, also inside untracked directories. It leaves out ignored files. It took 10–32 ms per call.
- **P-VCS:** `$.vcs.status` names an untracked directory as one entry, such as `notes/`. It therefore misses an append to a file inside an untracked directory. It took 41–76 ms per call, in this repository too.
- **P-MTIME:** The modification time from `$.fs.stat` changed when `sed -i` wrote again to a file that was already changed.
- **P-ERROR:** A `Bash` call that exits with 1 has `isError` set. The file it wrote is in Git's list.
- **P-BACKGROUND:** A background `Bash` call returned before its write. The write showed up in the list of the next `Bash` call that was running when it landed.
- **P-PROMPT:** `prompt.submit` fires for the operator's prompt, with origin `sdk` in `claude -p`, and for a task notification, with origin `task-notification`.
- **P-MULTIEDIT:** `MultiEdit` is not among the tools of 2.1.354. A matcher that names it loads and works.

## Expectations of people

- **E-OPTIN:** A client who wants the reminder sets the key, by hand or through setup. If they do not, nothing changes for them.
- **E-COMMIT:** The client commits the config. If they do not, the key works only in that checkout.

## Implementation Decisions

- **Order.** The old capsule is deleted only in the change that brings the working reminder, so this repository never works without one.
- **One mod.** The reminder joins the existing module. It shares the existing search for the config, starting from the directory of the written file rather than the session's current directory.
- **Finding Bash writes** runs `git status --porcelain -z --untracked-files=all` in the active checkout before and after the call, and compares the modification times of the listed files. `$.vcs.status` was rejected, because it misses writes inside untracked directories and is slower (P-GIT, P-VCS).
- **Lists of reminded files** live in the mod's memory, one per agent. A prompt clears the main conversation's list. Nothing is stored on disk.
- **The warning of R-WARN** is remembered for the session, so that it shows once.
- **The look at the changes for `Bash`** happens only when the key is set in the active checkout. Projects without the key pay nothing.
- **No migration.** Nothing reads the old capsule's state files. They stay in the temporary directory until the system removes them.

### Configuration edits

The operator approved these exact texts (D18).

`.docs/.yobta/tutor.json`, whole:

```json
{
  "corrections": "plugins/yobta-tutor/skills/setup-tutor-yobta/practices",
  "lintWithMath": [".md"]
}
```

Removed from `.docs/agents/branching-strategy.md`:

```markdown
- After writing Markdown in a worktree, call `think-in-math` with `--rethink` and the files. Its reminder does not look inside worktrees.
```

Removed from `.tool-versions`:

```
nodejs 26.12.0
```

The `description` of the plugin's manifest:

```json
"description": "Set up and apply project-specific instructions for installed Claude Code skills, and think in math before writing."
```

The `description` of the plugin's entry in the marketplace manifest:

```json
"description": "Adapt installed skills to a project's workflow with per-skill corrections, and think in math before writing."
```

## Changes and their consumers

| Change | Consumer | Adjustment | Covered by |
| --- | --- | --- | --- |
| The skill moves into the plugin | Clients | They get the skill | AC-SHIP |
| | This repository | It uses the plugin's copy, and its own is deleted | AC-OWN |
| | README | It describes the second skill, the key and the limits of R-WRITTEN | AC-DOCS |
| | Knowledge base: plugin package, which says setup is the only public skill | Describe both skills | AC-KB |
| The old hooks are deleted | `.tool-versions` | Node is no longer pinned | AC-NONODE |
| | Branching strategy | The line about worktrees is removed | AC-STRATEGY |
| `lintWithMath` is added | Setup skill | Offers and changes the key. Its rule for a usable config gets the exception, and its description of the config names the key | AC-OFFER, AC-ONREQUEST, AC-DOCS |
| | README, knowledge base: project config | `corrections` is no longer the only setting | AC-DOCS, AC-KB |
| The mod gives the reminder | Hook tests and their stand-in | They cover the new events and answers | AC-WATCH to AC-WARN |
| | Knowledge base: injection hook | Describe the new event, its rules and its warning | AC-KB |
| | `RETHINK.md`, which recognises a rethink the hook started by the reason it gives | The reminder keeps that sentence | AC-REMIND |
| Evals for `think-in-math` | `evals/README.md`; knowledge base: running the checks | The table and the playbook name the new cases | AC-CHANGED, AC-KB |
| The plugin's descriptions change | Marketplace and plugin manifests | New texts | AC-SHIP |

The knowledge base is updated after the merge, as the issue tracker instructions describe.

## Testing Decisions

A good test sees what Claude Code, the model or the operator sees. A hook test fires an event and checks what the model receives and what the operator sees. An eval gives the model a request a user would type and checks the tool calls, the files and the reply. Neither looks at how the result came about.

There are two seams, both existing:

1. **Events of the mod**, through `claude plugin test`. The stand-in in `tests/project.ts` grows answers for:
   - the calls of `Write`, `Edit`, `MultiEdit`, `NotebookEdit` and `Bash`;
   - the command of R-WRITTEN that lists changed and untracked files, and the modification time of a file;
   - a sub-agent's `agentId`;
   - a prompt of the operator and a task notification.

   The stand-in answers as the prototype showed. After a change of the listing command, try it on real directories too.
2. **A request to the model**, through `claude plugin eval`. Whether the model calls the rethink after a reminder can be seen only here, by its call of the `Skill` tool.

**Prior art:**
- The hook tests for delivery, worktrees, faults and the time limit show the shape of a test.
- The setup cases show the shape of an eval case.
- The `unrelated-request` case shows a check that something does not happen.

**Graders:** check tool calls and files by rule. Use the judge model only for what the reply says. The case for a `Bash` write gets the shell, because its goal is about the shell. Every other case gets only the tools to read, write and edit files, as the earlier cases do.

## Acceptance Criteria

### Prototype

- [x] **AC-PROTO** (P-CONTEXT to P-MULTIEDIT): In live sessions with a throwaway mod, the section on what the prototype showed records the Claude Code version and what was seen. A-GUARD is recorded as untried. The prototype is committed, deleted in the next commit, and the spec gives the hash.

### The skill in the plugin

- [x] **AC-SHIP** (R-SHIP, R-FILES): After installation into a temporary profile, the list of skills contains `yobta-tutor:think-in-math`. The installed copy of the skill holds exactly `SKILL.md`, `EXAMPLES.md` and `rethink/RETHINK.md`. Both manifests pass `claude plugin validate --strict` and carry the descriptions quoted above.
- [x] **AC-NOFRONTHOOKS** (R-NOFRONTHOOKS): The frontmatter of the shipped `SKILL.md` has no `hooks` key.
- [x] **AC-SKILLTEXT** (R-SKILLTEXT, R-ANYFILE): The shipped `SKILL.md` names `lintWithMath` and says that without it no reminder arrives. It contains neither "Stop hook" nor "Codex". `RETHINK.md` takes named files of any extension and keeps `.md` for a rethink without named files.
- [x] **AC-NOSOURCE** (R-NOSOURCE): `git grep -i 'vf-skills' -- ':!.docs/scratch'` prints nothing. The spec and its tickets are left out, because the criterion itself quotes the name. They are deleted with the knowledge base update.

### The key

- [x] **AC-KEY** (R-KEY, R-MATCH): In hook tests, `"lintWithMath": [".md", 1, "mdx", ".mdx"]` gives a reminder for `a.md` and `b.mdx`, and none for `c.MD` or `d.txt`. `[]` gives none.
- [x] **AC-OFF** (R-OFF): In hook tests, a `Write` of `a.md` gives the model nothing and the operator no line in each of these cases: no config, a config that is not JSON, `{}`, `"lintWithMath": true` and `"lintWithMath": ".md"`.
- [x] **AC-WHICH** (R-WHICH): In hook tests, a file in another worktree of the same repository follows that worktree's config. A file in an unrelated repository gets no reminder, though the session's config sets the key.

### The reminder

- [x] **AC-WATCH** (R-WATCH): In hook tests, these give a reminder for a listed file:
  - a finished `Write`, `Edit`, `MultiEdit` and `NotebookEdit`;
  - a `Bash` call, whether or not it ended with an error;
  - a `Write` inside a sub-agent.

  A denied call gives none. A `Write` that ended with an error gives none.
- [x] **AC-WRITTEN** (R-WRITTEN): In hook tests, each of these `Bash` calls gives a reminder that names exactly the written files:
  - a call that creates `new.md`;
  - a call that writes again to `dirty.md`, which was already changed before the call;
  - a call that writes `a.md` and `b.md`;
  - a call that creates `fresh/dir/y.md` in a new directory;
  - a call that appends to `fresh/dir/y.md`, which is still untracked.

  A call that changes no listed file gives none.
- [x] **AC-REMIND** (R-REMIND, R-PATH): In a hook test, the model reads exactly the text quoted in R-REMIND, with `docs/a.md` for a file in the session's directory and the absolute path for a file in another worktree. The operator sees nothing.
- [x] **AC-ONCE** (R-ONCE): In a hook test, a second `Write` of `a.md` in the same prompt gives no reminder. The same `Write` after a new prompt of the operator does give one, and after a task notification it gives none. In a sub-agent, a file that the main conversation was already reminded of gets its own reminder.
- [x] **AC-NOBLOCK** (R-NOBLOCK, R-TIME): In hook tests with a failing Git while the config is looked up, a failing Git while a `Bash` call is looked at, an unreadable disk, a look that exceeds 5,000 ms and an error thrown inside the hook, every tool call runs exactly once and returns its own result unchanged.
- [x] **AC-WARN** (R-WARN, R-OFF): In hook tests with the key set, a failing Git while a `Bash` call is looked at, an unreadable disk, a look that exceeds 5,000 ms and an error thrown inside the hook give the operator one line starting with `yobta-tutor:` for the whole session, without text from a file. The model gets no part of it. A failing Git while the config is looked up gives no line for the reminder.
- [x] **AC-CORRECTIONS** (R-CORRECTIONS): All hook tests that exist before this work pass unchanged.

### Setup

The situations are eval cases.

- [x] **AC-OFFER** (R-OFFER): In a case where setup creates the config, the reply offers the reminder and recommends `[".md"]`. Before the operator agrees, no config contains `lintWithMath`.
- [x] **AC-ONREQUEST** (R-ONREQUEST): In cases that ask to turn the reminder on, to change it to `[".md", ".mdx"]` and to turn it off, the config afterwards has the key, has the new array, and lacks the key. Each time, every other part of the config is unchanged.

### Evals

- [x] **AC-GOALS** (R-GOALS, R-SETUPGOALS): Every goal in the final text of `think-in-math` is named in at least one case, and so are R-OFFER and R-ONREQUEST. Each case passes in 3 of 3 runs on `claude-opus-5-5`. The four reminder cases of R-GOALS check the call of the `Skill` tool by rule.
- [x] **AC-CHANGED** (R-CHANGED): The table of `evals/README.md` leads from a change of the text of a goal of `think-in-math` to the cases that name it, and from a change of its `description` to the cases about when it starts.

### This repository

- [x] **AC-OWN** (R-OWN): `.claude/skills/think-in-math/` is gone. `.docs/.yobta/tutor.json` is the text quoted above. In a live session in this repository, a `Write` of a Markdown file brings the reminder of R-REMIND.
- [x] **AC-STRATEGY** (R-STRATEGY): `.docs/agents/branching-strategy.md` lacks the removed line and is otherwise unchanged.
- [x] **AC-NONODE** (R-NONODE): `.tool-versions` contains no `nodejs` line. `git ls-files '*.mjs' '*.js'` prints nothing.
- [x] **AC-DOCS** (R-KEY, R-WRITTEN, R-SHIP, R-SETUPTEXT): The README names both skills, describes `lintWithMath` with its default of no reminder and states the exceptions of R-WRITTEN. Neither the README nor the setup skill says that `corrections` is the only setting. The setup skill names `lintWithMath`.
- [ ] **AC-KB** (R-SHIP, R-KEY, R-WATCH, R-CHANGED): After the knowledge base update, its concepts describe the skill, the key, the reminder and the new cases. The validator passes in strict mode, started with `uv run`. This criterion is checked in the knowledge base update and does not hold up the merge of the implementation.

## Prohibited outcomes

- A reminder arrives in a project that has not set `lintWithMath` to an array.
- A tool call is blocked, delayed past the time limit, changed or repeated because of the reminder.
- The end of a turn is blocked.
- Any part of the plugin needs Node, `sh` or another runtime besides Git.
- A file of the plugin serves Codex.
- This repository names another repository as the source of the skill.

## What must stay unchanged

- The delivery of corrections, its warnings and its tests
- The search for the config and the `corrections` setting
- How the skill models, translates and rethinks, apart from the sentences of R-SKILLTEXT and R-ANYFILE
- The History rule of `RETHINK.md`
- The bundled practices and the branching strategies the setup skill offers
- The plugin's name, the setup skill's name and the format of a correction

## Why this suffices

- **N-SHIP:** R-SHIP puts the skill in the package. R-OWN makes this repository run the same copy, and R-NOSOURCE leaves no second source.
- **N-LEAN:** R-FILES and R-NOFRONTHOOKS remove every script. The reminder lives in the mod. R-NONODE removes the last trace in the tool versions.
- **N-OPTIN:**
  - R-OFF keeps every project without the key untouched, and E-OPTIN is how a client opts in.
  - R-KEY and R-MATCH limit the reminder to the listed extensions.
  - R-WATCH, R-WRITTEN and R-REMIND give it whenever such a file is written.
  - R-ONCE keeps it from looping. R-OFFER and R-ONREQUEST make the key easy to set.

  The model can still ignore a reminder. The operator accepted that when choosing a reminder over a block (D10).
- **N-WHERE:** R-WHICH reads the config where the file is. R-WATCH covers sub-agents, as P-SUBAGENT showed. R-STRATEGY removes the manual rule. Bash writes outside the active checkout remain unseen (R-WRITTEN), and the README says so.
- **N-SAFE:** R-NOBLOCK and R-TIME keep every call running. R-WARN makes a fault visible once. A-GUARD makes the reminder work on every plan.
- **N-GOALS:** R-GOALS and R-SETUPGOALS cover every goal, and R-CHANGED keeps later changes cheap.

The requirements do not contradict each other:
- R-OFF and R-WARN both hold, because R-WARN applies only after the hook has read the key.
- R-NOFILTER and the History rule both hold, because the hook names the file and the skill decides to skip it.
- R-ONCE can leave a later rewrite of the same file in the same prompt without a reminder. D11 accepts this to prevent a loop.

**Throughout the work,** every merged state gives this repository a reminder, by the old capsule until the new mod replaces it. **Only after integration** can AC-SHIP, AC-OWN and AC-GOALS be judged, because they need the final package and texts.

## Out of Scope

- Codex and any harness other than Claude Code
- Blocking the end of a turn until a rethink is done
- Changes to how the skill models, translates or finds defects
- Seeing `Bash` writes outside the active checkout, without Git, or of a background command after it returned
- Releasing the plugin or changing its version
- Windows

## Further Notes

- The prototype was committed as `3b07c6a` and deleted in the next commit. It probed the API and is no starting point for the implementation.
- AC-KB is checked in the knowledge base update that follows the merge of the implementation, because the concepts are written there.
