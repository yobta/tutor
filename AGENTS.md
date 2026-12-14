## Project Index

| Path                          | Description                 |
| ----------------------------- | --------------------------- |
| GLOSSARY.md                   | System language             |
| .docs/agents/issue-tracker.md | Issue tracking instructions |
| .docs/agents/triage-labels.md | Triage labels               |
| .docs/agents/branching-strategy.md | Branches, worktrees and merges |
| .docs/adr/                    | Design decisions            |
| .docs/agents/domain.md        | Domain overview             |
| .docs/okf/index.md            | Knowledge base              |

### Changes

- Before changing any file, read `.docs/agents/branching-strategy.md` and follow it.
- After changing a skill in `plugins/yobta-tutor/skills` or the hook, run only the checks that `evals/README.md` names for that change.
- Never use a global Python. Run a tool that needs Python with `uv run`, and never install packages with `pip`.

### Language

- LLM speaks to operator: ru
- LLM writes artifacts: en
