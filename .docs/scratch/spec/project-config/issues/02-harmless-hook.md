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

## Comments

### Platform findings

Observed on 2026-12-13 in the interactive terminal UI of Claude Code 2.1.346 on macOS, with Haiku 5.5 and a throwaway plugin loaded through `--plugin-dir`. `SessionStart` came from a real `/compact`, once per case. On all three events a warning is visible, and one response can carry both a warning and a correction. No spec decision is needed.

| Event | What the operator sees for `systemMessage`, alone or with `additionalContext` |
| --- | --- |
| `UserPromptExpansion` | `UserPromptExpansion says: yobta-tutor: …`, under the typed command |
| `PreToolUse` | `PreToolUse:Skill says: yobta-tutor: …`, under the `Skill(…)` call |
| `SessionStart` (`compact`) | `SessionStart:compact says: yobta-tutor: …`, under the `/compact` result |

- Claude Code adds the `… says:` prefix itself, so the line on screen does not start with `yobta-tutor:`.
- `additionalContext` is not shown to the operator. They see only the warning, and nothing says that a correction came with it.
- The skill ran in every `UserPromptExpansion` and `PreToolUse` case. Compaction completed in both `SessionStart` cases.
- `additionalContext` reached the model on all three events. The warning text did not: the model could not quote it when asked, and it is absent from the API requests saved in the session transcript.

### This plugin in a real session

With a copy of the changed plugin, `UserPromptExpansion` was tried in each state, and `PreToolUse` only with the hook script removed. The skill ran every time.

| State | What the operator sees |
| --- | --- |
| Hook script removed | The generic warning, on both events |
| Launcher removed | Nothing |
| Hook script sleeps for 47 seconds | Nothing: the skill started after the 5-second timeout, and no hook process was left behind |

The macOS system Python does not write bytecode by default, but other Python builds do. The launcher therefore passes `-B`, and its test simulates an ordinary Python.
