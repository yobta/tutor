"""Record the first message of a case and the answer to it as the case's `history.jsonl`.

Run in the root of the repository: uv run --no-project evals/record.py <case>

The first message is in the case's `request.md`. The answer comes from a real run of the
plugin in the case's project, and whatever could identify a person or a machine is removed.
"""

import getpass
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

REPOSITORY = Path(__file__).resolve().parent.parent
MODEL = "claude-opus-5-5"

# As deep as `evals/cases/<case>`, so the relative paths of a case stay valid.
EVAL_DIR = "evals/recording"

ENTRY_FIELDS = (
    "type", "uuid", "parentUuid", "isSidechain", "isMeta", "message", "sourceToolUseID",
    "sourceToolAssistantUUID", "timestamp", "cwd", "sessionId", "version", "gitBranch", "userType",
)
MESSAGE_FIELDS = ("id", "type", "role", "model", "content", "stop_reason", "stop_sequence")

# The made-up authors of the commits in a run: of `project.sh` and of `claude plugin eval`.
MADE_UP_ADDRESSES = ("eval@example.com", "eval@example.invalid")

PERSONAL = {
    "home directory": r"/(?:Users|home)/(?!cwd\b)[\w.-]+",
    "user name in a path": rf"/{re.escape(getpass.getuser())}/",
    "email address": r"[\w.+-]+@[\w-]+\.[A-Za-z]{2,}",
    "account, request or key": r"\b(?:org|req|user|acct)_[A-Za-z0-9]{8,}|sk-ant-",
}


def run_first_message(case: Path) -> Path:
    """Run the case with its first message as the prompt and return the kept directory."""
    copy = REPOSITORY / EVAL_DIR / case.name
    shutil.rmtree(copy, ignore_errors=True)
    (copy / "graders").mkdir(parents=True)
    shutil.copy(case / "scaffold.sh", copy)
    settings = (case / "prompt.md").read_text().split("\n---\n", 1)[0]
    (copy / "prompt.md").write_text(f"{settings}\n---\n\n{(case / 'request.md').read_text()}")
    (copy / "case.yaml").write_text(
        f'schema_version: "1.1"\nname: {case.name}\ncontext:\n  scaffold_script: scaffold.sh\n'
    )
    (copy / "graders/skill-started.md").write_text(
        "---\ntype: tool_used\ntool: Skill\ninput_match: 'setup-tutor-yobta'\n---\n"
    )
    try:
        run = subprocess.run(
            ["claude", "plugin", "eval", ".", "--eval-dir", EVAL_DIR, "--case", case.name,
             "--model", MODEL, "--runs", "1", "--ablation", "none", "--scaffold",
             "--no-publish", "--output-dir", f"evals/results/recording-{case.name}",
             "--keep-temp", "--allow-tools", "Write", "Edit"],
            cwd=REPOSITORY, capture_output=True, text=True, stdin=subprocess.DEVNULL,
        )
    finally:
        shutil.rmtree(copy)
    kept = re.search(r"kept temp: (\S+)", run.stdout + run.stderr)
    if run.returncode or not kept:
        sys.exit(f"The run failed, nothing recorded:\n{run.stdout}{run.stderr}")
    return Path(kept.group(1))


def clean(kept: Path) -> str:
    """Return the messages of the kept session without anything else that it stores."""
    kept.chmod(0o700)
    (session,) = kept.glob("config/projects/*/*.jsonl")
    lines, replaced_by = [], {}
    for entry in map(json.loads, session.read_text().splitlines()):
        if "uuid" not in entry:
            continue
        parent = replaced_by.get(entry["parentUuid"], entry["parentUuid"])
        message = entry.get("message", {"content": []})
        if isinstance(message["content"], list):
            message["content"] = [b for b in message["content"] if b["type"] != "thinking"]
            if any(b.get("name") in ("Write", "Edit") for b in message["content"]):
                sys.exit("The run wrote a file before the operator agreed, nothing recorded.")
        if not message["content"]:
            replaced_by[entry["uuid"]] = parent
            continue
        entry["parentUuid"] = parent
        entry["message"] = {k: message[k] for k in MESSAGE_FIELDS if k in message}
        lines.append(json.dumps({k: entry[k] for k in ENTRY_FIELDS if k in entry}, ensure_ascii=False))
    text = "\n".join(lines) + "\n"
    text = text.replace(str(REPOSITORY), "/repository").replace(str(Path.home()), "/home-directory")
    for address in MADE_UP_ADDRESSES:
        text = text.replace(address, "made-up-address")
    return text.replace(str(kept), "/private/tmp/recorded")


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    case = REPOSITORY / "evals/cases" / sys.argv[1]
    kept = run_first_message(case)
    text = clean(kept)
    found = {f"{kind}: {m}" for kind, pattern in PERSONAL.items() for m in re.findall(pattern, text)}
    if found:
        sys.exit("\n".join(["Personal data left, nothing recorded:", *sorted(found)]))
    (case / "history.jsonl").write_text(text)
    print(f"Recorded {case / 'history.jsonl'}. The run is kept in {kept}.")


main()
