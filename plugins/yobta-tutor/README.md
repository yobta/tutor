# yobta-tutor

`yobta-tutor` adapts installed Claude Code skills to the current project. Its [setup skill](skills/setup-tutor-yobta/SKILL.md) turns a request into short project-owned Markdown contracts. The plugin includes practices for Matt Pocock Skills and OKF Skills. Each project chooses which apply. Neither vendor is bundled or required.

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

Restart Claude Code or run `/reload-plugins` after installing. The hook runs locally with a POSIX shell and Python 3.9 or newer, with no Python packages to install.

## Use it

Run `/yobta-tutor:setup-tutor-yobta` and describe the behavior to change. For example, ask for ticket breakdown to preserve every dependency from the spec without asking you to approve ticket sizes. Repeat the command with a narrower request to revise an existing correction.

Setup finds existing corrections from your project instructions, hook configuration and files. It keeps their locations and adopts the project's naming conventions for new files. Each correction works on its own as a single Markdown file. Practices for one vendor can be used without installing another.

`yobta-tutor` stores the mapping from each exact skill name to its project-relative file in Claude's plugin data, outside your project. Linked worktrees share the mapping and read their own copies. After cloning on another machine, moving the checkout or renaming a file, run setup again to locate the existing corrections. Without a binding the hook contributes nothing.

The hook supplies current instructions on a typed command or a call through the Skill tool. A compacted session reloads previously used rules from the active checkout. `yobta-tutor` stores the names of used skills in its Claude plugin data directory. It never runs a project-provided command. Ordinary skill permissions still apply. If the hook fails, the skill runs without corrections and Claude Code shows a one-line warning that starts with `yobta-tutor:`.

## Check the result

Run the chosen skill on a representative task. The [comparison procedure](skills/setup-tutor-yobta/evaluation.md) separates delivery, side effects and practical benefit. If behavior is unchanged, check that the plugin is enabled, the file matches the exact skill name and the runtime can start. Remove any duplicate legacy injector only after reviewing its other responsibilities.

To stop using a correction, remove its project file and start a fresh session. To turn off the plugin for the project, run `claude plugin disable yobta-tutor@yobta-tutor --scope project`. Previously injected text can remain in an open conversation.
