"""Supply project corrections as Claude Code context, without changing tool permissions."""
import errno
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import re
import sys

CONFIG = "yobta-tutor.toml"
SKILL = re.compile(r"[\w-][\w.-]*(?::[\w-][\w.-]*)?")


class Problem(Exception):
    """Something the operator can fix. Its text becomes the warning."""


class Unreadable(Problem):
    """One correction exists but cannot be used."""

    def __init__(self, file, reason):
        self.file = file
        self.reason = reason
        super().__init__(unreadable([self]))


def unreadable(failures):
    """Word one warning that names every failed correction."""
    noun = "correction" if len(failures) == 1 else "corrections"
    return f"{noun} could not be read: " + "; ".join(
        f"{failure.file} ({failure.reason})" for failure in failures)


def checkout(path):
    return next((p for p in (path, *path.parents) if (p / ".git").exists()), None)


def read_path(file):
    """Read a path that Git wrote. Like any path, it does not depend on the locale's text encoding."""
    return os.fsdecode(file.read_bytes()).strip()


def common_git_dir(root):
    marker = root / ".git"
    if marker.is_dir():
        return marker.resolve()
    line = read_path(marker)
    if not line.startswith("gitdir: "):
        return marker
    git_dir = root / line[len("gitdir: "):]
    common = git_dir / "commondir"
    return (git_dir / read_path(common)).resolve() if common.is_file() else git_dir.resolve()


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


def inside(root, target):
    """Whether a resolved path belongs to this checkout and to no repository nested in it."""
    if root not in (target, *target.parents) or checkout(target) != checkout(root):
        return False
    # A case-insensitive disk opens the same directory as .GIT.
    return ".git" not in (part.lower() for part in target.relative_to(root).parts)


def load_parser():
    """Load the bundled copy only: isolated mode hides it, and another version may be installed."""
    spec = importlib.util.spec_from_file_location(
        "tomli", Path(__file__).resolve().parent / "vendor/tomli/__init__.py")
    parser = importlib.util.module_from_spec(spec)
    sys.modules["tomli"] = parser
    spec.loader.exec_module(parser)
    return parser


def read_config(root):
    file = root / CONFIG
    if not os.path.lexists(file):
        raise Problem(f"config not found: {file}")
    parser = load_parser()
    try:
        target = file.resolve(strict=True)
        if inside(root, target) and target.is_file():
            with target.open("rb") as stream:
                return parser.load(stream)
    except (OSError, ValueError, RuntimeError):  # RuntimeError: a symlink loop or extreme nesting
        pass
    raise Problem(f"config could not be parsed: {file}")


def corrections_directory(root):
    """Return the configured directory as the operator wrote it."""
    relative = read_config(root).get("corrections")
    invalid = Problem(f"the `corrections` setting is invalid in {root / CONFIG}: expected the path "
                      "of a directory inside the project, relative to its root")
    if (not isinstance(relative, str) or not relative or "\0" in relative
            or Path(relative).is_absolute() or ".." in Path(relative).parts):
        raise invalid
    directory = root / relative
    try:
        target = directory.resolve()
        if not inside(root, target):
            raise invalid
        if target.is_dir():
            return directory
    except (OSError, RuntimeError):  # RuntimeError: a symlink loop
        pass
    raise Problem(f"corrections directory not found: {directory}")


def correction(root, directory, name):
    """Return the resolved file and its text, None without one, or raise Unreadable."""
    steps = (name + ".md").split(":")
    file = directory.joinpath(*steps)
    target = directory
    try:
        for step in steps:
            # Opening the path directly would accept another case on a case-insensitive disk.
            if not target.is_dir() or step not in os.listdir(target):
                return None
            target = (target / step).resolve(strict=True)
            if not inside(root, target):
                raise Unreadable(file, "it is outside the project")
        if not target.is_file():
            raise Unreadable(file, "it is not a file")
        if target.suffix != ".md":
            raise Unreadable(file, "it is not a .md file")
        text = target.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        raise Unreadable(file, "it is not UTF-8")
    except OSError as error:
        raise Unreadable(file, error.strerror)
    except RuntimeError:  # how Python before 3.13 reports a symlink loop
        raise Unreadable(file, os.strerror(errno.ELOOP))
    if not text.strip():
        raise Unreadable(file, "it is empty")
    return target, text


def session_file(root, session):
    data = os.environ.get("CLAUDE_PLUGIN_DATA")
    if not data:
        return None
    key = hashlib.sha256(os.fsencode(root) + b"\0" + session.encode()).hexdigest()
    return Path(data) / "sessions" / key


def remember(state, name):
    """Record a used skill for compaction. Return a warning if that is impossible."""
    if state is None:
        reason = "CLAUDE_PLUGIN_DATA is not set"
    else:
        try:
            state.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
            # One append per invocation so concurrent calls never replace each other's entries.
            with state.open("ab") as stream:
                stream.write((name + "\n").encode())
            return ""
        except OSError as error:
            reason = f"{state} ({error.strerror})"
    return ("the correction may not be restored after compaction: "
            "session record could not be written: " + reason)


def restore(root, state):
    """Return every correction that can still be read, and one warning that names the others."""
    if state is None or not state.is_file():
        return "", ""
    texts, failures = {}, []
    directory = corrections_directory(root)
    for name in dict.fromkeys(state.read_text(encoding="utf-8").splitlines()):
        try:
            entry = correction(root, directory, name)
        except Unreadable as failure:
            failures.append(failure)
            continue
        if entry:
            path, text = entry
            texts[path] = text
    return "\n\n".join(texts.values()), unreadable(failures) if failures else ""


def required(fields, key):
    value = fields[key]
    if not isinstance(value, str) or not value:
        raise ValueError("Expected text in " + key)
    return value


def context(event):
    """Return the corrections for this event and a warning. Either can be empty."""
    kind = required(event, "hook_event_name")
    if kind == "UserPromptExpansion":
        name = required(event, "command_name")
    elif kind == "PreToolUse" and required(event, "tool_name") == "Skill":
        name = required(event["tool_input"], "skill")
    elif kind == "SessionStart" and required(event, "source") == "compact":
        name = None
    else:
        return "", ""
    root = project_root(required(event, "cwd"))
    if root is None:
        return "", ""
    state = session_file(root, required(event, "session_id"))
    if kind == "SessionStart":
        return restore(root, state)
    if not SKILL.fullmatch(name) or ".." in name:
        return "", ""
    entry = correction(root, corrections_directory(root), name)
    if not entry:
        return "", ""
    return entry[1], remember(state, name)


def main():
    """Any other error ends the run. The launcher turns that into a warning, so the skill is never blocked."""
    event = json.load(sys.stdin.buffer)  # UTF-8, whatever the locale
    try:
        text, warning = context(event)
    except Problem as problem:
        text, warning = "", str(problem)
    output = {}
    if text:
        output["hookSpecificOutput"] = {
            "hookEventName": event["hook_event_name"], "additionalContext": text}
    if warning:
        line = "".join(char if char.isprintable() else "?" for char in warning)
        output["systemMessage"] = "yobta-tutor: " + line
    if output:
        print(json.dumps(output))


if __name__ == "__main__":
    if sys.version_info < (3, 9):
        sys.exit("Python 3.9 or newer is required")
    main()
