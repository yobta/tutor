"""Supply project contracts as Claude Code context, without changing tool permissions."""
import hashlib
import json
import os
from pathlib import Path
import re
import sys
import tempfile


def checkout(path):
    return next((p for p in (path, *path.parents) if (p / ".git").exists()), None)


def common_git_dir(root):
    marker = root / ".git"
    if marker.is_dir():
        return marker.resolve()
    line = marker.read_text().strip()
    if not line.startswith("gitdir: "):
        return marker
    git_dir = root / line[len("gitdir: "):]
    common = git_dir / "commondir"
    return (git_dir / common.read_text().strip()).resolve() if common.is_file() else git_dir.resolve()


def project_root(cwd):
    """Read from the active worktree, but never cross into an unrelated repository."""
    if not Path(cwd).is_absolute():
        raise ValueError("Expected an absolute directory path")
    here = Path(cwd).resolve(strict=True)
    start = Path(os.environ.get("CLAUDE_PROJECT_DIR") or cwd).resolve(strict=True)
    if not here.is_dir() or not start.is_dir():
        raise NotADirectoryError("Expected an absolute directory path")
    root, active = checkout(start), checkout(here)
    if root == active:
        if root:
            return root
        return start if start == here or start in here.parents else None
    if root and active and common_git_dir(root) == common_git_dir(active):
        return active
    return None


def binding_dir(data, root):
    # Linked worktrees share project conventions, but each reads its own files.
    project = common_git_dir(root) if (root / ".git").exists() else root
    return Path(data) / "bindings" / hashlib.sha256(os.fsencode(project)).hexdigest()


def binding_path(directory, name):
    if not isinstance(name, str) or not re.fullmatch(r"[\w-][\w.-]*(?::[\w-][\w.-]*)?", name) or ".." in name:
        raise ValueError("Expected a skill name or plugin:skill")
    return directory / (name + ".json")


def resolve_file(root, relative):
    if not isinstance(relative, str) or not relative:
        raise ValueError("Expected a project-relative path")
    path = Path(relative)
    if path.is_absolute() or ".." in path.parts:
        raise ValueError("The correction must stay in this project")
    target = (root / path).resolve(strict=True)
    if (root not in target.parents or ".git" in target.relative_to(root).parts
            or checkout(target.parent) != checkout(root) or not target.is_file()
            or target.suffix.lower() not in {".md", ".markdown"}):
        raise ValueError("Expected a Markdown file in this project")
    return target


def configure(data, project, action, *args):
    root = project_root(project)
    if not data or not root:
        raise ValueError("Missing plugin data or project root")
    directory = binding_dir(data, root)
    if action == "list" and not args:
        paths = {p.stem: json.loads(p.read_text(encoding="utf-8"))
                 for p in directory.glob("*.json")}
        print(json.dumps({"root": str(root), "files": paths}, ensure_ascii=False))
        return
    if action != "bind" or len(args) != 2:
        raise ValueError("Expected list or bind SKILL RELATIVE_PATH")
    name, relative = args
    dest = binding_path(directory, name)
    target = resolve_file(root, relative)
    if not target.read_text(encoding="utf-8").strip():
        raise ValueError("Empty correction")
    content = json.dumps(relative, ensure_ascii=False)
    if not dest.exists() or dest.read_text(encoding="utf-8") != content:
        directory.mkdir(mode=0o700, parents=True, exist_ok=True)
        with tempfile.NamedTemporaryFile(dir=directory, mode="w", encoding="utf-8",
                                         delete=False) as out:
            out.write(content)
        os.replace(out.name, dest)
    print(json.dumps({name: relative}, ensure_ascii=False))


def contract(root, name):
    data = os.environ.get("CLAUDE_PLUGIN_DATA")
    if not data:
        return None
    try:
        binding = binding_path(binding_dir(data, root), name)
        relative = json.loads(binding.read_text(encoding="utf-8"))
        target = resolve_file(root, relative)
        return target, target.read_text(encoding="utf-8")
    except (OSError, ValueError, RuntimeError):
        return None


def session_file(root, session):
    data = os.environ.get("CLAUDE_PLUGIN_DATA")
    if not data:
        return None
    key = hashlib.sha256(os.fsencode(root) + b"\0" + session.encode()).hexdigest()
    return Path(data) / "sessions" / key


def restore(root, state):
    if state is None or not state.is_file():
        return ""
    texts = {}
    for name in dict.fromkeys(state.read_text(encoding="utf-8").splitlines()):
        entry = contract(root, name)
        if entry:
            path, text = entry
            texts[path] = text
    return "\n\n".join(texts.values())


def required(fields, key):
    value = fields[key]
    if not isinstance(value, str) or not value:
        raise ValueError("Expected text in " + key)
    return value


def context(event):
    kind = required(event, "hook_event_name")
    if kind == "UserPromptExpansion":
        name = required(event, "command_name")
    elif kind == "PreToolUse" and required(event, "tool_name") == "Skill":
        name = required(event["tool_input"], "skill")
    elif kind == "SessionStart" and required(event, "source") == "compact":
        name = None
    else:
        return ""
    root = project_root(required(event, "cwd"))
    if root is None:
        return ""
    state = session_file(root, required(event, "session_id"))
    if kind == "SessionStart":
        return restore(root, state)
    entry = contract(root, name)
    if not entry:
        return ""
    if state is not None:
        try:
            state.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
            # One append per invocation so concurrent calls never replace each other's entries.
            with state.open("ab") as stream:
                stream.write((name + "\n").encode())
        except OSError:
            pass
    return entry[1]


def main():
    """Any error ends the run. The launcher turns that into a warning, so the skill is never blocked."""
    event = json.load(sys.stdin)
    text = context(event)
    if text:
        print(json.dumps({"hookSpecificOutput": {
            "hookEventName": event["hook_event_name"], "additionalContext": text
        }}))


if __name__ == "__main__":
    if sys.version_info < (3, 9):
        sys.exit("Python 3.9 or newer is required")
    if len(sys.argv) == 1:
        main()
    else:
        try:
            configure(*sys.argv[1:])
        except (OSError, ValueError, TypeError, RuntimeError) as error:
            sys.exit(str(error))
