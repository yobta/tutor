# 01: Rename the plugin and its setup skill

**What to build:** the maintainer installs `yobta-tutor@yobta-tutor` 0.0.2 and gets one skill, `/yobta-tutor:setup-tutor-yobta`. Every instruction they read uses those names. The hook and setup behave exactly as before.

**Serves:** story 29; "Names" and "Documents and version" in the [spec](../spec.md).

**Blocked by:** None (can start immediately)

**Status:** ready-for-human

**Interfaces:** plugin name, setup command, plugin version.

- The plugin's directory and the setup skill's directory take the new names. Move them with `git mv`.
- There is no alias for the old names and no `renames` entry in the marketplace manifest.
- Everything the plugin ships says `yobta-tutor`, prose included. Internal documents may keep "Tutor" as the name of the project.
- The Tutor spec gets the new names, paths and links. It also says that its version policy takes effect with the first public release, which is why 0.0.2 may follow 0.1.0.
- The local install of `tutor@yobta-tutor` reads this checkout directly, so moving the directory breaks it. Uninstall it before the move and install `yobta-tutor@yobta-tutor` after it. It is installed at local scope, not at project scope as the spec says.

**Limits:** descriptions of bindings and file locations stay until ticket 03. The knowledge base changes when the spec is closed. The repository and the marketplace keep their names, and the bundled practices keep their text.

- [x] Both manifests pass strict validation.
- [x] A clean install in an isolated profile exposes exactly one skill, `yobta-tutor:setup-tutor-yobta`, version 0.0.2, and three hook events.
- [x] A search for the old plugin and skill names (`tutor` as a plugin name, `tutor@yobta-tutor`, `tutor-setup`, `/tutor:`) finds nothing in shipped files, tests, manifests or the Tutor spec. Other specs, tickets and the knowledge base are excluded from the search.
- [x] The Tutor spec states when its version policy takes effect.
- [x] All offline checks pass under `/usr/bin/python3`, including the link check on the Tutor spec.
- [ ] In the maintainer's checkout, `claude plugin list` shows `yobta-tutor@yobta-tutor` enabled and no `tutor@yobta-tutor`.

## Comments

The last criterion is open. The installed plugin reads the main checkout, so the reinstall can only follow the merge to `main`. Uninstall `tutor@yobta-tutor` before that merge, then install `yobta-tutor@yobta-tutor` at local scope. After that, tick the criterion and set this ticket and the spec to `resolved`.
