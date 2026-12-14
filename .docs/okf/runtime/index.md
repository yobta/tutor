# Runtime

* [Injection hook](injection-hook.md) - The mod that hands a project's correction to Claude Code when the matching skill is used, what it guarantees, and which warnings it shows.
* [Project config](project-config.md) - The file .yobta/tutor.json, how the hook finds it anywhere in a project, its one setting, and the rule that leads from a skill's name to its correction.
* [Session records](session-records.md) - The list of skills that each session keeps, how the hook uses it to send corrections again after compaction, and what does not come back.
* [Skill bindings](skill-bindings.md) - Deprecated. Former mapping from skill names to correction files; replaced by the project config.
