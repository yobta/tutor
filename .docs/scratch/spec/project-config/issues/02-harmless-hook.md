# 02: A hook failure never stops a skill, and the operator sees it

**What to build:** whatever goes wrong in the hook, the skill runs as if the plugin were absent. When something is left to report the failure, the operator sees a one-line warning.

**Serves:** stories 17 to 21 and 30; "Harmlessness" and "Warnings" in the [spec](../spec.md).

**Blocked by:** 01 (the warning prefix and the registered paths use the new plugin name)

**Status:** ready-for-agent

**Interfaces:** the registered hook command and its JSON output.

Start with the open platform question, because tickets 03 and 04 depend on the answer. With a throwaway plugin in a real Claude Code session, emit a `systemMessage` alone, and then together with `additionalContext`, on `UserPromptExpansion`, `PreToolUse` and `SessionStart`. Record what the operator sees and what reaches the model under `## Comments`. If a warning is not visible on some event, or cannot travel with a correction, stop: the spec needs a decision first.

Rules for every input and every state of the disk:

- Unless Claude Code cancels it at the timeout, the registered command exits 0.
- Standard output is empty or one complete JSON object. Partial output from a failed run is discarded.
- The output never contains a permission decision, a block or a stop.
- The hook never writes to the project, and that includes Python bytecode when the plugin is loaded from inside the project.
- A warning goes in `systemMessage`. It is one line, starts with `yobta-tutor:`, names the problem and any relevant path, and never quotes file contents. The hook does not remember past warnings.

**Limits:** corrections still come from the bindings, and a missing or broken binding stays silent until ticket 03 replaces it. Until then setup uses the launcher for `list` and `bind`, and those commands must still report their errors with a nonzero exit code. The exit-0 rule covers the registered hook command.

- [ ] The real-session findings for all three events are recorded under `## Comments`. They cover a warning alone and a warning together with a correction.
- [ ] The test helper that invokes the hook confirms on every call: exit code 0, empty or complete JSON output, no blocking or permission field, and no change to the project's files. Every test that invokes the hook uses it.
- [ ] With the hook script removed, the registered command exits 0 with the generic warning and no correction. Before this change it exits 2.
- [ ] The same holds when Python is absent, too old, or crashes, including a crash after partial output.
- [ ] With the launcher removed, the registered command exits 0 with no output.
- [ ] A malformed event or an unexpected error gives the generic warning and no correction.
- [ ] Another tool, another kind of session start, an unrelated repository, and compaction in a session that used no corrections give no output.
- [ ] All three hook events are registered with a timeout of 5 seconds.
- [ ] All offline checks pass under `/usr/bin/python3`.
