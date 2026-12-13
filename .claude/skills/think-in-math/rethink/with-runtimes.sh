#!/bin/sh

runtime_command=node
script_dir=$(CDPATH='' cd -P "$(dirname "$0")" && pwd) || exit 0
hook_dir=$(CDPATH='' cd -P "$(dirname "$1")" && pwd) || exit 0
hook_script="$hook_dir/$(basename "$1")"
capsule=$(dirname "$script_dir")

cd "$capsule" || exit 0

asdf_is_present() {
  command -v asdf >/dev/null 2>&1
}

path_of_ready_runtime() {
  if asdf_is_present; then
    asdf which "$runtime_command" </dev/null 2>/dev/null
  elif "$runtime_command" --version >/dev/null 2>&1; then
    command -v "$runtime_command"
  fi
}

runtime_path=$(path_of_ready_runtime)

if [ -z "$runtime_path" ]; then
  cat >/dev/null
  exit 0
fi

exec "$runtime_path" "$hook_script"
