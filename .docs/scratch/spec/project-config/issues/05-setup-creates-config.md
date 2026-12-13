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
