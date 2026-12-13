# Move project docs under `.docs`

Status: resolved

## Problem Statement

The repository keeps its working documents in two root directories: `docs` holds the agent docs, and `.scratch` holds specs, tickets and maps. The maintainer wants both in one hidden directory. Agents find these documents only through paths written in other files, so a move that misses one reference sends an agent to a place that no longer exists.

## Solution

`docs` becomes `.docs`, and `.scratch` becomes `.docs/scratch`. Every other file in the repository that names an old path is updated in the same commit. This spec keeps the old names, because it describes the move.

| Before | After |
| --- | --- |
| `docs/agents/` | `.docs/agents/` |
| `docs/adr/` (not created yet) | `.docs/adr/` (still not created) |
| `.scratch/spec/<feature-slug>/` | `.docs/scratch/spec/<feature-slug>/` |
| `.scratch/wayfinder/<problem-slug>/` | `.docs/scratch/wayfinder/<problem-slug>/` |

## User Stories

1. As the maintainer, I want one hidden directory for working documents, so that the repository root has one less directory and no visible working documents.
2. As the maintainer, I want the files moved with their Git history, so that I can still trace why a document says what it says.
3. As the maintainer, I want the move and the reference updates in one commit, so that no revision has broken paths.
4. As an agent starting a session, I want the project instructions to name the new locations, so that I open the agent docs on the first try.
5. As an agent publishing a spec, I want the issue tracker doc to name the new specs directory, so that I do not recreate `.scratch`.
6. As an agent writing tickets, I want the ticket path to sit under the new specs directory, so that tickets stay beside their spec.
7. As an agent charting a map, I want the wayfinder paths updated, so that maps and their tickets land in the new location.
8. As an agent recording the first ADR, I want the domain doc to name `.docs/adr/`, so that I do not create a new `docs` directory.
9. As an agent running an installed skill that has an old path written into it, I want the project instructions to say which location wins, so that I follow the project and not the skill's default.
10. As a reader of the Tutor spec, I want its relative links to work from the new depth, so that I can still open the files it cites.
11. As a contributor, I want the offline checks to read the Tutor spec at its new location, so that broken links still fail the run.
12. As a Tutor user, I want the published plugin unchanged, so that this reorganization does not reach my project.

## Implementation Decisions

This spec names file paths because the paths are the decision.

### Move

- Rename `docs` to `.docs` and `.scratch` to `.docs/scratch` with `git mv`. Stage this spec first, so that Git tracks it at its new path too.
- Put the move and every reference update in one commit, and leave unrelated working-tree edits out of it.
- Leave nothing at the old locations: no copies, symlinks or forwarding files.
- Do not create `.docs/adr/`. It still appears with the first ADR.

### Consumers

| Consumer | Adjustment | Check |
| --- | --- | --- |
| `AGENTS.md` | Three pointers and one new line, as written below. | Stale-path search and a verbatim check |
| `CLAUDE.md` | None. It only imports `AGENTS.md`. | None needed |
| `domain.md` in the agent docs | Five lines that name `docs/adr/`, including the context-level paths and both directory trees. | Stale-path search |
| `issue-tracker.md` in the agent docs | Seven lines that name `.scratch/`. | Stale-path search |
| `triage-labels.md` in the agent docs | None. It names no path. | None needed |
| Tutor spec | Its 17 relative links go one level deeper, from `../../../` to `../../../../`. | Existing link check |
| `tests/verify.py` | The path to the Tutor spec in the link check. | The check fails if the file is missing |
| Plugin, marketplace manifest, `think-in-math` skill | None. They name neither directory. | Stale-path search |

URLs that contain `/docs/`, such as `code.claude.com/docs/`, are not references to this directory and stay as they are.

### Project instructions

`AGENTS.md` changes in exactly these places. The maintainer has approved the new line. The tracker line currently reads "under ." because its directory name is missing; the replacement below fixes that.

```md
Issues and specs live as local markdown files under `.docs/scratch/`. See `.docs/agents/issue-tracker.md`.
```

```md
Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`, recorded in each issue's `Status:` line. See `.docs/agents/triage-labels.md`.
```

```md
Single-context: `GLOSSARY.md` and `.docs/adr/` at the repo root. See `.docs/agents/domain.md`.
```

The new line sits directly under the `## Agent skills` heading. It is already in the working tree and belongs in the same commit as the move:

```md
The locations below replace any default path written in an installed skill.
```

### Installed skills

Matt Pocock Skills 1.3.1 has the old defaults written into several skills: `domain-modeling` and `improve-codebase-architecture` name `docs/adr/`, `to-tickets` and `ask-matt` name `.scratch/`, and `code-review` looks for specs in both directories. These are vendor files and stay unedited. The new line in `AGENTS.md` tells agents to ignore those defaults, and it reaches them because the project instructions are loaded in every session.

## Testing Decisions

A good check here observes what a reader of the repository would hit: a link that does not resolve, or a path that no longer exists.

- **Seam:** the existing offline checks in `tests/verify.py`. Their link check already resolves every relative link in the Tutor spec, so it catches both a missed path and a missed link depth. No new seam is needed.
- **Stale-path search:** a one-time search at completion covers paths in backticks, which the link check does not read. It does not become a permanent test, because it guards a single migration.

Acceptance criteria:

- [x] `docs` and `.scratch` do not exist at the repository root, and every file tracked under them before the move is tracked under its new path.
- [x] `git log --follow` on a moved agent doc shows commits from before the move.
- [x] `tests/verify.py` passes. All 13 tests passed before the move.
- [x] The search below prints nothing. Before the move it matches 16 lines in four files: `AGENTS.md`, `domain.md`, `issue-tracker.md` and `tests/verify.py`. Those counts leave out this spec, which the search skips at its new location.

  ```sh
  git grep -nP '\.scratch|(?<![.\w])(?<!code\.claude\.com/)docs/' -- ':!.docs/scratch/spec/dot-docs'
  ```

- [x] `AGENTS.md` contains the four lines above verbatim.
- [x] The commit contains the move and every reference update, and changes nothing under `plugins/` or `.claude-plugin/`.

## Out of Scope

- Editing installed vendor skills or the templates they ship.
- Changing the plugin or its version. The package does not contain these directories.
- Moving `GLOSSARY.md`, which stays at the repository root when it is created.
- Rewriting the content of the moved documents beyond their paths.
- Correcting the frontier rule in the issue tracker doc. It scans `<effort>/issues/`, while maps keep their tickets in `problems/`. The mismatch predates this move; only its prefix changes here.

## Further Notes

- **Assumption:** the rename also applies to the context-level ADR paths in `domain.md`, so `src/<context>/docs/adr/` becomes `src/<context>/.docs/adr/`. The repository has no such directories today; the aim is one convention.
- **Search tools:** `rg` skips hidden directories by default, so a plain search will no longer find the agent docs. Use `rg --hidden` or `git grep`.
- **Setup skill:** running `/setup-matt-pocock-skills` again would look for `docs/agents/` and could recreate it. Point it at `.docs/agents/` if it is ever rerun.
- **Python:** `.tool-versions` pins no Python, so `python3` fails in this directory where asdf provides it. The baseline run used `/usr/bin/python3`.

## Comments

- Criteria ticked after the fact, against commit `8dbfffe`. The `AGENTS.md` lines were rewritten later, in `5ef9492`.
