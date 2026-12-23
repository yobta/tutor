---
name: setup-tutor-yobta
description: >-
  Create or revise project-specific rules for installed Claude Code skills.
  Use during initial setup, when a skill should behave differently in this project,
  or to choose or change the project's branching strategy.
  Describe the outcome you want in plain language. Naming the skill is optional.
---

# Set up yobta-tutor

Setup reads the project, shows one list of proposed changes, and carries out what the operator agrees to.

## Pre

Until the operator has agreed to the change list, read only. Write, move or delete nothing. A request is not agreement, however exact it is, because the operator has not seen the list yet.

### Read the project

- Read the request, the project's instructions for agents, the installed skills, the hooks, and the project's rules about branches, merges and commits. Identify which skill controls each requested behavior.
- A plugin is installed here if this session offers at least one of its skills. All its skills then count as installed, also those that only the operator can call and that the session does not list. A plugin that is only on the disk or in a settings file does not count.
- If the project has a hook or script of its own that adds rules to skills or reminds Claude to recheck written files, read it whole, with its tests. Search the whole project for everything that calls, tests or mentions it, and look for unfinished branches and worktrees that change or need it. Without Git commands, `.git/worktrees`, `.git/refs/heads` and `.git/packed-refs` name them.
- Read the config, `tutor.json` in a `.yobta` directory anywhere in the active checkout. If there are several, the one closest to the root counts, and among equally close ones the first by path. It is a JSON object with two optional settings. `corrections` is the path, relative to the root, of the directory that holds the corrections. Without it they are in `tutor/` next to the config. `lintWithMath` is an array of file extensions, each a string that starts with a dot, such as `[".md"]`. When the model writes a file whose name ends with one of them, it is reminded to rethink that file with `think-in-math`. Without the key there is no reminder. An empty array also means no reminder, and records that the operator does not want one. The hook finds no config that Git ignores, and none in another worktree or a nested repository. Without Git it looks only in the directory the session was started in and in that directory's immediate subdirectories.
- Search the whole project for correction files. Verify each match by reading the file; a vendor's own skill file is never a correction. Check for shared files and flag duplicate injection.
- Read the [correction format](contract.md), both branching strategies, [local](strategies/local.md) and [remote](strategies/remote.md), and the practice of every installed skill that has one, at `${CLAUDE_SKILL_DIR}/practices/<plugin>/<skill>.md`.

### Find what is missing

Compare the project with the request, the practices and the strategies. Every difference is an item of the change list, even if the request is narrow or absent.

| Item | When | What to propose |
| --- | --- | --- |
| Config | It is missing | `tutor.json` with the content `{}` in a `.yobta` directory where the hook finds it: at the place the request names, else in the `.yobta` directory the project already has, even if only another plugin uses it. Choose among several as above. If there is neither, propose exactly one place that Git does not ignore: the root, the directory with the project's instructions for agents, or `.claude`. If the hook would not find the config at the place the request names, say so and propose another place instead. Never propose to stop Git from ignoring a place. |
| Repair of the config | It is invalid JSON or not an object, or `corrections` is not the path of a directory inside the project | The smallest edit that repairs it, with the problem it solves. A directory that does not exist yet is no problem: its first correction creates it. |
| Correction | An installed skill in use has a practice, or the request concerns the skill | One item for each skill, with the rules that its correction lacks. Take every rule of the practice that is missing. If the project already has a complete branching strategy, that includes the line about it, even if the instructions name the strategy too. Otherwise the line belongs to the item for the strategy. Take paths, checks, tools and delivery rules from this project. Without a practice, derive the rules from the request. |
| Move of a correction | It lies outside the configured directory | Its move to the path that follows from its skill name. A file that is also linked, loaded or meant for people stays in place: propose copying only its rules for the skill. |
| Branching strategy | The project uses Git and has no complete strategy, or the operator asks to change it | The strategy that fits, adapted to the project, with the pointer to it and its line in the correction of each skill in use whose practice has that line. Name exactly these skills. [Achieve](#achieve) says where the file goes. A strategy is complete if the project's instructions say where each branch starts, who merges finished work and how, and when a branch is removed. |
| Duplicate mechanism | A hook or script of the project does a job of this plugin: it adds rules to a skill when the skill starts, or reminds Claude to recheck written files | To keep the plugin for this job and to remove the other mechanism with its tests, its registration and every reference to it, for example in checks and instructions. Name each of these files. Say what the removed mechanism did along with this job that the plugin does not, such as writing a log, and that this ends. Name each unfinished branch or worktree that relies on it, and what that work loses. If the mechanism also does an unrelated job, that part stays. |
| Reminder | The request turns `lintWithMath` on for named extensions, changes it or turns it off | That change of the config. Turning it off sets `"lintWithMath": []` |

- Every installed skill is in use, except those of the plugin `mattpocock-skills` if no file of the project describes its issue tracker. They are then unused, apart from each one that the request concerns. A request about the branching strategy concerns none of them. An unused skill gets no item and no line about the strategy.
- A rule that the installed skill or the project already follows is not an item. How to judge that depends on the correction, so that a repeated setup does not judge anew:
  - **It has no rule of the practice yet, or does not exist.** In doubt, or if you cannot read the installed skill, the rule is missing. A weaker or conditional sentence in the skill or the project is not enough.
  - **It already has rules of the practice.** In doubt, the rule is not missing. Propose it only if the installed skill and the project say nothing about its subject, or say the opposite. Name each rule left out in doubt outside the list, all in one short sentence that says the operator can ask for them. That sentence is not a question. A rule the operator asks for is an item.
- A rule is not missing if the correction has it in other words or adapted to the project, or if it is about something that the project does not have.
- If the config is missing and a directory of the project already holds corrections at the paths that follow from their skill names, propose a config whose `corrections` names that directory instead of `{}`. The corrections then stay where they are.
- Where a practice or a strategy differs from a rule of the project, propose the project's rule. The sample fills only what the project leaves open. The operator can ask to replace the project's rule.
- Recommend the remote strategy if the project already works through pull requests or several people push to it, and the local one otherwise. Work out the base branch and who merges from the project. Without a knowledge base, finished specs stay where they are.

### Show the list and wait

- Show all items in one message, as a numbered list with the requested changes first. Each item says in plain language what happens now, what will happen and which files change. For a correction, name every rule it adds.
- If skills are unused, say once, in one sentence outside the list, that Matt Pocock's skills are left out because the project does not describe its issue tracker, and that `/setup-matt-pocock-skills` configures them. Ask nothing about it and do not mention it again.
- For a branching strategy, also say how the local and the remote one differ: who merges, when the knowledge base is updated and when a worktree is removed. The item recommends one, and the operator can name the other in the answer to the list. Do not ask which one in a question of its own.
- Also ask in the same message whether Claude should rethink `.md` files after it writes them, in a yes-or-no question of its own, and recommend a yes. Say what each answer changes. After a yes, Claude is reminded to reread each such file and to fix gaps, contradictions and filler, which costs time and tokens on each write, and the config gets `"lintWithMath": [".md"]`. After a no, Claude does not reread files by itself, the operator can still start a rethink by hand with `/yobta-tutor:think-in-math --rethink`, and the config gets `"lintWithMath": []`, so that setup does not ask again. Do not ask which extensions to list. Leave the question out if `lintWithMath` is already an array, or if the request names extensions, changes them or turns the reminder off. A request to turn the reminder on without extensions always gets the question.
- End with the questions. The first asks whether to carry out the list. It says that a yes makes all the listed changes, which items need another item, and which answer you recommend. It also says in plain words that whatever a refused item would change stays as it is today, without pointing back to the list. Ask about anything else only if the project and the conversation leave it open and the answer changes the result. Each question raises one issue, recommends an answer and says in its own sentences what each answer changes for the operator, even if the list says it too.
- The operator knows the project and not this plugin. In the list and in the questions, explain each term of the plugin in a few words where it first appears, such as config, correction, branching strategy or reminder. No question requires opening a file.
- Then wait. If there is neither an item nor an open question, say that nothing is missing, with the sentence about rules left out in doubt if there are any, and stop.

## Run

Carry out the items that the operator agreed to, with the changes that the answer makes to them. Settle the config before writing any other file.

Write each correction in the [correction format](contract.md) inside the configured directory at the path that follows from the exact skill name. The hook looks nowhere else, so this path overrides the project's naming conventions.

| Skill name | File |
| --- | --- |
| `okf-skills:okf` | `okf-skills/okf.md` |
| `okf` | `okf.md` |

The hook delivers nothing for a name in another form, such as `apps/web:deploy`. Tell the operator instead of writing a file for it.

### Achieve

- Each agreed item is carried out as the list described it. Exception: if the operator refused what would give the project a usable config, the plugin delivers nothing. Setup then writes no correction, no line about the strategy and no `lintWithMath`, and it removes no mechanism of the project that delivers rules or the reminder. The closing message reports each of these as not done, with this reason.
- Each requested behavior appears in the smallest project correction for the skill responsible for it. For a change spanning several skills, each carries only its part.
- Once the operator agrees to a strategy, its text is in `branching-strategy.md` next to the project's other instructions for agents, or in `docs/agents/` if there is no such place. The base branch replaces `<base>`, the project's own rules replace the lines that differ from them, and rows and lines for things the project does not have, such as maps or a knowledge base, are left out.
- With that file, `AGENTS.md` or `CLAUDE.md`, whichever holds the project's instructions, tells agents to read it before any change. If neither exists, setup creates `CLAUDE.md`.
- With that file, each installed skill in use whose practice has the line about the branching strategy has a correction with that line, copied word for word, at the end of Pre.
- Once the operator agrees to remove a duplicate mechanism, nothing registers, calls, tests or mentions it any more, its files are deleted, and the project's checks still run without it. If you cannot delete or change one of its files, still make the other agreed changes, and the closing message names the file, says whether the mechanism still runs, and tells the operator what to do. Unfinished branches and other worktrees stay as they are.
- With a usable config, once the operator agrees to the reminder, or asks to turn it on or to change its extensions, the config has `lintWithMath` with the extensions the operator chose, each a string that starts with a dot.
- With a usable config, once the operator declines the reminder or agrees to turn it off, the config has `"lintWithMath": []`.

### Maintain

- A usable config stays as it is, except for `lintWithMath`, which changes only as the operator agrees.
- What the operator has staged in Git stays staged, and setup stages nothing before a yes to the commit. It therefore deletes files with `rm` and not with `git rm`.
- The rules in the files stay those that the operator agreed to, also when the reminder makes setup rethink a file. Then only the wording changes.
- Unrelated rules, hand edits and the behavior of untargeted aliases stay intact. Vendor files stay unchanged.

### Cease

- By the end of setup, the rules the operator explicitly replaced no longer conflict with the requested behavior.

### Avoid

- No file changes through an item that the operator refused or has not seen.
- No question asks for something that the project or the conversation already tells.
- No rule depends on an unavailable tool or check.
- No practice introduces another vendor unless the project or operator explicitly requires that integration.
- Setup grants no new permission to publish, merge or delete work, except those stated in a strategy that the operator chose.
- If the operator refuses the strategy and the project has no complete one, neither its file nor the pointer to it is written, and no correction gets the line about it.
- The config gets no `lintWithMath` before the operator has answered the question about the reminder, and lists no extension without a yes.

### Check what arrives

Check after the last write, before the closing message. First compare the files with the list, item by item, and put right what differs from it.

- **Each correction that setup wrote or moved.** Start a separate session in the root of the project, with the exact skill name: `claude -p "/<skill name>" --model haiku --tools "" --strict-mcp-config --max-turns 1 --output-format json`. It has no tools, but hooks of the project can run in it, so compare `git status` before and after it if you can, and report a change. Its exit code and its reply prove nothing. Read its transcript: the file `<session_id>.jsonl`, with the `session_id` from the output, in a subdirectory of `~/.claude/projects/`, or of `$CLAUDE_CONFIG_DIR/projects/` if that variable is set. The correction arrived if an entry of the type `hook_additional_context` contains its text. If several do, another mechanism delivers it too: name it, and if its removal was agreed, that item is not done.
- **The reminder, if the operator agreed to turn it on or to change it.** It arrives as added context right after setup writes a file with a listed extension. If this run wrote no such file, first make sure that you have a tool that can delete a file, such as a shell. With one, write a temporary file next to the config, look for the reminder and delete the file without rethinking it. Without one, write no temporary file and report the reminder as not checked.
- **After a failed check,** look for the cause. If a file of an agreed item is not at the path or not in the state that was agreed, put it right and check again. The agreement covers this, even if something else moved or changed the file, so do not ask. If the cause lies elsewhere, or the repair does not help, change nothing more and report it.
- **If a check is not possible,** for example because you have no shell or the session does not start, report the item as not checked. Do not call the skill in this session as a check. A skill with `context: fork` in its frontmatter gets no correction from a typed command, so report its correction as not checked.

### Ask about the commit

If the project uses Git and setup changed files, end the closing message with one question, after the state of the items: whether to commit these files. Without Git or without a changed file, ask nothing. If you have no tool that can run Git, say instead that the files are not committed.

- Before you ask, read what a commit sets off here: the Git hooks, in `.git/hooks` or where `core.hooksPath` points, and the project's other hooks. If one of them pushes, the question says that a yes also publishes the commit, and where.
- The question names the files, the branch and the message. After each file it says in a few words what the file does, for example that `tutor.json` tells the plugin where the rules for the skills are, because the operator may not remember the terms of the plugin. It says that a yes commits only these files and that a no leaves them uncommitted, and recommends an answer. If one of the files already had uncommitted changes before this run, it says that the commit would contain those too.
- The branch and the message follow the rules that the project had before this run. If those rules name no branch, it is the current one. A strategy that this run wrote applies from the next change on, not to this commit.
- After a yes, do first what the project requires before a commit. Then commit every file that setup created, changed, moved or deleted, and nothing else: `git add` for the new ones, then `git commit -m "<message>" -- <the files>`. Leave out of both commands each path that is gone and that `git ls-files` does not name, because Git never knew it and would refuse the whole commit. With the files named, other changes stay out, even staged ones. If a hook or a required check refuses, do not go around it, but report it.
- After a no, leave the files as they are and do not ask again.
- Never push, and do not offer or ask to.

## Post

- Every difference that setup found was on the list, and each agreed item is carried out or reported as not done.
- The project has a usable config, unless the operator refused it, and the operator knows where the corrections are.
- With a usable config, each affected skill has a self-contained, link-free correction at the path that follows from its name.
- Setup changed only what the operator agreed to. Repeating setup in a finished project changes nothing.
- The closing message names each file that setup wrote and gives the state of each agreed item: done, not done with the reason, or not checked with the reason. A correction is done only if its check showed that it arrived.
- The closing message calls the project ready only if every agreed item is done and checked. Otherwise it says that the project is not ready yet and what is open. "Ready apart from one check" is not allowed either.
- The question about the commit is the end of the closing message. The commit is not an agreed item, so a project can be ready before the answer.
- If no config or no corrections directory exists, the closing message says that the plugin shows a warning at each use of a skill until both exist.
