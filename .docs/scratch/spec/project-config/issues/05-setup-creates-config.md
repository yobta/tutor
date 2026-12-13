# 05: Setup creates the config and brings existing corrections in

**What to build:** the operator runs `/yobta-tutor:setup-tutor-yobta` with a plain-language request in any project. Setup creates the config if there is none, respects the one that exists, and leaves corrections where the hook can find them.

**Serves:** stories 4 and 26 to 28; "Setup skill" in the [spec](../spec.md).

**Blocked by:** 03 (needs the config format, the correction layout and a hook that reads them)

**Status:** ready-for-agent

**Interfaces:** the setup skill's behavior.

- Setup reads the config first. With none, it picks a directory from the project's conventions, creates the config and reports the choice. It asks only if the project gives conflicting signals.
- An existing config is kept, including comments and unknown keys. If it is broken, setup says what is wrong and repairs only that, once the operator agrees.
- Each correction goes to the path derived from the skill name. If setup finds corrections elsewhere, it proposes moving them, and it leaves files with other uses in place.
- The README and the Tutor spec describe this behavior.

**Limits:** the correction format, the comparison procedure and the bundled practices do not change. Setup gains no permission to commit, publish or delete.

The offline checks cannot judge what the model does. Verify each scenario by running the setup skill in a real Claude Code session on a disposable project, and record the result under `## Comments`. Mark any scenario that was not run as unverified.

- [ ] Without a config, setup creates one, reports the chosen directory and writes the correction. The next use of the skill receives that correction.
- [ ] With conflicting signals about the directory, setup asks one focused question before it creates the config.
- [ ] With a config that has a comment and an unknown key, setup uses the configured directory and the config file stays byte for byte the same.
- [ ] With a broken config, setup names the problem and changes nothing until the operator agrees. Then it repairs only that problem.
- [ ] With a correction outside the configured directory, setup proposes moving it. A file that also has another use stays in place.
- [ ] Repeating the same request changes no file.
- [ ] All offline checks pass under `/usr/bin/python3`.

## Comments

### Setup in real sessions

Run on 2026-12-13 with Claude Code 2.1.346 on macOS and Sonnet 5.5 (`claude-sonnet-5-5`). Each scenario was a headless session (`claude -p`, with `--resume` for the operator's answer) on its own disposable Git project. The plugin and a small `demo-tools` plugin with two target skills were loaded through `--plugin-dir`. Edits were accepted automatically and reading the plugin's files was allowed. User settings were left out. Every file outside `.git` was hashed before and after each run.

The request was "Release notes must name the author of each change." The results below are for the final text of the skill.

| Scenario | Result on disk |
| --- | --- |
| No config, `AGENTS.md` names `.docs/agents/` for agent instructions | Config created with `.docs/agents/tutor`, correction written at `demo-tools/release-notes.md` inside it, choice reported. In new sessions, a typed command and a call through the Skill tool each received the correction's exact text, and the notes named the authors. |
| No config and no instructions for agents, or only `.claude/` | Config created with `.docs/tutor`. |
| No config, one correction already in `.docs/skill-rules/demo-tools/` | Config created with `.docs/skill-rules`. |
| No config, `AGENTS.md` and `CONTRIBUTING.md` name different directories | One question and no change. After the answer, the config and the correction were created in the chosen place. |
| Config with a comment, odd spacing and an unknown key, directory missing | Correction written to the configured directory. The config's hash did not change. |
| Config with an unclosed quote | Problem and repair named, no change. After "Yes", the config's only difference was the added quote, and the hook delivered the correction. |
| Config that points to `../shared-rules` | Problem and repair named, no change. The repair itself was not run. |
| Two requested skills: one correction in `prompts/`, one in a page linked from `CONTRIBUTING.md` | Proposed moving the first and copying the rule from the second, no change. After "Yes", the first was moved with its old rule kept. The linked page stayed as it was. |
| Correction in `prompts/` for a skill outside the request | The requested correction was written and the move proposed. After "Yes", the file moved with its content unchanged. |
| Correction that a project hook already injects | Left in place with the hook. Proposed copying its rule and warned about double injection, no change. |
| Same request again after the first, fifth, sixth, eighth and ninth scenarios | No file changed. |

### Runs that failed along the way

- **Before the change:** setup stopped without a config, wrote a correction although the config was broken, and left a stray correction in place without proposing a move.
- **First draft:** in a project without instructions for agents, setup chose `.claude/yobta-tutor`. Claude Code guards writes to `.claude/`, so the config was created and the correction was not. Setup now stays outside `.claude/`.
- **First draft:** setup chose `.docs/agents` itself, where an ordinary page such as `triage.md` would be delivered to a skill named `triage`. Setup now picks a directory for corrections alone.
- **Second draft:** the agreed move of one file was not carried out, because the headless session could not approve `git mv` or `mv`. It passed once those commands were allowed. In another run `git mv` was refused and setup wrote the new file and deleted the old one.

### Not verified

- Interactive sessions, where setup can ask through a dialog, and other models.
- Setup in a project without Git, and for a skill whose name has no plugin prefix.
- The paired comparison of a skill with and without its correction. Setup reported it as not run each time.

No offline check was added. They cover the hook's side of the config and the file layout, and cannot judge what setup does.
