"""Offline package and hook checks. Requires Claude Code, Python 3.9+ and a POSIX shell."""
from concurrent.futures import ThreadPoolExecutor
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
PLUGIN = ROOT / "plugins/yobta-tutor"
SETUP = PLUGIN / "skills/setup-tutor-yobta"
TYPED = "UserPromptExpansion"
CALLED = "PreToolUse"
START = "SessionStart"


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


class Package(unittest.TestCase):
    def test_vendor_coverage(self):
        library = SETUP / "practices"
        paths = list(library.glob("*/*.md"))
        supplied = {str(p.relative_to(library)) for p in paths}
        wanted = {"mattpocock-skills/" + name + ".md" for name in
                  ("grilling", "wayfinder", "to-spec", "to-tickets", "implement",
                   "implement-spec", "code-review")}
        self.assertLessEqual(wanted | {"okf-skills/okf.md"}, supplied)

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

    def configure(self, *args, success=True):
        command = ["sh", self.plugin / "hooks/run.sh", self.env["CLAUDE_PLUGIN_DATA"],
                   str(self.project), *args]
        result = subprocess.run(command, cwd=self.project, env=self.env,
                                capture_output=True, text=True, timeout=10)
        if success:
            self.assertEqual(result.returncode, 0, result.stderr)
            return json.loads(result.stdout)
        self.assertNotEqual(result.returncode, 0)

    def put(self, name, text, root=None, relative=None):
        relative = relative or ("rules/" + name.replace(":", "-") + ".md")
        file = (root or self.project) / relative
        file.parent.mkdir(exist_ok=True, parents=True)
        file.write_text(text)
        if root is None:
            self.configure("bind", name, relative)
        return file

    def invoke(self, kind=TYPED, skill="one:test", raw=None, **overrides):
        event = dict(hook_event_name=kind, cwd=str(self.project), session_id="current")
        if kind == TYPED:
            event.update(command_name=skill)
        if kind == CALLED:
            event.update(tool_name="Skill", tool_input={"skill": skill})
        if kind == START:
            event.update(source="compact")
        event.update(overrides)
        command = self.hooks[kind][0]["hooks"][0]["command"]
        result = subprocess.run(["sh", "-c", command], cwd=self.project, env=self.env,
                                input=json.dumps(event) if raw is None else raw,
                                capture_output=True, text=True, timeout=10)
        self.assertEqual((result.returncode, result.stderr), (0, ""))
        if not result.stdout:
            return ""
        data = json.loads(result.stdout)
        self.assertEqual(set(data), {"hookSpecificOutput"})
        hook = data["hookSpecificOutput"]
        self.assertEqual(set(hook), {"hookEventName", "additionalContext"})
        self.assertEqual(hook["hookEventName"], kind)
        return hook["additionalContext"]

    def test_each_practice_works_as_the_only_file_in_a_client(self):
        for path in (SETUP / "practices").glob("*/*.md"):
            name = f"{path.parent.name}:{path.stem}"
            with self.subTest(skill=name):
                text = path.read_text()
                file = self.put(name, text)
                self.assertEqual(self.invoke(TYPED, name), text)
                self.assertEqual(self.invoke(CALLED, name), text)
                self.assertEqual(self.invoke(START), text)
                self.assertEqual([p for p in self.project.rglob("*") if p.is_file()], [file])
                file.unlink()

    def test_delivery_rereads_project_files(self):
        self.assertEqual(self.invoke(), "")
        self.assertEqual(list(self.project.iterdir()), [self.project / ".git"])
        file = self.put("one:test", "first")
        self.assertEqual(self.invoke(), "first")
        file.write_text("новый текст")
        self.assertEqual(self.invoke(CALLED), "новый текст")
        self.assertEqual(self.invoke(), "новый текст")
        file.write_text("after")
        self.assertEqual(self.invoke(START), "after")
        file.unlink()
        self.assertEqual(self.invoke(START), "")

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

    def test_bad_events_and_unrelated_tools(self):
        self.put("one:test", "rules")
        self.assertEqual(self.hooks[CALLED][0]["matcher"], "Skill")
        self.assertEqual(self.hooks[START][0]["matcher"], "compact")
        self.assertEqual(self.invoke(CALLED, tool_name="Bash"), "")
        for raw in ["not json", "{}", "null", "[]"]:
            self.assertEqual(self.invoke(raw=raw), "")
        for name in [None, "../test", "..:test", "one:test:other", "/one:test", "one:../test"]:
            self.assertEqual(self.invoke(skill=name), "")

    def test_setup_can_choose_and_revise_each_location(self):
        self.assertEqual(self.configure("list")["files"], {})
        existing = "team notes/проверка.markdown"
        self.put("one:test", "from existing folder", root=self.project, relative=existing)
        self.assertEqual(self.invoke(), "")
        self.configure("bind", "one:test", existing)
        self.put("two:test", "flat", relative="review.md")
        self.put("test", "local", relative=".project/preferences.md")
        self.assertEqual(self.invoke(), "from existing folder")
        self.assertEqual(self.invoke(skill="two:test"), "flat")
        self.assertEqual(self.invoke(skill="test"), "local")
        self.put("one:test", "updated", relative="elsewhere/a.md")
        files = self.configure("list")["files"]
        self.assertEqual(files, {"one:test": "elsewhere/a.md", "two:test": "review.md",
                                 "test": ".project/preferences.md"})
        self.assertEqual(self.invoke(START), "updated\n\nflat\n\nlocal")

    def test_unrelated_projects_do_not_share_bindings(self):
        self.put("one:test", "client")
        self.assertEqual(self.invoke(), "client")
        self.project = self.tmp / "second"
        self.project.mkdir()
        self.env["CLAUDE_PROJECT_DIR"] = str(self.project)
        self.put("one:test", "same filename", root=self.project)
        self.assertEqual(self.configure("list")["files"], {})
        self.assertEqual(self.invoke(), "")
        self.assertEqual(self.invoke(START), "")
        self.put("one:test", "second project", relative="custom file.md")
        self.assertEqual(self.invoke(), "second project")

    def test_aliases_stay_within_the_project(self):
        file = self.put("one:test", "real")
        file.with_name("also.md").symlink_to(file.name)
        alias = file.with_name("also.md")
        self.configure("bind", "one:also", str(alias.relative_to(self.project)))
        secret = self.tmp / "outside.md"
        secret.write_text("unrelated")
        outside = file.with_name("outside.md")
        outside.symlink_to(secret)
        for bad in (str(secret), "../outside.md", str(outside.relative_to(self.project))):
            self.configure("bind", "one:outside", bad, success=False)
        self.assertEqual(self.invoke(), "real")
        self.assertEqual(self.invoke(skill="one:also"), "real")
        self.assertEqual(self.invoke(skill="one:outside"), "")
        self.assertEqual(self.invoke(START), "real")
        alias.unlink()
        alias.symlink_to(secret)
        self.assertEqual(self.invoke(skill="one:also"), "")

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
        self.assertEqual(self.invoke(START, cwd=str(tree)), "")
        self.assertEqual(self.invoke(cwd=str(tree)), "worktree")
        self.assertEqual(self.invoke(START), "client")

    def test_plain_directory_and_unavailable_state(self):
        (self.project / ".git").rmdir()
        self.put("one:test", "client")
        (Path(self.env["CLAUDE_PLUGIN_DATA"]) / "sessions").touch()
        self.assertEqual(self.invoke(), "client")
        self.assertEqual(self.invoke(START), "")


if __name__ == "__main__":
    unittest.main(verbosity=2)
