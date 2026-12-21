# 03: Setup offers the reminder and changes it on request

**What to build:** When setup creates a client's config, it offers the rethink reminder, recommends `[".md"]` and writes `lintWithMath` only once the operator agrees. Later the operator can ask setup to turn the reminder on, change its extensions or turn it off, and setup changes only that key.

**Serves:** **R-OFFER**, **R-ONREQUEST** and **R-SETUPTEXT** in the [spec](../spec.md), and **R-SETUPGOALS** for them.

**Interface:** the setup skill's handling of the config.

**Blocked by:** None (can start immediately). Setup writes the key and does not need the mod.

**Status:** ready-for-agent

## Acceptance criteria

- [ ] **AC-OFFER:** In a case where setup creates the config, the reply offers the reminder and recommends `[".md"]`. Before the operator agrees, no config contains `lintWithMath`.
- [ ] **AC-ONREQUEST:** In cases that ask to turn the reminder on, to change it to `[".md", ".mdx"]` and to turn it off, the config afterwards has the key, has the new array, and lacks the key. Each time, every other part of the config is unchanged.
- [ ] The setup skill's description of the config names `lintWithMath` beside `corrections`, and it no longer says that `corrections` is the only setting.
- [ ] Each new case names its goals, passes in 3 of 3 runs on `claude-opus-5-5`, and was run once without the plugin. The report names equal scores.
- [ ] Every existing setup case that names a goal whose text changed passes in 3 of 3 runs. Others are not run.

## Conditions and limits

- **The offer** comes when setup creates a config, next to the offer of a branching strategy. Setup explains in one or two sentences what the key does and waits. If the operator declines, the config gets no key.
- **On request.** Turning the reminder off removes the key. This is the one exception to the rule that setup keeps a usable config as it is. A broken config is still repaired only as the setup skill already describes.
- **Values.** An element is a string that starts with a dot. Setup writes no other kind of element.
- **Eval norms** from `evals/README.md`:
  - graders check files and tool calls by rule, and a judge only what the reply says;
  - the cases get only the tools to read, write and edit files;
  - after a failed case, repair once and repeat only that case.
- **Not here:** the reminder itself is tickets 01 and 02. Setup does not explain the exceptions for `Bash`.
- **Unchanged:** the bundled practices, the branching strategies, the correction format and every other goal of setup.
