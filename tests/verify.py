"""Offline package and hook checks. Requires Claude Code, Python 3.9+ and a POSIX shell."""
from concurrent.futures import ThreadPoolExecutor
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
PLUGIN = ROOT / "plugins/yobta-tutor"
SETUP = PLUGIN / "skills/setup-tutor-yobta"
TYPED = "UserPromptExpansion"
CALLED = "PreToolUse"
START = "SessionStart"
FAILED = "yobta-tutor: the hook could not run, so no project corrections were applied."


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


class Package(unittest.TestCase):
    def test_vendor_coverage(self):
        library = SETUP / "practices"
        paths = list(library.glob("*/*.md"))
        supplied = {str(p.relative_to(library)) for p in paths}
        wanted = {"mattpocock-skills/" + name + ".md" for name in
                  ("grilling", "wayfinder", "to-spec", "to-tickets", "implement",
                   "implement-spec", "code-review", "domain-modeling")}
        self.assertLessEqual(wanted | {"okf-skills/okf.md"}, supplied)

    def test_practices_find_the_branching_strategy(self):
        line = ("- Find the project's branching strategy. "
                "If there is one, follow it throughout the work.")
        library = SETUP / "practices"
        for name in ("mattpocock-skills/wayfinder", "mattpocock-skills/to-spec",
                     "mattpocock-skills/to-tickets", "mattpocock-skills/implement",
                     "mattpocock-skills/implement-spec", "mattpocock-skills/code-review",
                     "mattpocock-skills/domain-modeling", "okf-skills/okf"):
            with self.subTest(practice=name):
                self.assertIn(line, (library / f"{name}.md").read_text().splitlines())
        grilling = (library / "mattpocock-skills/grilling.md").read_text()
        self.assertNotIn("branching strategy", grilling)

    def test_setup_links_both_branching_strategies(self):
        links = re.findall(r"\]\(([^)]+)\)", (SETUP / "SKILL.md").read_text())
        for name in ("strategies/local.md", "strategies/remote.md"):
            with self.subTest(strategy=name):
                self.assertTrue((SETUP / name).is_file())
                self.assertIn(name, links)

    def test_project_practices_are_self_contained(self):
        # The injected document travels alone. Even a link valid in the package is a defect.
        references = re.compile(
            r"\]\s*[\[(]|^\s*\[[^\]]+\]:|\[\[|(?:https?|file)://|<(?:a|img)\s|"
            r"(?:cases|practices)/|\.md#|\x24\{CLAUDE_(?:SKILL_DIR|PLUGIN_ROOT)\}",
            re.IGNORECASE | re.MULTILINE,
        )
        for path in (SETUP / "practices").glob("*/*.md"):
            with self.subTest(path=path):
                content = path.read_text()
                self.assertFalse(content.startswith("---"))
                self.assertNotRegex(content, references)

    def test_links_survive_install(self):
        for source in [*PLUGIN.rglob("*.md"), ROOT / ".docs/scratch/spec/tutor/spec.md"]:
            for link in re.findall(r"\]\(([^)]+)\)", source.read_text()):
                if link.startswith("https://"):
                    continue
                target, _, anchor = link.partition("#")
                file = (source.parent / target).resolve()
                self.assertTrue(file.is_file(), (source, link))
                if PLUGIN in source.parents:
                    self.assertIn(PLUGIN, file.parents, link)
                if anchor:
                    titles = re.findall(r"^#+ (.+)$", file.read_text(), re.M)
                    self.assertIn(anchor, [title.lower().replace(" ", "-") for title in titles])

    def test_validate_install_and_load_in_isolated_profile(self):
        cli = shutil.which("claude")
        self.assertIsNotNone(cli, "Install the Claude Code CLI to check the package")
        with tempfile.TemporaryDirectory(prefix="yobta-tutor-install-") as temp:
            env = dict(os.environ, HOME=temp, CLAUDE_CONFIG_DIR=str(Path(temp) / "profile"),
                       CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC="1", DISABLE_AUTOUPDATER="1")

            def plugin(*args):
                result = subprocess.run([cli, "plugin", *map(str, args)], cwd=temp, env=env,
                                        capture_output=True, text=True, timeout=30)
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                return result.stdout

            for location in (ROOT, PLUGIN):
                report = json.loads(plugin("validate", "--strict", "--json", location))
                self.assertTrue(report["success"])
            plugin("marketplace", "add", ROOT)
            plugin("install", "yobta-tutor@yobta-tutor", "--scope", "user")
            items = json.loads(plugin("list", "--json"))
            ours = [p for p in items if p["id"].endswith("@yobta-tutor")]
            self.assertEqual([p["id"] for p in ours], ["yobta-tutor@yobta-tutor"])
            installed = ours[0]
            self.assertTrue(installed["enabled"])
            manifest = read_json(PLUGIN / ".claude-plugin/plugin.json")
            self.assertEqual(installed["version"], manifest["version"])
            self.assertRegex(manifest["version"], r"^(0|[1-9]\d*)(\.(0|[1-9]\d*)){2}$")
            cache = Path(installed["installPath"])
            provides = json.loads(plugin("validate", "--strict", "--json", cache))["provides"]
            self.assertEqual(provides["skills"], ["yobta-tutor:setup-tutor-yobta"])
            self.assertCountEqual([h["event"] for h in provides["hooks"]],
                                  [TYPED, CALLED, START])
            self.assertIn("Permission is hereby granted",
                          (cache / "hooks/vendor/tomli/LICENSE").read_text())
            for entry in PLUGIN.rglob("*"):
                if entry.is_file():
                    self.assertEqual((cache / entry.relative_to(PLUGIN)).read_bytes(),
                                     entry.read_bytes(), entry)



class Hook(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory(prefix="yobta-tutor hook ")
        self.addCleanup(temp.cleanup)
        self.tmp = Path(temp.name).resolve()
        self.project = self.tmp / "client project"
        self.project.mkdir()
        (self.project / ".git").mkdir()
        self.plugin = self.tmp / "plugin copy"
        shutil.copytree(PLUGIN / "hooks", self.plugin / "hooks")
        self.env = dict(os.environ, CLAUDE_PLUGIN_ROOT=str(self.plugin),
                        CLAUDE_PROJECT_DIR=str(self.project), CLAUDE_PLUGIN_DATA=str(self.tmp / "data"))
        self.hooks = read_json(self.plugin / "hooks/hooks.json")["hooks"]

    def config(self, text='corrections = "rules"', root=None):
        file = (root or self.project) / "yobta-tutor.toml"
        file.write_text(text)
        return file

    def put(self, name, text, root=None):
        """Write a correction where the hook looks for it, in a project configured to use `rules`."""
        root = root or self.project
        file = root / "rules" / (name.replace(":", "/") + ".md")
        file.parent.mkdir(exist_ok=True, parents=True)
        file.write_text(text)
        self.config(root=root)
        return file

    def files(self):
        """Everything the hook can reach except plugin data, which is its only place to write."""
        data = Path(self.env.get("CLAUDE_PLUGIN_DATA", self.tmp / "data"))
        states = {p: p.lstat() for p in self.tmp.rglob("*") if p != data and data not in p.parents}
        return {p: (s.st_mode, s.st_ino, s.st_size, s.st_mtime_ns) for p, s in states.items()}

    def respond(self, kind=TYPED, skill="one:test", raw=None, **overrides):
        """Run the registered command, check that it is harmless, return (correction, warning)."""
        event = dict(hook_event_name=kind, cwd=str(self.project), session_id="current")
        if kind == TYPED:
            event.update(command_name=skill)
        if kind == CALLED:
            event.update(tool_name="Skill", tool_input={"skill": skill})
        if kind == START:
            event.update(source="compact")
        event.update(overrides)
        command = self.hooks[kind][0]["hooks"][0]["command"]
        before = self.files()
        result = subprocess.run(["/bin/sh", "-c", command], cwd=self.project, env=self.env,
                                input=json.dumps(event, ensure_ascii=False) if raw is None else raw,
                                capture_output=True, encoding="utf-8", timeout=10)
        self.assertEqual((result.returncode, result.stderr), (0, ""))
        self.assertEqual(self.files(), before)
        if not result.stdout:
            return "", ""
        data = json.loads(result.stdout)
        # Anything else at the top level could block, stop or decide a permission.
        self.assertLessEqual(set(data), {"systemMessage", "hookSpecificOutput"})
        self.assertTrue(data)
        warning = data.get("systemMessage", "")
        if "systemMessage" in data:
            self.assertRegex(warning, r"\Ayobta-tutor: [^\r\n]+\Z")
        if "hookSpecificOutput" not in data:
            return "", warning
        hook = data["hookSpecificOutput"]
        self.assertEqual(set(hook), {"hookEventName", "additionalContext"})
        self.assertEqual(hook["hookEventName"], kind)
        self.assertTrue(hook["additionalContext"])
        return hook["additionalContext"], warning

    def invoke(self, *args, **kwargs):
        correction, warning = self.respond(*args, **kwargs)
        self.assertEqual(warning, "")
        return correction

    def fails_harmlessly(self):
        """On every event the hook delivers nothing and gives the generic warning."""
        for kind in self.hooks:
            with self.subTest(kind=kind):
                self.assertEqual(self.respond(kind), ("", FAILED))

    def test_missing_hook_script_only_warns(self):
        self.put("one:test", "rules")
        (self.plugin / "hooks/inject.py").unlink()
        self.fails_harmlessly()

    def without_system_python(self, python=None):
        """Leave the launcher only `sh` and, if given, a Python altered by one statement."""
        launcher = self.plugin / "hooks/run.sh"
        text = launcher.read_text()
        self.assertIn("/usr/bin/python3", text)
        launcher.write_text(text.replace("/usr/bin/python3", "/nonexistent/python3"))
        commands = self.tmp / "bin"
        commands.mkdir()
        (commands / "sh").symlink_to("/bin/sh")
        if python:
            (commands / "python3").write_text(f"""#!/bin/sh
exec '{sys.executable}' -I -c 'import runpy, sys
flags = [arg for arg in sys.argv[1:] if arg.startswith("-")]
{python}
sys.argv = sys.argv[1 + len(flags):]
runpy.run_path(sys.argv[0], run_name="__main__")' "$@"
""")
            (commands / "python3").chmod(0o755)
        self.env["PATH"] = str(commands)

    def test_crashed_hook_script_only_warns(self):
        partial = 'import os, sys\nsys.stdout.write(\'{"hookSpecificOutput":\')\nsys.stdout.flush()\n'
        for crash in ("raise SystemError", "sys.exit(2)", "os.kill(os.getpid(), 9)", "syntax error"):
            (self.plugin / "hooks/inject.py").write_text(partial + crash)
            with self.subTest(crash=crash):
                self.fails_harmlessly()

    def test_absent_python_only_warns(self):
        self.put("one:test", "rules")
        self.without_system_python()
        self.fails_harmlessly()

    def test_old_python_only_warns(self):
        self.put("one:test", "rules")
        self.without_system_python('sys.version_info = (3, 8, 18, "final", 0)')
        self.fails_harmlessly()

    def test_missing_launcher_is_silent(self):
        self.put("one:test", "rules")
        (self.plugin / "hooks/run.sh").unlink()
        for kind in self.hooks:
            with self.subTest(kind=kind):
                self.assertEqual(self.respond(kind), ("", ""))

    def test_plugin_inside_the_project_leaves_no_bytecode(self):
        inside = self.project / "vendor/plugin"
        # Python normally writes bytecode, but the one that ships with macOS does not.
        self.without_system_python('sys.dont_write_bytecode = "-B" in flags')
        shutil.copytree(self.plugin, inside)
        self.env["CLAUDE_PLUGIN_ROOT"] = str(inside)
        self.put("one:test", "rules")
        self.assertEqual(self.invoke(), "rules")

    def test_project_modules_never_run(self):
        self.put("one:test", "rules")
        trace = self.tmp / "trace"
        (self.project / "json.py").write_text(f"open({str(trace)!r}, 'w').close()")
        self.env["PYTHONPATH"] = str(self.project)
        for kind in self.hooks:
            with self.subTest(kind=kind):
                self.assertEqual(self.invoke(kind), "rules")
                self.assertFalse(trace.exists())

    def test_registered_timeout(self):
        self.assertCountEqual(self.hooks, [TYPED, CALLED, START])
        for kind, groups in self.hooks.items():
            self.assertEqual([hook["timeout"] for group in groups for hook in group["hooks"]], [5], kind)

    def test_each_practice_works_as_the_only_file_in_a_client(self):
        for path in (SETUP / "practices").glob("*/*.md"):
            name = f"{path.parent.name}:{path.stem}"
            with self.subTest(skill=name):
                text = path.read_text()
                file = self.put(name, text)
                self.assertEqual(self.invoke(TYPED, name), text)
                self.assertEqual(self.invoke(CALLED, name), text)
                self.assertEqual(self.invoke(START), text)
                self.assertCountEqual([p for p in self.project.rglob("*") if p.is_file()],
                                      [file, self.project / "yobta-tutor.toml"])
                file.unlink()

    def test_delivery_rereads_project_files(self):
        file = self.put("one:test", "first")
        self.assertEqual(self.invoke(), "first")
        file.write_text("новый текст")
        self.assertEqual(self.invoke(CALLED), "новый текст")
        self.assertEqual(self.invoke(), "новый текст")
        file.write_text("after")
        self.assertEqual(self.invoke(START), "after")
        other = self.project / "team notes/one/test.md"
        other.parent.mkdir(parents=True)
        other.write_text("moved")
        self.config('corrections = "team notes"')
        for kind in self.hooks:
            self.assertEqual(self.invoke(kind), "moved")
        other.unlink()
        for kind in self.hooks:
            self.assertEqual(self.invoke(kind), "")

    def test_namespace_and_parallel_restore(self):
        names = ["one:test", "two:test", "test", "mattpocock-skills:to-spec",
                 "mattpocock-skills:implement-spec", "okf-skills:okf"]
        for name in names:
            self.put(name, name)
        with ThreadPoolExecutor(max_workers=len(names)) as pool:
            self.assertEqual(list(pool.map(lambda n: self.invoke(CALLED, n), names)), names)
        self.assertCountEqual(self.invoke(START).split("\n\n"), names)
        self.assertEqual(self.invoke(START, session_id="other"), "")
        self.assertEqual(self.invoke(START, source="startup"), "")

    def test_malformed_events_only_warn(self):
        self.put("one:test", "rules")
        self.assertEqual(self.invoke(), "rules")
        for raw in ["", "not json", '{"hook_event_name":', "{}", "null", "[]", "[" * 100000]:
            with self.subTest(raw=raw[:20]):
                self.assertEqual(self.respond(raw=raw), ("", FAILED))
        for kind, broken in [
            (TYPED, {"hook_event_name": None}),
            (TYPED, {"command_name": None}),
            (TYPED, {"command_name": ""}),
            (CALLED, {"tool_name": None}),
            (CALLED, {"tool_input": None}),
            (CALLED, {"tool_input": {}}),
            (CALLED, {"tool_input": {"skill": ["one:test"]}}),
            (START, {"source": None}),
            *((kind, broken) for kind in self.hooks for broken in (
                {"cwd": None}, {"cwd": "relative"}, {"cwd": str(self.tmp / "missing")},
                {"session_id": None}, {"session_id": ""})),
        ]:
            with self.subTest(kind=kind, broken=broken):
                self.assertEqual(self.respond(kind, **broken), ("", FAILED))

    def test_event_is_utf8_in_any_locale(self):
        self.put("one:test", "правила")
        for locale in ("en_US.UTF-8", "en_US.US-ASCII", "ru_RU.CP1251", "C"):
            with self.subTest(locale=locale):
                self.env["LC_ALL"] = locale
                self.assertEqual(self.invoke(command_args="Исправь"), "правила")

    def test_worktree_paths_are_read_in_any_locale(self):
        main = self.project.rename(self.tmp / "проект")
        self.env["CLAUDE_PROJECT_DIR"] = str(main)
        self.project = self.tmp / "ветка"
        self.put("one:test", "worktree")
        metadata = main / ".git/worktrees/linked"
        metadata.mkdir(parents=True)
        (self.project / ".git").write_text(f"gitdir: {metadata}\n", encoding="utf-8")
        for common in ("../..", str(main / ".git")):
            (metadata / "commondir").write_text(common + "\n", encoding="utf-8")
            for locale in ("en_US.UTF-8", "en_US.US-ASCII", "ru_RU.CP1251", "C"):
                with self.subTest(common=common, locale=locale):
                    self.env["LC_ALL"] = locale
                    self.assertEqual(self.invoke(), "worktree")

    def test_unexpected_error_only_warns(self):
        self.put("one:test", "rules")
        self.assertEqual(self.invoke(), "rules")
        for record in (Path(self.env["CLAUDE_PLUGIN_DATA"]) / "sessions").iterdir():
            record.write_bytes(b"\xff")
        self.assertEqual(self.respond(START), ("", FAILED))

    def test_irrelevant_events_are_silent(self):
        self.put("one:test", "rules")
        self.assertEqual(self.invoke(START), "")
        self.assertEqual(self.invoke(), "rules")
        self.assertEqual(self.hooks[CALLED][0]["matcher"], "Skill")
        self.assertEqual(self.hooks[START][0]["matcher"], "compact")
        self.assertEqual(self.invoke(CALLED, tool_name="Bash", tool_input={"command": "ls"}), "")
        for source in ("startup", "resume", "clear"):
            self.assertEqual(self.invoke(START, source=source), "")
        self.assertEqual(self.invoke(START, session_id="other"), "")
        unrelated = self.tmp / "unrelated"
        (unrelated / ".git").mkdir(parents=True)
        for kind in self.hooks:
            self.assertEqual(self.invoke(kind, cwd=str(unrelated)), "")

    def test_file_follows_from_the_skill_name(self):
        self.config()
        for relative in ("okf-skills/okf.md", "okf.md", "okf-skills/other.markdown"):
            file = self.project / "rules" / relative
            file.parent.mkdir(exist_ok=True, parents=True)
            file.write_text("from " + relative)
        self.assertEqual(self.invoke(skill="okf-skills:okf"), "from okf-skills/okf.md")
        self.assertEqual(self.invoke(skill="okf"), "from okf.md")
        self.assertEqual(self.invoke(skill="okf-skills:other"), "")

    def warns(self, warning, skill="one:test", kinds=(TYPED, CALLED, START)):
        for kind in kinds:
            self.assertEqual(self.respond(kind, skill), ("", "yobta-tutor: " + warning), kind)

    def used(self):
        """A project whose correction was delivered once, so compaction has something to restore."""
        file = self.put("one:test", "rules")
        self.assertEqual(self.invoke(), "rules")
        return file

    def test_missing_config_warns(self):
        self.used()
        config = self.project / "yobta-tutor.toml"
        config.unlink()
        self.warns(f"config not found: {config}")
        subdir = self.project / "sub"
        subdir.mkdir()
        self.config(root=subdir)
        for kind in self.hooks:
            self.assertEqual(self.respond(kind, cwd=str(subdir)),
                             ("", f"yobta-tutor: config not found: {config}"))

    def test_broken_config_warns(self):
        self.used()
        outside = self.tmp / "outside.toml"
        outside.write_text('corrections = "rules"')
        config = self.project / "yobta-tutor.toml"
        broken = {
            "not TOML": lambda: config.write_text("corrections = rules\nsecret"),
            "not UTF-8": lambda: config.write_bytes(b'corrections = "\xff"'),
            "nested too deeply": lambda: config.write_text("a = " + "[" * 100000),
            "unreadable": lambda: (self.config(), config.chmod(0)),
            "directory": config.mkdir,
            "pipe": lambda: os.mkfifo(config),
            "link to nothing": lambda: config.symlink_to("missing.toml"),
            "link to itself": lambda: config.symlink_to(config.name),
            "link out of the project": lambda: config.symlink_to(outside),
        }
        for case, create in broken.items():
            with self.subTest(case=case):
                config.rmdir() if config.is_dir() else config.unlink()
                create()
                self.warns(f"config could not be parsed: {config}")

    def test_invalid_setting_warns(self):
        self.used()
        outside = self.tmp / "outside"
        (outside / "one").mkdir(parents=True)
        (outside / "one/test.md").write_text("unrelated")
        (self.project / "escape").symlink_to(outside)
        (self.project / "gone").symlink_to(self.tmp / "gone")
        (self.project / "metadata").symlink_to(".git")
        (self.project / ".git/one").mkdir()
        (self.project / ".git/one/test.md").write_text("metadata")
        nested = self.project / "nested"
        (nested / ".git").mkdir(parents=True)
        (nested / "rules").mkdir()
        for setting in ["", "other = 1", "Corrections = 'rules'", "[table]\ncorrections = 'rules'",
                        "corrections = 1", "corrections = ['rules']", "corrections = ''",
                        f"corrections = '{self.project}/rules'", "corrections = '/'",
                        f"corrections = '{outside}'", "corrections = '../outside'",
                        "corrections = '../missing'", "corrections = 'rules/../rules'",
                        "corrections = 'escape'",
                        "corrections = 'escape/one'", "corrections = 'gone'",
                        "corrections = '.git'", "corrections = '.GIT'", "corrections = 'metadata'",
                        "corrections = 'nested'", "corrections = 'nested/rules'",
                        'corrections = "rules\\u0000"']:
            with self.subTest(setting=setting):
                config = self.config(setting)
                self.warns(f"the `corrections` setting is invalid in {config}: expected the path "
                           "of a directory inside the project, relative to its root")

    def test_missing_directory_warns(self):
        self.used()
        (self.project / "file").write_text("text")
        (self.project / "loop").symlink_to("loop")
        for setting, shown in [("missing", "missing"), ("rules/missing", "rules/missing"),
                               ("file", "file"), ("file/rules", "file/rules"), ("loop", "loop"),
                               ("x" * 300, "x" * 300), ("два\\nслова\\u001b[31m", "два?слова?[31m")]:
            with self.subTest(setting=setting):
                self.config(f'corrections = "{setting}"')
                self.warns(f"corrections directory not found: {self.project}/{shown}")

    def test_config_accepts_other_settings_and_the_root(self):
        self.used()
        self.config('# ours\nfuture = 1\ncorrections = "./rules/"\n[later]\ncorrections = 2\n')
        self.assertEqual(self.invoke(), "rules")
        config = self.config('corrections = "."')
        (self.project / "one").mkdir()
        (self.project / "one/test.md").write_text("at the root")
        self.assertEqual(self.invoke(), "at the root")
        config.rename(self.project / "shared.toml")
        config.symlink_to("shared.toml")
        self.assertEqual(self.invoke(), "at the root")

    def test_unreadable_correction_warns(self):
        file = self.used()
        secret = self.tmp / "outside.md"
        secret.write_text("unrelated")
        nested = self.project / "nested/test.md"
        (nested.parent / ".git").mkdir(parents=True)
        nested.write_text("nested")
        (self.project / ".git/test.md").write_text("metadata")
        (self.project / "notes.txt").write_text("not Markdown")
        broken = {
            "empty": (lambda: file.write_text(""), "it is empty"),
            "blank": (lambda: file.write_text(" \n\t\n"), "it is empty"),
            "not UTF-8": (lambda: file.write_bytes(b"secret \xff"), "it is not UTF-8"),
            "unreadable": (lambda: (file.write_text("rules"), file.chmod(0)), "Permission denied"),
            "directory": (file.mkdir, "it is not a file"),
            "pipe": (lambda: os.mkfifo(file), "it is not a file"),
            "link to nothing": (lambda: file.symlink_to("missing.md"), "No such file or directory"),
            "link to itself": (lambda: file.symlink_to(file.name),
                               "Too many levels of symbolic links"),
            "link to another type": (lambda: file.symlink_to("../../notes.txt"), "it is not a .md file"),
            "link out of the project": (lambda: file.symlink_to(secret), "it is outside the project"),
            "link to a nested repository": (lambda: file.symlink_to(nested), "it is outside the project"),
            "link to Git metadata": (lambda: file.symlink_to("../../.git/test.md"),
                                     "it is outside the project"),
        }
        for case, (create, reason) in broken.items():
            with self.subTest(case=case):
                file.rmdir() if file.is_dir() else file.unlink()
                create()
                self.warns(f"correction could not be read: {file} ({reason})")

    def test_compaction_restores_what_it_can_and_names_the_rest(self):
        names = ("one:test", "two:test", "three", "four:test", "five")
        one, two, three, four, five = [self.put(name, name) for name in names]
        for name in names:
            self.assertEqual(self.invoke(CALLED, name), name)
        two.write_text("")
        self.assertEqual(self.respond(START), (
            "one:test\n\nthree\n\nfour:test\n\nfive",
            f"yobta-tutor: correction could not be read: {two} (it is empty)"))
        four.write_bytes(b"secret \xff")
        five.unlink()
        self.assertEqual(self.respond(START), (
            "one:test\n\nthree",
            f"yobta-tutor: corrections could not be read: {two} (it is empty); {four} (it is not UTF-8)"))
        one.unlink()
        three.unlink()
        self.assertEqual(self.respond(START), (
            "",
            f"yobta-tutor: corrections could not be read: {two} (it is empty); {four} (it is not UTF-8)"))
        two.unlink()
        four.unlink()
        self.assertEqual(self.invoke(START), "")

    def test_compaction_without_used_corrections_is_silent(self):
        self.put("one:test", "rules")
        self.assertEqual(self.invoke(skill="two:test"), "")
        self.assertEqual(self.invoke(START), "")
        config = self.project / "yobta-tutor.toml"
        for prepare in (lambda: config.write_text("broken"), config.unlink):
            prepare()
            self.assertEqual(self.invoke(START), "")

    def test_compaction_warns_once_about_the_config(self):
        for name in ("one:test", "two:test", "three"):
            self.put(name, name)
            self.assertEqual(self.invoke(skill=name), name)
        config = self.config("broken")
        self.warns(f"config could not be parsed: {config}", kinds=[START])
        config.unlink()
        self.warns(f"config not found: {config}", kinds=[START])

    def test_linked_namespace_cannot_leave_the_project(self):
        self.put("one:test", "rules")
        outside = self.tmp / "outside"
        outside.mkdir()
        (outside / "test.md").write_text("unrelated")
        (self.project / "rules/two").symlink_to(outside)
        self.warns(f"correction could not be read: {self.project}/rules/two/test.md "
                   "(it is outside the project)", skill="two:test", kinds=(TYPED, CALLED))

    def test_skill_without_a_correction_is_silent(self):
        self.put("one:test", "rules")
        (self.project / "rules/file").write_text("text")
        (self.project / "rules/one/more.MD").write_text("another extension")
        (self.project / "rules/UPPER").mkdir()
        (self.project / "rules/UPPER/test.md").write_text("another name")
        for kind in (TYPED, CALLED):
            # Only case differs in some names. The default macOS disk would open the file anyway.
            for name in ("test", "two:test", "one:tes", "one:test2", "one:Test", "One:test",
                         "upper:test", "one:more", "file:test", "x" * 300):
                with self.subTest(kind=kind, name=name):
                    self.assertEqual(self.invoke(kind, name), "")

    def test_other_name_forms_are_silent_even_without_a_config(self):
        self.put("one:test", "rules")
        for prepare in (lambda: None, (self.project / "yobta-tutor.toml").unlink):
            prepare()
            for kind in (TYPED, CALLED):
                for name in ("../test", "..:test", "one:test:other", "/one:test", "one:../test",
                             "apps/web:test", "rules/one:test", "one/test", "one:", ":test",
                             "one:te..st", "one:test\n", "one:te\0st", ".git:test"):
                    with self.subTest(kind=kind, name=name):
                        self.assertEqual(self.invoke(kind, name), "")

    def test_missing_parser_only_warns(self):
        self.used()
        parser = self.plugin / "hooks/vendor/tomli"
        for remove in ((parser / "_parser.py").unlink, lambda: shutil.rmtree(parser)):
            remove()
            self.fails_harmlessly()

    def test_copied_project_needs_no_setup(self):
        self.put("one:test", "client")
        self.assertEqual(self.invoke(), "client")
        copy = self.tmp / "elsewhere/copy"
        shutil.copytree(self.project, copy)
        self.env.update(CLAUDE_PROJECT_DIR=str(copy), CLAUDE_PLUGIN_DATA=str(self.tmp / "data 2"))
        self.project = copy
        self.assertEqual(self.invoke(START), "")
        for kind in self.hooks:
            self.assertEqual(self.invoke(kind), "client")

    def test_aliases_within_the_project(self):
        file = self.put("one:test", "real")
        file.with_name("also.md").symlink_to(file.name)
        (self.project / "rules/two").symlink_to("one")
        for skill in ("one:test", "one:also", "two:test"):
            self.assertEqual(self.invoke(skill=skill), "real")
        self.assertEqual(self.invoke(START), "real")
        (self.project / "linked").symlink_to("rules")
        self.config('corrections = "linked"')
        self.assertEqual(self.invoke(), "real")

    def test_project_and_worktree_boundaries(self):
        self.put("one:test", "client")
        subdir = self.project / "sub"
        subdir.mkdir()
        self.assertEqual(self.invoke(cwd=str(subdir)), "client")
        other = self.tmp / "client project-other"
        self.put("one:test", "other", other)
        (other / ".git").mkdir()
        self.assertEqual(self.invoke(cwd=str(other)), "")
        nested = self.project / "other"
        self.put("one:test", "nested", nested)
        (nested / ".git").mkdir()
        self.assertEqual(self.invoke(cwd=str(nested)), "")
        tree = self.tmp / "worktree"
        self.put("one:test", "worktree", tree)
        metadata = self.project / ".git/worktrees/linked"
        metadata.mkdir(parents=True)
        (metadata / "commondir").write_text("../..\n")
        (tree / ".git").write_text(f"gitdir: {metadata}\n")
        (tree / "rules").rename(tree / "branch rules")
        self.config('corrections = "branch rules"', root=tree)
        self.assertEqual(self.invoke(START, cwd=str(tree)), "")
        self.assertEqual(self.invoke(cwd=str(tree)), "worktree")
        self.assertEqual(self.invoke(START), "client")

    def test_plain_directory(self):
        (self.project / ".git").rmdir()
        self.put("one:test", "client")
        for kind in self.hooks:
            self.assertEqual(self.invoke(kind), "client")

    def test_unrelated_directory_without_git_is_silent(self):
        self.put("one:test", "client")
        unrelated = self.tmp / "unrelated"
        unrelated.mkdir()
        for prepare in (lambda: None, (self.project / ".git").rmdir):
            prepare()
            self.assertEqual(self.invoke(), "client")
            for kind in self.hooks:
                with self.subTest(kind=kind):
                    self.assertEqual(self.invoke(kind, cwd=str(unrelated)), "")

    def test_unwritable_session_record_still_delivers_and_warns(self):
        self.put("one:test", "client")
        sessions = Path(self.env["CLAUDE_PLUGIN_DATA"]) / "sessions"
        record = re.escape(str(sessions)) + r"/\w+"
        sessions.parent.mkdir()

        def delivers(reason):
            for kind in (TYPED, CALLED):
                correction, warning = self.respond(kind)
                self.assertEqual(correction, "client", kind)
                self.assertRegex(warning, r"\Ayobta-tutor: the correction may not be restored after "
                                 rf"compaction: session record could not be written: {reason}\Z")
            self.assertEqual(self.invoke(START), "")

        sessions.touch()
        delivers(rf"{record} \(File exists\)")
        sessions.unlink()
        sessions.mkdir(mode=0o500)
        delivers(rf"{record} \(Permission denied\)")
        del self.env["CLAUDE_PLUGIN_DATA"]
        delivers("CLAUDE_PLUGIN_DATA is not set")


if __name__ == "__main__":
    unittest.main(verbosity=2)
