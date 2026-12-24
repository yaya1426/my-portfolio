#!/usr/bin/env bash
# Links every agent's skills folder and instructions file to the single source of truth:
#   skills:       .cursor/skills  (edit skills only here)
#   instructions: AGENTS.md       (edit instructions only here)
# Safe to re-run. Pass --check to only verify the links.
set -euo pipefail

cd "$(dirname "$0")/.."

SOURCE_SKILLS=".cursor/skills"

# <link path>:<target, relative to the link's folder>
LINKS=(
  ".claude/skills:../.cursor/skills"   # Claude Code
  ".agents/skills:../.cursor/skills"   # Codex, Gemini CLI
  ".agent/skills:../.cursor/skills"    # Antigravity
  "CLAUDE.md:AGENTS.md"                # Claude Code
  "GEMINI.md:AGENTS.md"                # Antigravity, Gemini CLI
)

check_only=false
[[ "${1:-}" == "--check" ]] && check_only=true

[[ -d "$SOURCE_SKILLS" ]] || { echo "missing $SOURCE_SKILLS" >&2; exit 1; }

status=0
for entry in "${LINKS[@]}"; do
  link="${entry%%:*}"
  target="${entry#*:}"

  if [[ -L "$link" && "$(readlink "$link")" == "$target" && -e "$link" ]]; then
    echo "ok      $link -> $target"
    continue
  fi

  if $check_only; then
    echo "broken  $link (expected -> $target)" >&2
    status=1
    continue
  fi

  if [[ -e "$link" && ! -L "$link" ]]; then
    echo "skip    $link exists and is not a symlink; move it into $SOURCE_SKILLS or AGENTS.md first" >&2
    status=1
    continue
  fi

  mkdir -p "$(dirname "$link")"
  ln -sfn "$target" "$link"
  echo "linked  $link -> $target"
done

exit $status
