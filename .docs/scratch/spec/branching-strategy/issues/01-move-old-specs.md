# 01: Move the old specs into the knowledge base

**What to build:** A reader finds every rule that still applies in the knowledge base or in a shipped file, and never needs one of the four old specs: `dot-docs`, `practice-boundaries`, `project-config` and `tutor`. Their folders are gone, and sources point at the commit that still holds them.

Follow "The old specs" and "The Tutor spec" under "This repository" in the [spec](../spec.md), and the rows about deleted specs under "Consumers".

**Serves:** **Old specs leave**, **Self-sufficient knowledge**.

**Blocked by:** None (can start immediately)

**Status:** resolved

## Acceptance criteria

- [x] **Self-sufficient knowledge, addresses:** `grep -rn "blob/main/.docs/scratch" .docs/okf` prints nothing, and `git cat-file -e <commit>:<path>` succeeds for each source that names a file under `.docs/scratch/`.
- [x] **Self-sufficient knowledge, content:** a reader who has only the knowledge base and the shipped files can state the release steps and the version policy, and finds no sentence that sends them to a spec, ticket or map for an answer.
- [x] **Old specs leave:** a reviewer lists every rule of the four specs as of `0e0037f` and says for each where it lives now or why it no longer applies. No rule is left over. The four folders do not exist in `main`, and `/usr/bin/python3 tests/verify.py` passes.
- [x] **Nothing else changes:** `git diff 0e0037f` shows no change in the hook's folder, the format of corrections, the comparison procedure or the `grilling` practice.

## Conditions and limits

- **Merges only:** work in a worktree on `implement/branching-strategy-01`, cut from `implement/branching-strategy`, and follow the local text under "Starting points" in the spec until the strategy file exists.
- Sources that name a file of these specs point at commit `0e0037f`.
- The release procedure and the version policy exist in full only in the Tutor spec. They move into the release playbook and the packaging concept.
- The playbooks for release, vendor modules and checks, and the packaging concept, state the content themselves and stop sending the reader to the Tutor spec.
- The offline link check stops reading the Tutor spec.
- The folder of the `branching-strategy` spec stays.
- Use the `okf-skills:okf` skill for concepts and `okf-skills:validate` with `.docs/okf --strict` at the end. Never use `okf-skills:backfill`.
- **History stays** (assumption): nobody rewrites `main`. Addresses on GitHub work only after the operator pushes it.
- **Nothing else changes:** the hook, its launcher and registration, the format of corrections, the comparison procedure, the `grilling` practice, the installed skills and existing client corrections stay as they are.

## How to verify

The offline checks and `git` commands cover the addresses and the deletion. The review of every old rule is done by a reviewer who did not move them, and its list goes under `## Comments`. Where a criterion says `main`, check this ticket's branch first and `main` after the implementation is merged.

## Comments

### 2026-12-14: rules moved

The four folders are deleted on `implement/branching-strategy-01`. The rules that still apply are in the knowledge base, in two new concepts and in changes to the existing ones.

| Criterion | Verdict | Evidence |
| --- | --- | --- |
| Self-sufficient knowledge, addresses | Passed | The search prints nothing. `git cat-file -e` succeeds for all 7 files of the old specs that sources name at `0e0037f`. |
| Self-sufficient knowledge, content | Passed | A sub-agent that had only a copy of the knowledge base and the plugin stated every release step and the whole version policy. It found no sentence in either that sends the reader to a spec, ticket or map of this repository. It also found four inexact statements, which were corrected afterwards. |
| Old specs leave | Passed on this branch | The folders are gone and the offline checks pass. The independent review below found two rules left over, and both are settled now. `main` is checked after the final merge. |
| Nothing else changes | Passed | `git diff 0e0037f` shows no change in the hook's folder, the format, the comparison procedure or the `grilling` practice. This ticket's own commit changes nothing under `plugins/`. |

**Offline checks.** With the Tutor spec deleted, `/usr/bin/python3 tests/verify.py` failed in `test_links_survive_install`. After the link check stopped reading that file, all 40 tests pass, and so do the 41 after merging ticket 02. `okf-skills:validate` with `.docs/okf --strict` reports no issues.

**Settled while working**

- **Rules about working documents** from `dot-docs` fitted no existing concept, so they have their own: `packaging/working-documents.md`. It also keeps the rule that the project's paths win over the defaults in installed skills. `AGENTS.md` has not stated that rule since `5ef9492`.
- **How to change a practice** from `practice-boundaries` also has its own concept: `playbooks/revise-practice.md`.
- **The `to-tickets` text that was not adopted** left no rules behind. One need behind it, going from a conversation to tickets without a spec, is recorded as open in `setup/practice-library.md`.
- **Addresses** use the full hash of `0e0037f`.
- **On screen**, a hook warning starts with the event's name and not with `yobta-tutor:`. The troubleshooting playbook said otherwise and is corrected. The plugin README describes the warning text itself and stays.

**Not settled by any spec.** The release steps do not say where release notes are kept or which number the first public release gets. The old specs did not say it either.

### 2026-12-14: independent review of every old rule

A reviewer who had not moved the rules, and had not seen the mover's notes, compared all 14 files at `0e0037f` with this branch at `f560af6`. The table covers 444 rules. Two were left over, one was weakened and one had changed its meaning. The other findings are small. With the fixes below, no rule is left over.

| Finding | Resolution |
| --- | --- |
| **F1, weakened:** no text that every session loads says that the project's paths win over a skill's defaults. The concept also claimed wrongly that the project instructions list all the paths. | The claim in `packaging/working-documents.md` is corrected, and the concept says that no instruction file states the rule. `AGENTS.md` stays as it is, because `5ef9492` removed that line before this move. |
| **F2, changed meaning:** "A practice says only what its skill would not do without it" was stated as a fact. | `setup/practice-library.md` now states it as the rule for new text and says that `to-tickets` still repeats its skill in places. |
| **F3, left over:** a changed practice is also tried through the skills that call it. | Added to `playbooks/revise-practice.md`. |
| **F4, left over:** the operator chose to rebuild the four planning practices, and the current texts were never compared with no practice. | The second part is now in `setup/practice-library.md`. The rebuild is not recorded there, because it was a plan and not a rule, and it has been dropped for now. |
| **F5, outdated:** the concepts do not mention the `domain-modeling` practice or its new check. | Left for the knowledge base update after the implementation is merged, as ticket 02 says. |
| **F6, wrong source:** the release playbook credited the Tutor spec with the copy that a local installation keeps. | It now cites the offline checks. |
| **F7, inexact step:** step 6 of the release promised an update and gave only the install commands. | The step now covers only the installation. Step 7 covers the update. |
| **F8, inexact:** not every hook test goes through `respond()`. | `playbooks/run-checks.md` now says so only of tests that send an event. |

The reviewer also found that what is known about the current texts is no part of a procedure. That section moved, in a shorter form, from `playbooks/revise-practice.md` to `setup/practice-library.md`.

**How to read it.** Statuses and quotes describe `f560af6`, before the fixes above. `n` is the number of rules in the row. User stories and criteria that only repeat a rule are covered by its row. Text in double quotes is copied from the destination, without footnotes and link targets. F1 to F8 are the findings above.

Statuses: **Lives** (stated or enforced now), **Replaced** (a later decision changed it), **Done** (bound one migration, finished or overtaken), **Evidence** (a record of what was seen, no rule), **Partly** or **Lost** (see the finding).

Short paths: `okf/` = `.docs/okf/`, `setup/` (with a file in capitals, `contract.md` or `evaluation.md`) = `plugins/yobta-tutor/skills/setup-tutor-yobta/`, `practices/` = its practice library for `mattpocock-skills`, `hooks/` = `plugins/yobta-tutor/hooks/`, `README` = the plugin's README, `verify.py` = `tests/verify.py`.

#### Tutor spec (`tutor/spec.md`)

| ID | n | Rule | Status | Where it lives now, or why it does not apply |
| --- | --- | --- | --- | --- |
| T1 | 3 | Project-specific behavior, vendor files intact, one repository without orchestration | Lives | okf/packaging/tutor-plugin.md: "leaves the vendors' files alone. It works inside one repository and needs no orchestration service." |
| T2 | 1 | One skill for initial setup and edits | Lives | okf/setup/setup-skill.md: "The same command creates corrections and revises them later." |
| T3 | 1 | Its description says when to use it, what it changes, what to type | Lives | okf/setup/setup-skill.md: "Its description has to tell an operator when to use the skill, what it changes and what to type." `SKILL.md` frontmatter does so |
| T4 | 2 | Module named after the plugin, file named after the skill | Lives | okf/setup/practice-library.md: "The directory carries the name of the Claude Code plugin and the file carries the name of the skill" |
| T5 | 1 | A new module needs no change to setup | Lives | okf/playbooks/add-vendor-module.md: "the setup skill itself does not change" |
| T6 | 3 | Practices are starting points, any subset may be adopted, a vendor need not be installed | Lives | okf/setup/practice-library.md: "Each project adopts the practices it wants, and setup for one vendor works without the others." |
| T7 | 1 | Table of included modules | Lives, stale | okf/setup/practice-library.md, "Layout". It lacks `domain-modeling`: F5 |
| T8 | 2 | Setup's work is in `SKILL.md`, and a correction covers only behavior its skill controls | Lives | okf/setup/project-correction.md: "only behavior that this skill controls" |
| T9 | 2 | One self-contained file, no frontmatter, links, URLs or companions | Lives | setup/contract.md: "without frontmatter, links, URLs or companion files". `verify.py` `test_project_practices_are_self_contained` |
| T10 | 5 | Meaning of Pre, Run and Post, each rule once, no empty sections | Lives | setup/contract.md: "State each rule once in Run or Post. Omit empty sections." |
| T11 | 4 | When Done looks like and Failure signals are allowed, one predicate each, no repetition | Lives | setup/contract.md: "It must be possible for the signal to occur while every postcondition holds." |
| T12 | 1 | Only a skill may link to a local example, and only if one predicate cannot show the difference | Lives | okf/setup/project-correction.md: "It may link to a local example, but only when one predicate cannot show what the result should look like." |
| T13 | 2 | Modules hold transferable rules, setup takes the rest from the project | Lives | okf/playbooks/add-vendor-module.md: "Setup supplies the tracker, paths, commands, permissions and the rules for integrating work." setup/SKILL.md: "Take paths, checks, tools and delivery rules from this project." |
| T14 | 1 | Another vendor only if asked for and available | Lives | setup/SKILL.md: "No practice introduces another vendor unless the project or operator explicitly requires that integration." and "No rule depends on an unavailable tool or check." |
| T15 | 2 | Plain-language request, ask only about unresolved choices that matter | Lives | setup/SKILL.md: "Ask only if an unresolved choice affects the result." |
| T16 | 3 | Fit the project, keep unrelated edits, a repeated request changes nothing | Lives | setup/SKILL.md: "Unrelated rules, hand edits and the behavior of untargeted aliases stay intact." and "Repeating the same request leaves the project unchanged." |
| T17 | 1 | A plugin update keeps project rules | Lives | okf/setup/practice-library.md: "Updating the plugin does not change corrections already in a project." |
| T18 | 2 | Config and correction are read on every call, whoever calls | Lives | okf/runtime/injection-hook.md: "It rereads both on every call". `test_delivery_rereads_project_files` |
| T19 | 5 | After compaction: current text, once per path, parallel calls survive, no other session or repository, an error leaves the skill usable | Lives | okf/runtime/session-records.md: "Its text appears once." and "skills called in parallel do not overwrite each other's entries". `test_namespace_and_parallel_restore`, `test_project_and_worktree_boundaries` |
| T20 | 2 | Check delivery apart from behavior, delivery does not guarantee compliance | Lives | okf/setup/setup-skill.md: "Text reaching a skill does not prove that the skill behaves better." okf/runtime/injection-hook.md: "cannot make the model comply" |
| T21 | 6 | Config in the checkout root or start directory, one required string, relative path, root allowed, unknown keys ignored | Lives | okf/runtime/project-config.md: "Required string, with no default." and "Other keys are ignored". `test_config_accepts_other_settings_and_the_root` |
| T22 | 6 | Name to file table, exact name and case, no near matches, other forms have none, `.md` only, inside the checkout | Lives | okf/runtime/project-config.md: "The skill name must match exactly, including case, even on a disk that ignores case." `test_skill_without_a_correction_is_silent`, `test_invalid_setting_warns` |
| T23 | 2 | Nothing stored outside the project, each worktree reads its own files | Lives | okf/runtime/project-config.md: "a clone, a moved checkout or a second machine needs no setup" and "In a linked worktree it reads that worktree's own copy." |
| T24 | 5 | Setup writes at the derived path, proposes a move, waits, copies rules from a file with another use, ignores vendor files | Lives | setup/SKILL.md: "Until the operator answers, write no correction for that skill." and "a vendor's own skill file is never a correction" |
| T25 | 1 | Bundled `tomli` on every Python | Lives | okf/runtime/project-config.md: "uses it on every Python version" |
| T26 | 6 | No config: directory for corrections alone, order of choice, outside `.claude/`, create, report, ask only on conflict | Lives | setup/SKILL.md: "Pick a directory for corrections alone" and "Stay outside `.claude/`, where Claude Code guards writes and loads some files by itself." |
| T27 | 2 | Usable config stays as it is, directory created when needed | Lives | setup/SKILL.md: "A directory that does not exist yet is created with its first correction." |
| T28 | 3 | Broken config: name the smallest repair, change nothing before agreement, then only that | Lives | setup/SKILL.md: "Leave every file untouched until the operator agrees. Then make only that edit and continue with the request." |
| T29 | 3 | Several skills each get their part, one skill leaves others alone, aliases keep their behavior | Lives | setup/SKILL.md: "For a change spanning several skills, each carries only its part." |
| T30 | 2 | An existing injector: name the overlap, leave settings unless migration was asked for | Lives | okf/setup/setup-skill.md: "setup names the overlap and leaves the hook settings alone. It migrates them only on request." `SKILL.md` has the first half only |
| T31 | 1 | A skill without a module can be configured | Lives | setup/SKILL.md: "With no matching practice, derive the correction from the request." |
| T32 | 3 | Paired comparison on isolated copies, everything else fixed, evidence chosen before | Lives | setup/evaluation.md: "Before running it, identify the intended effect, what must stay unchanged and what would make the difference worthwhile to the operator." |
| T33 | 3 | Report effect, side effects, benefit. A different answer proves nothing. Unobserved is unknown | Lives | okf/setup/setup-skill.md: "A different answer alone proves no benefit, and what nobody observed stays unknown." |
| T34 | 2 | Policy starts with the first public release, so 0.0.2 may follow 0.1.0 | Lives | okf/packaging/tutor-plugin.md: "The policy takes effect with the first public release." |
| T35 | 6 | SemVer, the four public interfaces, patch, minor, major, highest level | Lives | okf/packaging/tutor-plugin.md: "The public interface consists of skill names, accepted project settings, the rule that finds a correction, and promised behavior." and "the highest level applies" |
| T36 | 1 | `plugin.json` holds the version | Lives | okf/packaging/tutor-plugin.md: "The `version` in `plugin.json` is the only one" |
| T37 | 1 | Third-party updates must be enabled | Lives | okf/playbooks/release.md: "Third-party marketplaces update in the background only after a user or an administrator enables it" |
| T38 | 4 | Marketplace lists one relative source, one public skill, hooks found by default, launcher from `CLAUDE_PLUGIN_ROOT` | Lives | okf/packaging/tutor-plugin.md: "neither the plugin manifest nor the client registers the hook again" |
| T39 | 2 | The skill library ships, plugin data holds names only | Lives | okf/runtime/session-records.md: "A record holds names only, never correction text." |
| T40 | 1 | No list of public skills is needed | Lives | okf/packaging/tutor-plugin.md: "the manifest needs no list of skills to publish". The comparison with the upstream plugin was background |
| T41 | 8 | Events, inputs, results, output fields, silence, warnings, one config warning, warning with a correction | Lives | okf/runtime/injection-hook.md, "Events" and "Warnings". okf/runtime/session-records.md: "with one warning however many skills were used". `test_irrelevant_events_are_silent`, `test_unwritable_session_record_still_delivers_and_warns` |
| T42 | 2 | No permission granted, no project code run | Lives | okf/runtime/injection-hook.md: "It grants no permissions, runs nothing from the project". `test_project_modules_never_run` |
| T43 | 4 | Strict manifests, one skill, three events, untouched user profile | Lives | `test_validate_install_and_load_in_isolated_profile` |
| T44 | 1 | Installing alone creates nothing in a client | Lives | okf/packaging/tutor-plugin.md: "Installing the plugin creates nothing in the client's project, neither a config nor a correction." |
| T45 | 2 | Each goal names subject, trigger, modality, time, in plain language | Lives | setup/contract.md: "Identify the subject, any trigger and the time by which or during which the predicate must hold." |
| T46 | 4 | Other criteria: no extra section, focused question, symlink limits, the runtime creates no folder | Lives | okf/setup/project-correction.md: "If Pre, Run and Post express the whole change, the correction has no other section." `test_aliases_within_the_project`. The helper `respond()` compares all files |
| T47 | 1 | An earlier version can be reproduced from its revision | Lives | okf/playbooks/release.md: "The tag keeps each earlier version reproducible." |
| T48 | 2 | Release 1: classify, with three examples | Lives | okf/playbooks/release.md: "Classify each change as a patch, a minor or a major change". Examples in the policy table |
| T49 | 4 | Release 2: one version, record changes and migration, run the checks, what to reject | Lives | okf/playbooks/release.md: "Do not release with a broken link in a shipped file, a link inside a practice, or a public skill other than the setup skill." |
| T50 | 4 | Release 3: disposable profile, correction before and after, version and commands, fresh install as first baseline | Lives | okf/playbooks/release.md: "A client's correction is the same before and after the upgrade." |
| T51 | 4 | Release 4: publish the reviewed revision, tag it, notes, hosted install commands | Lives | okf/playbooks/release.md: "tag that same revision `v<version>` and provide the release notes" |
| T52 | 3 | Release 5: confirm the update, a local install proves nothing, roll back with a higher version | Lives | okf/playbooks/release.md: "Release a corrected version with a higher number that restores the earlier compatible behavior." |
| T53 | 3 | macOS and Linux, Python 3.9, Git optional | Lives | okf/packaging/tutor-plugin.md: "A client project does not need Git." |
| T54 | 5 | Setup does not commit, publish, grant, install or change repository settings | Lives | okf/setup/setup-skill.md: "setup commits and publishes nothing, grants no permissions, installs no plugins and changes no repository settings" |
| T55 | 1 | Anthropic's directory needs a licensing decision and its own checks | Lives | okf/playbooks/release.md: "It needs a decision about the license and has its own submission checks." |

#### Project config (`project-config/spec.md` and five tickets)

| ID | n | Rule | Status | Where it lives now, or why it does not apply |
| --- | --- | --- | --- | --- |
| C1 | 4 | Names of plugin, skill and command, shipped prose says `yobta-tutor` | Lives | okf/packaging/tutor-plugin.md: "Everything the plugin ships, prose included, calls it `yobta-tutor`." A search for "Tutor" in shipped files finds nothing |
| C2 | 2 | No alias, no `renames` entry | Lives | okf/packaging/tutor-plugin.md: "They have no alias, and the marketplace manifest has no `renames` entry for them." |
| C3 | 6 | Config file, key, no default, unknown keys, read on every call, committed | Lives | okf/runtime/project-config.md: "sits in the project root and is committed with the project" |
| C4 | 7 | Lookup table, exact match, other name forms, path limits, symlinks, root allowed, `.md` | Lives | okf/runtime/project-config.md: "A symlink is accepted if its target passes the same rules." |
| C5 | 2 | Same-named skills stay apart, adding or deleting a file is enough | Lives | okf/runtime/project-config.md: "they never receive each other's rules" and "Create a file to add a correction, and delete it to retire one." |
| C6 | 3 | Bindings, `list` and `bind` are gone, session records stay | Lives | okf/runtime/skill-bindings.md: "Bindings no longer exist." No such command in `inject.py` |
| C7 | 7 | Harmlessness: outranks delivery, exit 0, whole JSON or nothing, partial output dropped, no decision or block, no write to the project, 5 seconds | Lives | okf/runtime/injection-hook.md: "This outranks delivering a correction." and "the hook never writes to the project". Helper `respond()`, `test_registered_timeout`, `test_crashed_hook_script_only_warns` |
| C8 | 2 | Launcher and registered command survive a missing Python, script or launcher | Lives | `hooks/run.sh`, the `\|\| :` in `hooks.json`, `test_missing_launcher_is_silent`, `test_absent_python_only_warns` |
| C9 | 14 | The 14 rows of the outcomes table | Lives | okf/runtime/injection-hook.md, "Warnings". okf/runtime/session-records.md, "On restore". A test for each row. Cancellation at the timeout was seen in a real session, and the test covers only the registered 5 seconds |
| C10 | 5 | Warning in `systemMessage`, not standard error, one line with prefix and path, no file contents, no memory | Lives | okf/runtime/injection-hook.md: "Apart from paths, it never quotes what a file contains." and "The hook does not remember past warnings" |
| C11 | 4 | `tomli` with license, every Python, nothing to install, loaded explicitly | Lives | okf/runtime/project-config.md: "The hook loads this copy by its path". `test_missing_parser_only_warns` |
| C12 | 6 | Setup: config first, pick and report, keep, repair, derived path, propose a move | Lives | setup/SKILL.md: "Settle the config before writing any other file" |
| C13 | 1 | Version becomes 0.0.2 | Lives | `plugin.json` |
| C14 | 2 | Update the Tutor spec and README, drop its two old promises | Done | The spec is deleted, and no text states the promises |
| C15 | 5 | A good test runs the registered command, does not import, goes through the shared helper, covers every failure, package tests use a temporary profile | Lives | okf/playbooks/run-checks.md: "It does not import the hook's functions." and "Give every failure the hook can meet a test that checks both the delivered text and the warning." |
| C16 | 11 | Acceptance criteria | Lives | Each has a test in `verify.py`, except two: the search for old names, done once and repeated for this review, and the real sessions, see C20 |
| C17 | 4 | Not supported: outside corrections, several directories or per-skill paths, several files per skill, silencing warnings | Lives | okf/runtime/project-config.md: "These were left out on purpose:" |
| C18 | 1 | No Windows | Lives | okf/packaging/tutor-plugin.md: "Windows is not supported." |
| C19 | 3 | No migration from 0.1.0, repository and marketplace keep their names, practices unchanged | Done | Limits of that change |
| C20 | 4 | Ticket 02: warning visible on three events, with a prefix from Claude Code, not seen by the model, can travel with a correction | Lives | okf/runtime/injection-hook.md: "The operator sees the warning, with the event's name in front of it" |
| C21 | 1 | Ticket 02: no bytecode in the project | Lives | `-B` in `run.sh`. `test_plugin_inside_the_project_leaves_no_bytecode` |
| C22 | 1 | Ticket 01: uninstall before moving the plugin directory, install after | Lives | okf/playbooks/release.md: "uninstall the plugin before the move and install it again afterwards" |
| C23 | 2 | Ticket 03: the license ships, `apps/web:deploy` has no correction and no warning | Lives | `test_validate_install_and_load_in_isolated_profile`, `test_other_name_forms_are_silent_even_without_a_config` |
| C24 | 4 | Ticket 04: one line for several failures, deleted file skipped, one config warning, silence without use | Lives | okf/runtime/session-records.md: "Skipped without a warning." `test_compaction_restores_what_it_can_and_names_the_rest` |
| C25 | 2 | Ticket 04: old records are not cleaned up, a warning does not withdraw earlier text | Lives | okf/runtime/session-records.md: "Nothing in the hook deletes old records." okf/runtime/injection-hook.md: "A warning does not withdraw text that was injected earlier in the conversation." |
| C26 | 2 | Ticket 05: verify setup in real sessions on disposable projects, mark what was not run | Lives | okf/setup/setup-skill.md: "report every scenario that was not run as unverified" |
| C27 | 1 | Ticket 05: setup gains no permission to commit, publish or delete | Lives | setup/SKILL.md: "Setup grants no new permission to publish, merge or delete work." |
| C28 | 4 | Ticket 05: what was not verified | Lives | okf/setup/setup-skill.md, "Some cases have not been tried". It leaves out that the repair of a path outside the project was never run, which the ticket says in its table |
| C29 | 2 | Headless sessions cannot approve a move, a shared directory delivers ordinary pages | Lives | okf/setup/setup-skill.md: "A headless session cannot approve a command" and "an ordinary page such as `triage.md` would be delivered to a skill named `triage`" |

#### Working documents (`dot-docs/spec.md` and one ticket)

| ID | n | Rule | Status | Where it lives now, or why it does not apply |
| --- | --- | --- | --- | --- |
| D1 | 2 | `.docs/agents/` and `.docs/scratch/` hold the documents | Lives | okf/packaging/working-documents.md, "Places". `AGENTS.md`, `.docs/agents/issue-tracker.md` |
| D2 | 2 | Paths of specs, tickets and maps | Lives | `.docs/agents/issue-tracker.md`: "`.docs/scratch/spec/<feature-slug>/spec.md`" |
| D3 | 2 | `.docs/adr/` appears with the first ADR, also per context | Lives | `.docs/agents/domain.md`: "creates them lazily when terms or decisions actually get resolved" and "`src/<context>/.docs/adr/`" |
| D4 | 1 | Nothing at the old places, no copies or links | Lives | okf/packaging/working-documents.md: "create neither `docs` nor `.scratch`" |
| D5 | 1 | The project's paths replace defaults in installed skills, and every session is told so | **Partly** | okf/packaging/working-documents.md: "replace those defaults". No text that a session loads by itself says it: F1 |
| D6 | 1 | Installed skills stay unedited | Lives | okf/packaging/working-documents.md: "Leave the installed skills unedited" |
| D7 | 1 | Which skills name which defaults | Lives | okf/packaging/working-documents.md, second table. Confirmed in the installed 1.3.1 |
| D8 | 1 | These documents are not part of the package | Lives | okf/packaging/working-documents.md: "None of them is part of the package." |
| D9 | 1 | `GLOSSARY.md` stays in the root | Lives | okf/packaging/working-documents.md, "Places" |
| D10 | 1 | Search with `rg --hidden` or `git grep` | Lives | okf/packaging/working-documents.md: "Use `rg --hidden` or `git grep`." |
| D11 | 1 | Point `/setup-matt-pocock-skills` at `.docs/agents/` | Lives | okf/packaging/working-documents.md: "If you rerun it, point it at `.docs/agents/`." |
| D12 | 1 | Use `/usr/bin/python3` here | Lives | okf/playbooks/run-checks.md: "`.tool-versions` pins no Python" |
| D13 | 1 | The checks read the links of the Tutor spec | Replaced | The branching strategy spec, "Consumers": the link check stops reading it |
| D14 | 4 | Four exact lines in `AGENTS.md` | Replaced | Commit `5ef9492` turned `AGENTS.md` into an index. One of the lines is D5 |
| D15 | 7 | `git mv`, one commit, stage first, no unrelated edits, link depth, stale-path search, URLs untouched | Done | Bound one migration. `docs` and `.scratch` are not tracked |
| D16 | 1 | Leave the mismatch in the frontier rule alone | Done | `.docs/agents/issue-tracker.md` now uses `problems/` throughout |

#### Practice boundaries (`practice-boundaries/spec.md` and four tickets)

| ID | n | Rule | Status | Where it lives now, or why it does not apply |
| --- | --- | --- | --- | --- |
| P1 | 22 | The text of `grilling` | Lives | practices/grilling.md equals the block in the spec line for line |
| P2 | 11 | The text of `wayfinder`, without P3 | Lives | practices/wayfinder.md, identical |
| P3 | 2 | Research creates no branch, and briefs repeat that ban | Replaced | The branching strategy spec, "Practice texts", removes the ban on purpose. Now: "any branching rules that apply to the research" |
| P4 | 26 | The text of `to-spec` | Lives | practices/to-spec.md equals the block, plus the strategy line |
| P5 | 19 | The new text of `to-tickets` | Replaced | Not adopted ("Outcome" of the spec). practices/to-tickets.md is the text of `f6e8238` plus the strategy line |
| P6 | 4 | What each planning practice is responsible for and where a gap goes | Lives | okf/setup/practice-library.md, "Who is responsible for what". For `to-tickets` it describes the text in use |
| P7 | 1 | A practice says only what its skill would not do without it | **Changed** | okf/setup/practice-library.md: "A practice says only what its skill would not do without it." An aim is now stated as a fact, and it is false for `to-tickets`: F2. The rule itself is in okf/playbooks/revise-practice.md: "Add a rule only if the skill does not already follow it and it belongs to this practice." |
| P8 | 3 | Three deliberate overlaps | Lives | okf/setup/practice-library.md: "Three overlaps are deliberate:" |
| P9 | 1 | A rule disappears only if its meaning lives elsewhere or it is dropped on purpose | Lives | okf/playbooks/revise-practice.md: "Account for every rule you remove." |
| P10 | 1 | Somebody else checks rule by rule | Lives | okf/playbooks/revise-practice.md: "Have somebody who did not write the new text check this rule by rule." |
| P11 | 1 | Each text works without another file | Lives | `test_project_practices_are_self_contained`, `test_each_practice_works_as_the_only_file_in_a_client` |
| P12 | 5 | Grilling writes nothing, does not start the next skill, asks nothing it can work out, surfaces obstacles and conflicts | Lives | practices/grilling.md: "Grilling never creates, edits or deletes a file" and "without starting it" |
| P13 | 2 | Calling skills still write the glossary, `wayfinder` goes on after the interview | Lives | okf/setup/practice-library.md: "have `domain-modeling` write the glossary and ADRs during an interview". practices/grilling.md: "has returned to a calling skill that still has work to do" |
| P14 | 1 | `grill-with-docs` needs no correction | Lives | okf/setup/practice-library.md: "`grill-with-docs` therefore needs no practice of its own." |
| P15 | 1 | A duty of a person needs no criterion | Lives | okf/setup/practice-library.md: "People have expectations and not requirements" |
| P16 | 12 | Rules of `grilling`, `wayfinder` and `to-spec` that moved out, and the assumption that skills keep the wording of 1.3.1 | Lives | okf/setup/practice-library.md: "If a later version drops one of these, the practice needs the rule." The rest is in the new texts |
| P17 | 5 | Rules of `to-tickets` that moved out | Replaced | That text was not adopted, and the old text still has them |
| P18 | 1 | `to-tickets` works without a spec | Lives as open | okf/playbooks/revise-practice.md: "The operator also wants to go from a conversation straight to tickets when a task is small" |
| P19 | 1 | A rule about priorities stays open | Lives | okf/setup/practice-library.md: "Whether agents need a rule about priorities is undecided." |
| P20 | 4 | Compare under the comparison procedure, own config per copy, a task that exercises the rules, interviews from prepared facts | Lives | okf/playbooks/revise-practice.md: "Give each disposable copy its own config that names the directory with the text under test." |
| P21 | 1 | Three runs of each text decide whether a rule is lost | Replaced | The spec's own "Outcome" calls such a verdict weak. okf/playbooks/revise-practice.md: "do not read much into a few runs" |
| P22 | 1 | Report every run and what was not exercised | Lives | okf/playbooks/revise-practice.md: "Report every run, and name what no session exercised." |
| P23 | 1 | Test a changed practice through the skills that call it too | **Lost** | The playbook names only the practice's own command: F3 |
| P24 | 3 | Outcome: three texts adopted, "no worse" unproven for `wayfinder`, old and new text is the wrong question | Lives | okf/playbooks/revise-practice.md: "Compare with a session that has no practice at all." |
| P25 | 1 | Outcome: the operator chose to rebuild the four practices from observed failures and operator decisions | **Lost** | Only the general method is kept: F4 |
| P26 | 1 | Merged lines were followed only in part | Lives | okf/playbooks/revise-practice.md: "give each rule its own line" |
| P27 | 3 | Nothing else changes, consumers need no adjustment, leave the local config edit out | Done | Limits of that change. The config edit is committed |
| P28 | 2 | Edits reach this repository on the next call, client corrections never change | Lives | okf/setup/practice-library.md: "an edit to a practice takes effect on the next call" |
| P29 | 12 | Acceptance criteria | Done | They judged that change. What lasts is in P9 to P13 and P20 to P24 |
| P30 | 4 | Tickets 01 to 04: results, judges' tables, limits of the evidence | Evidence | Kept in Git at `0e0037f`. The open result for `wayfinder` is in okf/playbooks/revise-practice.md |
