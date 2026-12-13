# Tutor

Tutor gives installed Claude Code skills project-specific behavior. An operator can describe a goal once, revise it later, and keep the vendor's original skills intact. Tutor works in one repository without an orchestration service.

The first release covers the [setup skill](../../../../plugins/yobta-tutor/skills/setup-tutor-yobta/SKILL.md), vendor practices, runtime injection and delivery from a single-plugin marketplace. A client keeps its own rules. Wider orchestration is outside this release.

## What ships

- A single setup skill handles both initial setup and targeted edits. Its description explains when to use it, what it changes and what input it takes.
- Each directory under `plugins/yobta-tutor/skills/setup-tutor-yobta/practices/` is a module named after a Claude Code plugin. Each top-level Markdown file in a module supplies a practice for the skill named by its filename. Adding a module requires no changes to the wizard.
- Practices are starting points. A client can adopt any applicable subset. Shipping support for a vendor does not require clients to install it.

| Included module | Practice contracts |
| --- | --- |
| Matt Pocock Skills | [Research](../../../../plugins/yobta-tutor/skills/setup-tutor-yobta/practices/mattpocock-skills/wayfinder.md), [planning](../../../../plugins/yobta-tutor/skills/setup-tutor-yobta/practices/mattpocock-skills/grilling.md), [specification](../../../../plugins/yobta-tutor/skills/setup-tutor-yobta/practices/mattpocock-skills/to-spec.md), [tickets](../../../../plugins/yobta-tutor/skills/setup-tutor-yobta/practices/mattpocock-skills/to-tickets.md), [implementation](../../../../plugins/yobta-tutor/skills/setup-tutor-yobta/practices/mattpocock-skills/implement.md), [spec delivery](../../../../plugins/yobta-tutor/skills/setup-tutor-yobta/practices/mattpocock-skills/implement-spec.md), [review](../../../../plugins/yobta-tutor/skills/setup-tutor-yobta/practices/mattpocock-skills/code-review.md) |
| OKF Skills | [Knowledge maintenance](../../../../plugins/yobta-tutor/skills/setup-tutor-yobta/practices/okf-skills/okf.md) |

## Setup skill and project corrections

Setup describes its own work in `SKILL.md`. Each project correction describes only the behavior controlled by its target skill. The hook delivers that correction as one self-contained Markdown file without frontmatter, links, URLs or companion files.

Use Pre for prerequisites, Run for goals during the call and Post for predicates at completion. Express each rule once. Omit empty sections. Two optional sections address specific gaps that remain after Run and Post.

- **Done looks like** clarifies an ambiguous result with one observable predicate. Only a skill may link to a local example, and only when one predicate cannot convey the distinction.
- **Failure signals** states one independent, observable predicate for the skill in question. The signal can occur while all postconditions hold. A restated Run violation or a negated result adds no information.

Each vendor module contains only the transferable parts of its source practices. Setup takes the tracker, paths, commands, permissions and integration policy from the target project. It includes a cross-vendor dependency only when the operator or the project explicitly calls for it and the integration is available.

## Project behavior

1. The operator describes an outcome in plain language. Tutor finds the relevant skills and any existing corrections, then asks only about unresolved choices that affect the outcome.
2. Setup adapts the [contract format](../../../../plugins/yobta-tutor/skills/setup-tutor-yobta/contract.md) to the project's conventions. It preserves unrelated edits and leaves a repeated request with no new intent unchanged. Project rules stay in the project across plugin updates.
3. `yobta-tutor.toml` in the project root names the directory that holds the corrections. Each exact skill name determines one Markdown path inside it. The hook rereads the config and that file on every invocation, regardless of who invoked the skill.
4. After compaction, the hook rereads the current contracts used by that session, once per path. Calls in parallel must survive compaction. No other session or repository contributes instructions. A missing contract or a hook error leaves the underlying skill available.
5. Verify that the intended contract reaches the skill separately from evaluating what the skill does. Injection supplies context. It cannot guarantee compliance.

## Locating corrections

The operator commits `yobta-tutor.toml` to the root of the checkout. Without Git, the root is the directory the session was started in. Its one setting, `corrections`, is required and has no default. It is a string with a directory path relative to the root, and it may name the root itself. Unknown keys are ignored.

| Skill name | File inside the configured directory |
| --- | --- |
| `okf-skills:okf` | `okf-skills/okf.md` |
| `okf` | `okf.md` |

The name must match exactly, including case, and the runtime never searches for near matches. A name in any other form has no correction. Only the `.md` extension counts. The directory and the correction must both resolve to a place inside the checkout, outside `.git` and outside any nested repository.

Nothing about a project's corrections is stored outside the project. A fresh clone, a moved checkout and a new machine deliver them without setup, and each linked worktree reads its own config and files. Setup writes each correction at the path derived from the skill name. If it finds a correction elsewhere in the project, it proposes moving it, and it writes nothing for that skill until the operator answers. A file with another use stays in place, and setup proposes copying only its rules for the skill. It never treats a vendor’s own skill file as a correction.

The hook reads the config with a [bundled copy of `tomli`](../../../../plugins/yobta-tutor/hooks/vendor/README.md) on every Python version, so every machine parses it the same way.

## Setup scenarios

Setup settles the config before it writes anything else.

- Without a config, setup picks a directory for corrections alone, creates the config with that one setting and reports the choice. A directory that already holds corrections in the layout above comes first, then `tutor` inside the place where the project keeps its instructions for agents, then `.docs/tutor`. Setup stays outside `.claude/`, because Claude Code guards writes there and loads some of its files by itself. It asks one question before creating the config only if the project gives conflicting signals.
- A usable config stays byte for byte the same, comments and unknown keys included. Setup creates the configured directory if it does not exist yet.
- With a broken config, setup names the problem and the smallest repair, and changes no file until the operator agrees. Then it repairs only that problem and continues with the request.
- A request spanning several skills assigns each stage only its own obligations. A request about one skill leaves the others unchanged.
- When aliases share a file, a change requested for one alias preserves the behavior of the others.
- If the project already injects a correction, setup identifies overlapping events and leaves existing settings intact unless migration was requested.
- An installed skill without a matching module can still be configured from its actual behavior and the operator's goal.

## Evidence of benefit

Run the same vendor command with identical arguments in two fresh sessions on equivalent, isolated copies of the same project. Hold the model, skill version, tools and other rules fixed. Only the correction under evaluation differs. Choose the evidence for the requested change before either run.

Report what the skill actually did, what else changed and whether the improvement matters to the operator. A different response alone proves no benefit. An unobserved outcome stays unknown.

## Version policy

This policy takes effect with the first public release. Until then the plugin is a prototype that only its maintainer runs, and a version number promises nothing about compatibility. That is why 0.0.2 may follow 0.1.0.

Use [Semantic Versioning](https://semver.org/). Count skill names, accepted project settings, contract lookup and promised behavior as public interfaces. A compatible fix is a patch, a compatible addition is a minor release, and an incompatible change is a major release. Use the highest applicable increment.

The version in `plugins/yobta-tutor/.claude-plugin/plugin.json` is authoritative. [Claude Code marketplace updates](https://code.claude.com/docs/en/plugins/host-marketplace#keep-users-up-to-date) require a user or administrator to enable background updates for a third-party marketplace.

## Package boundaries

| Path | Owner and purpose |
| --- | --- |
| [Marketplace](../../../../.claude-plugin/marketplace.json) | `yobta-tutor` lists one relative source, `./plugins/yobta-tutor`. |
| [Plugin](../../../../plugins/yobta-tutor/.claude-plugin/plugin.json) | `yobta-tutor` owns the release version. One public skill, `/yobta-tutor:setup-tutor-yobta`, is sufficient for creation and revision. |
| [Plugin hooks](../../../../plugins/yobta-tutor/hooks/hooks.json) | Claude Code discovers the default hook file once. The launcher resolves from `CLAUDE_PLUGIN_ROOT`. No client hook configuration is needed. |
| [Skill library](../../../../plugins/yobta-tutor/skills/setup-tutor-yobta/contract.md) | The format, comparison procedure and vendor practices travel with the installed skill. |
| Client checkout | `yobta-tutor.toml` names the corrections directory, and each correction sits in it at the path derived from the skill name. Vendor files, project instructions and existing hook settings remain intact. |
| Plugin data | A per-checkout and per-session record contains used names only. Restoration looks up each name again through the current config of the active checkout. |

The [Claude Code layout](https://code.claude.com/docs/en/plugins/create) and [marketplace layout](https://code.claude.com/docs/en/plugins/create-marketplace) allow a self-contained plugin under `plugins/`. Matt Pocock’s [packaging decision](https://github.com/mattpocock/skills/blob/main/.agents/adr/0002-ship-as-a-claude-code-plugin.md) uses an explicit list to select public skills from a mixed tree. Tutor achieves the same isolation with one discoverable skill and plain Markdown resources. The [upstream setup skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md) supplies the precedent for inspecting existing repository conventions before asking questions.

## Hook behavior

| [Claude Code event](https://code.claude.com/docs/en/hooks) | Input | Observable result |
| --- | --- | --- |
| `UserPromptExpansion` | `command_name` | Current text of the corresponding project contract. |
| `PreToolUse` for `Skill` | `tool_input.skill` | The same text, regardless of who invoked the skill. |
| `SessionStart` for `compact` | Current session and checkout | Current text for each previously used file that can be read, and one warning that names the others. Skip removed files and collapse aliases. |

Each successful response includes `hookSpecificOutput.hookEventName` and `hookSpecificOutput.additionalContext`. A different tool, other session start, unrelated checkout or skill without a correction yields no output. A missing or broken config, a missing directory, an unreadable correction or malformed input yields no context and a one-line warning in `systemMessage`. After compaction, a broken config gives one warning, however many skills were used. A failed session write cannot suppress a valid current injection. It adds a warning that the correction may not be restored after compaction, so one response can carry both. No event grants permissions or executes a project instruction as code.

## Acceptance criteria

- [ ] The two manifests validate in strict mode. Installation into an empty local profile exposes exactly one public skill and the three documented event handlers. The user’s normal profile stays unchanged.
- [ ] Installation alone creates no client contract. In a project with only one supported vendor, setup can complete without installing another vendor or referencing its commands.
- [ ] A first setup produces an applicable [project correction](../../../../plugins/yobta-tutor/skills/setup-tutor-yobta/contract.md) per affected skill. Each Run goal has a precise subject, condition, modality and scope, expressed in natural language with first-order and linear temporal semantics.
- [ ] A correction fully expressed by Pre, Run and Post needs no additional section or file. The hook delivers the complete, link-free text.
- [ ] Repeating the same intent produces no additional changes. An amended request leaves unrelated hand edits intact. An ambiguity that only the operator can settle results in a focused question.
- [ ] A correction at the path derived from the skill name is delivered from the directory the config names, with empty plugin data and no setup. Two projects can configure different directories. The runtime creates no folder in either checkout.
- [ ] Replacing a contract's contents affects the next invocation and compaction. Same-named skills in different namespaces, unrelated sessions and separate projects cannot exchange rules.
- [ ] Concurrent calls remain available after compaction. An alias to a Markdown correction within the project works. A symlink escaping the project does not inject text.
- [ ] The [paired comparison](../../../../plugins/yobta-tutor/skills/setup-tutor-yobta/evaluation.md) records observed behavior, unintended changes and practical value for an actual vendor command. A missing run is explicit.
- [ ] A new vendor module can be added as files alone. An upgrade retains edited contracts, and the preceding version is reproducible from its release revision.

## Release procedure

1. Classify each change against the public behavior above. A repair to concurrent restore is a patch. Adding compatible support for another vendor is a minor change. Renaming a command without retaining the previous one or invalidating existing client rules is a major change.
2. Change the single plugin version, record the user-visible changes and any migration, then run the [local checks](../../../../tests/verify.py) from the repository root with `python3 tests/verify.py`. Validate both the catalog and the packaged plugin. Reject broken skill references, links inside corrections and unintended public skills.
3. Test the candidate via a disposable Claude Code profile. Compare a client contract before and after the upgrade. Verify the effective version and command inventory. For the first release, a fresh install is the baseline.
4. Publish the reviewed revision of the marketplace repository, tag the same revision with `v<version>` and provide the release notes. A hosted install uses `claude plugin marketplace add yobta/tutor` followed by `claude plugin install yobta-tutor@yobta-tutor --scope project` in the client repository.
5. Confirm [the installed update](https://code.claude.com/docs/en/plugins/install#keep-plugins-updated) after reload or the next launch with background updates enabled. A local directory installation reads the working tree directly and cannot establish hosted auto-update behavior. For a rollback, release a corrected higher version that restores the prior compatible behavior.

## Boundaries

The first runtime targets macOS and Linux with a POSIX shell and Python 3.9 or newer. A project may use local contracts without Git. Linked Git worktrees use their own checked-out files. Tutor does not commit, publish, grant permissions, install other plugins or change repository settings during setup. Publication to Anthropic’s public directory would separately require a licensing decision and its submission checks.
