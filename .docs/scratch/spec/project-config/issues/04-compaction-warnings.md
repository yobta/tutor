# 04: Say what could not be restored after compaction

**What to build:** after compaction the operator keeps every correction that can still be read, and one warning names those that cannot. If the hook cannot record that a skill was used, the correction still arrives, with a warning that it may not be restored later.

**Serves:** stories 10, 16, 17, 18 and 30; "Outcomes" in the [spec](../spec.md).

**Blocked by:** 03 (restoring uses the lookup through the config and its per-file failures)

**Status:** ready-for-agent

**Interfaces:** the hook's JSON output, which can now carry a correction and a warning together.

- The warning stays one line, even when several corrections fail.
- A recorded skill whose file has since been deleted has no correction. It is skipped without a warning.
- If the config itself is broken after compaction, the operator gets the config warning from ticket 03 once, not once per recorded skill.

**Limits:** the format and location of session records do not change, and old records are still not cleaned up. The harmlessness rules of ticket 02 apply.

- [ ] If some of several corrections fail after compaction, the others are injected and the warning names those that failed. A test checks both.
- [ ] If the session record cannot be written, the correction is injected and the warning says it may not be restored after compaction. A test checks both.
- [ ] Compaction in a session that used no corrections gives no output, even when the project has no config.
- [ ] In a real Claude Code session with this plugin, the warning is visible to the operator on all three events and the skill still runs. One response carries both a warning and a correction. Record what was observed under `## Comments`.
- [ ] All offline checks pass under `/usr/bin/python3`.
