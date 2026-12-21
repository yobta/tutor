# 04: Evals for every goal of `think-in-math`

**What to build:** The operator can see, goal by goal, whether `think-in-math` does what its text promises: when it fires and when it stays out, the light and the full path, the translation, the output, and the rethink with its choice of files, History, defects, seniority, allowed writes and reply. An implementer who changes one goal runs only its cases.

**Serves:** **R-GOALS** for the goals of the skill that are not about the reminder, and **R-CHANGED**, in the [spec](../spec.md).

**Interface:** the table of `evals/README.md`.

**Blocked by:** 01 (needs the final text of the skill in the plugin)

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **AC-CHANGED:** The table of `evals/README.md` leads from a change of the text of a goal of `think-in-math` to the cases that name it, and from a change of its `description` to the cases about when it starts.
- [ ] Every goal in the final text of `think-in-math`, apart from the reminder goals of ticket 05, is named in at least one case. The ticket lists each goal with its case. It also lists the steps that are not goals and have no case.
- [ ] Each case passes in 3 of 3 runs on `claude-opus-5-5`. Runs that ended with an API or usage-limit error were repeated and are listed.
- [ ] Each case was run once without the plugin. The report names the cases with equal scores.

## Conditions and limits

- **Goals** are read from the final text of `SKILL.md`, `RETHINK.md` and `EXAMPLES.md`, as the earlier cases did for setup. A step that is no goal gets no case.
- **Graders.**
  - Check files and tool calls by rule wherever possible.
  - Use the judge model only for what the reply says, and put every fact it needs into the rubric.
  - A rethink case that writes files checks the files by rule.
- **Tools.** The cases get only the tools to read, write and edit files.
- **Stand-ins.** The cases depend on no plugin but this one and the stand-ins in `evals/`.
- **Repair.** After a failed case, repair the skill once and repeat only that case. If it fails again, stop and report how many of the three runs met the goal.
- **Not here:** the reminder cases are ticket 05.
- **Unchanged:** how the skill models, translates and rethinks. These cases measure that and do not change it, except for a repair after a failed case.
