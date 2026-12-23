# yobta-tutor

`yobta-tutor` adapts installed Claude Code skills to the current project. Its [setup skill](skills/setup-tutor-yobta/SKILL.md) finds what the project lacks and, once you agree, writes short project-owned Markdown corrections. The plugin includes practices for Matt Pocock Skills and OKF Skills. Each project chooses which apply. Neither vendor is bundled or required. The plugin's second skill, [think-in-math](skills/think-in-math/SKILL.md), has the model build a formal model before it decides, writes Markdown or replies, and rethinks written files.

## Try a checkout

From the marketplace repository, launch Claude Code with the plugin directory. Inside a client project use its absolute path instead.

```sh
claude --plugin-dir ./plugins/yobta-tutor
```

For a persistent local installation, add this checkout as a marketplace. Switch to the client repository before installing at project scope.

```sh
claude plugin marketplace add .
cd /path/to/client-project
claude plugin install yobta-tutor@yobta-tutor --scope project
```

Restart Claude Code or run `/reload-plugins` after installing. The plugin needs Claude Code 2.1.299 or newer. Its hook is a [mod](https://code.claude.com/docs/en/plugins/mods/overview.md), which Claude Code runs itself. Nothing else has to be installed, except Git if the project uses it.

## Configure the project

The config is a file named `tutor.json` in a directory named `.yobta`. Put that directory anywhere in the project, for example in the root, in `.docs` or in `.claude`, and commit it. An empty object is a complete config.

```json
{}
```

The corrections are then in `tutor/` next to the config. To keep them elsewhere, name their directory as a path relative to the project root. The other setting is `lintWithMath`, described [below](#rethink-written-files), and any other is ignored.

```json
{ "corrections": "docs/skill-rules" }
```

If there are several configs, the one closest to the root counts, and among equally close ones the first by path. A config that Git ignores, or one in another worktree or in a nested repository, is not found. Without Git, the hook looks only in the directory the session was started in and in its immediate subdirectories.

Each correction is one Markdown file whose path follows from the exact skill name.

| Skill name | File inside the corrections directory |
| --- | --- |
| `okf-skills:okf` | `okf-skills/okf.md` |
| `okf` | `okf.md` |

Create a file to add a correction, and delete it to retire one. No other step registers it, so a fresh clone, a moved checkout and a second machine work without setup. Edits to the config or a correction take effect the next time the skill is used. Each Git worktree reads its own copies.

The directory and the corrections must be inside the checkout, outside `.git` and outside nested repositories. A symlink works if its target follows the same rules. The target of a correction must also be a `.md` file. If you work in a repository unrelated to the one the session was started in, the hook delivers nothing and shows no warning.

## Use it

Run `/yobta-tutor:setup-tutor-yobta`. Without a request, it looks for what the project lacks. To change a behavior, describe it. For example, ask for ticket breakdown to preserve every dependency from the spec without asking you to approve ticket sizes. Repeat the command with a narrower request to revise an existing correction.

Setup changes nothing at first. It reads the project and shows one numbered list of changes: what you asked for and everything else the project lacks, even if your request was narrow or you made none. Each item says what happens now, what will happen and which files change. You can agree to the list, change it or refuse single items. Setup then carries out exactly what you agreed to. If you refuse the config, the corrections and the reminder cannot work, so setup does not write them, keeps a hook of your own that does this job, and says so. If nothing is missing, it says so and stops.

The list can contain these items:

| Item | When it is on the list |
| --- | --- |
| The config | It is missing. Setup proposes the place you named, or a `.yobta` directory the project already has. Otherwise it proposes one place that Git does not ignore. Corrections go into `tutor/` next to it, unless the project already has a directory of corrections. The config then names that directory. |
| A repair of the config | It is broken. Setup names the problem and proposes the smallest repair. |
| A correction for a skill | The plugin has practices for an installed skill, or your request concerns it. Rules that the project or the skill already follows are left out. If setup is not sure and the correction already has rules of the practice, it leaves the rule out too, but names it so that you can ask for it. Matt Pocock's skills get none if the project does not describe its issue tracker, except a skill that your request concerns. Setup then says once that `/setup-matt-pocock-skills` configures them. |
| A move of a correction | It is not where the hook looks for it. A file with another use, such as a page that people read, stays in place, and setup proposes copying only the rules for the skill. |
| A branching strategy | The project uses Git and has no complete strategy, or you ask to change it. |
| The removal of a duplicate mechanism | A hook or script of your project already does a job of the plugin, such as giving rules to skills, so the rules would arrive twice. Setup proposes to keep the plugin and to remove the other with its tests and every reference to it. It says what you lose and which unfinished branches rely on it. |
| A change of the [reminder](#rethink-written-files) | You ask for it. |

The practices and strategies are samples. Where one differs from a rule of your project, setup proposes your rule.

If you name a place that Git ignores, setup says that the config would not be found there and proposes another. `.claude` is a possible place, but Claude Code protects it and may ask you before setup writes there. A usable config stays as it is, except for `lintWithMath`. Repeating setup in a finished project changes nothing, and a plugin update never changes your corrections.

A branching strategy is one file that tells every agent how work moves through branches, worktrees and merges. A project has a complete one if its instructions say where each branch starts, who merges finished work and how, and when a branch is removed.

| | [Local](skills/setup-tutor-yobta/strategies/local.md) | [Remote](skills/setup-tutor-yobta/strategies/remote.md) |
| --- | --- | --- |
| Finished work reaches the base branch | The agent merges it | The agent opens a pull request and a person merges it |
| Knowledge base update | In its own worktree after the merge | The last commit of the same pull request |
| A worktree is removed | After the merge | After the pull request is opened |

Setup recommends one of them, adapted to the project, and you can name the other in your answer. Once you agree, it writes `branching-strategy.md` next to the project's other instructions for agents and points to it from `AGENTS.md` or `CLAUDE.md`. It also adds a line to the corrections, creating those that are missing, so that the skills in use look for the file. The file belongs to the project and states what agents may merge, push and delete without asking. If you decline, setup writes neither the file nor the pointer, and adds the line to no correction. If the project already has a complete strategy of its own, setup keeps it and only proposes the line where a correction lacks it.

The hook delivers the correction for a skill when you type its command or the model calls it. The typed command of a skill that runs as a fork gets no correction, because Claude Code does not report it to the hook. The hook never runs a command that the project provides, and the permissions of the skill stay as they are.

A fault never stops a skill. The skill runs without the correction, and Claude Code shows you a one-line warning that starts with `yobta-tutor:` and names the problem. This happens if the config or the directory is missing or wrong, a correction cannot be read, Git fails, or finding and reading the correction takes longer than five seconds. The warning names the file or directory at fault but never quotes what a file contains, and the model does not receive it. With a working config, a skill without a correction gives no warning.

For compaction, the hook keeps a list of skills in each session. A skill command that you type starts the list anew, and each skill that the model calls after that joins it. Skills that a sub-agent calls do not. After the conversation is compacted, the hook sends the corrections of the listed skills again, each as its own message and with the text that the file has at that moment. A deleted correction is left out without a warning. If others cannot be read, one warning names them all. A command that ships with Claude Code, such as `/compact` or `/simplify`, changes the list only if the project has a correction for it.

On Team and Enterprise plans and on machines with managed settings, corrections do not return after compaction, because Claude Code does not pass that event to installed mods.

The list is still there when you resume the session. Claude Code stores it for the plugin in `~/.claude/plugins/store/`. It consists of the session's ID and the names of the skills, and only the newest 1,000 sessions are kept. If the list cannot be stored, the skill still gets its correction, with a warning that the correction may not return after compaction.

## Rethink written files

Run `/yobta-tutor:think-in-math --rethink` with the files to rethink. The model rebuilds the model of each file from scratch and fixes the gaps, clashes, filler and mechanical sentences it finds. Without files, it takes the Markdown files that changed since the last commit or are new.

To have the model rethink files without being asked, list their extensions under `lintWithMath` in the config. The hook then reminds the model to rethink each file it writes with a listed extension. Without the key, or with an empty array, no reminder arrives.

```json
{ "lintWithMath": [".md"] }
```

Only an array turns the reminder on. An entry counts if it is a string that starts with a dot, and it matches the end of a file name, case included. Other entries are skipped.

As long as `lintWithMath` is not an array, setup asks together with the list of changes whether you want the reminder. It does not ask if your request already names the extensions or turns the reminder off. A yes costs time and tokens on each write, and without the reminder you can still start a rethink by hand. Setup recommends a yes for `.md` files and writes the key only after you answer. If you decline, it writes an empty array, `"lintWithMath": []`, and does not ask again.

You can also ask setup to turn the reminder on, to change its extensions or to turn it off. Turning it off leaves an empty array too.

The reminder follows a write through `Write`, `Edit`, `MultiEdit`, `NotebookEdit` or `Bash`. A refused call brings none. A call of the first four tools that ended with an error brings none either, while a `Bash` call counts in any case. You do not see the reminder. A sub-agent gets the reminder for the files it writes. Each agent is reminded of a file once between two of your prompts, so the fix from a rethink starts no second one.

For `Bash`, Git lists the changed and untracked files of the checkout the session works in, before and after the command. A file counts as written if it is new in the list or if its state or modification time changed during the command. A file that the command deletes is not named. The hook asks Git only if that checkout's config lists an extension. What the hook sees of a `Bash` call has these limits:

- Files that Git ignores are not seen.
- Files outside that checkout are not seen.
- Without Git, no file is seen.
- A write of a background command is seen only if it lands during a later `Bash` call. That call's reminder names it.
- A file that another process writes during the command is named as well.

If the look before the command takes longer than five seconds, the command runs without it and brings no reminder.

The config that counts is the one the hook finds from the directory of the written file, so each worktree follows its own. A file in a repository unrelated to the one the session was started in gets no reminder. A missing or broken config and a fault while the hook looks it up give no reminder and no warning. Once the hook has read the key, a fault or a look that takes longer than five seconds gives one warning per session that starts with `yobta-tutor:`. The tool call runs once in every case and keeps its result.

## Check the result

After your agreement, setup writes the files and then checks that they take effect:

- **Corrections.** For each correction it wrote or moved, setup starts a separate Claude Code session that types the command of the skill and ends after one answer. Setup then looks for the text of the correction in the saved transcript of that session. The session has no tools. A hook of your project can still run in it, so setup compares `git status` before and after and reports a change. Claude Code may ask you to allow the command.
- **The reminder.** If you agreed to turn it on or to change it, setup watches for it after its own next write of a listed file. If it writes no such file, it writes a temporary one and deletes it.

If a file of an agreed item turns out to be in the wrong place, setup puts it right and checks again. It reports any other fault.

The check costs one short session with the Haiku model for each correction, and one more after each repair. In trials on 2026-12-22, such a session cost less than 0.01 USD. That is a measurement and not a limit. The transcripts stay with those of your other sessions.

The closing message names each file that setup wrote and says for each item you agreed to whether it is done, not done or not checked, with the reason. It calls the project ready only if every item is done and checked. Without a shell, for example, setup cannot start the sessions and says so. Without a config or a corrections directory, for example if you agreed only to the reminder, the hook shows a warning each time you use a skill, and the closing message says so too.

If the project uses Git, the closing message ends with the question whether to commit the files that setup changed. It names the files, the branch and the message. After a yes, setup first runs what your project requires before a commit, and then commits only those files, so your other uncommitted changes stay out. If one of the files already had uncommitted changes of yours, the question says that they would be included. After a no, the files stay uncommitted. The commit follows the rules for branches and messages that the project had before setup ran, and a new branching strategy applies from the next change on. Setup itself never pushes. If a hook of the project pushes after each commit, the question says so. Without a shell, setup cannot commit and says that the files are not committed.

The check shows that the text arrives, and not how the skill behaves with it. To see that, run the chosen skill on a representative task. If behavior is unchanged, check that the plugin is enabled and that the file's path matches the exact skill name. If the rules arrive twice, another hook delivers them too. Run setup again, and it proposes to remove that hook.

To turn off the plugin for the project, run `claude plugin disable yobta-tutor@yobta-tutor --scope project`. Start a fresh session after that or after deleting a correction, because text that was already delivered can remain in an open conversation.
