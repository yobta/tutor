# Update Log

## 2026-12-23
* **Update**: Regenerated the concepts on the [setup skill](setup/setup-skill.md) and the [checks](playbooks/run-checks.md), because setup now agrees on a change list, checks the delivery and asks about the commit, and evals continue recorded conversations.

## 2026-12-22
* **Update**: Regenerated the concepts on the [injection hook](runtime/injection-hook.md), the [project config](runtime/project-config.md), the [setup skill](setup/setup-skill.md), the [plugin package](packaging/tutor-plugin.md) and the [checks](playbooks/run-checks.md) for the key `lintWithMath`, the second public skill and its evals.

## 2026-12-14
* **Update**: Regenerated the concepts on the [injection hook](runtime/injection-hook.md), the [project config](runtime/project-config.md), the [session records](runtime/session-records.md) and the [checks](playbooks/run-checks.md), because the hook became a mod, the config moved to `.yobta/tutor.json` and evals replaced the Python tests.

## 2026-12-13
* **Deprecation**: Deprecated [skill bindings](runtime/skill-bindings.md), because the plugin no longer stores a mapping. The [project config](runtime/project-config.md) supersedes them.
* **Deprecation**: Moved the concept for the renamed setup skill from [its old place](setup/tutor-setup-skill.md) to [setup skill](setup/setup-skill.md).
* **Creation**: Created the Tutor bundle from the plugin source, its spec and the offline checks, covering [runtime](runtime/), [setup](setup/), [packaging](packaging/) and [playbooks](playbooks/).
