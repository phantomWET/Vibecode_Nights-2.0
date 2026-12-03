#!/usr/bin/env bash
# Install selected agent skills for Codex on the LEAD's machine. Read docs/SKILLS.md first.
# Skips anything already installed. Prints commit hashes so you can note exactly what you installed.
# Override the destination with SKILLS_DEST=/path if needed.
set -euo pipefail

DEST="${SKILLS_DEST:-${HOME}/.agents/skills}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$DEST"

install_dir() { # <source dir> <skill name>
  local src="$1" name="$2"
  if [ ! -d "$src" ]; then echo "!! missing in repo: $src (layout changed?)"; return 1; fi
  if [ -e "$DEST/$name" ]; then echo "skip $name (already installed)"; return 0; fi
  cp -r "$src" "$DEST/$name"
  rm -rf "$DEST/$name/.git"
  echo "installed $name"
}

echo "== anthropics/skills: frontend-design, theme-factory"
git clone --depth 1 --quiet https://github.com/anthropics/skills.git "$TMP/anthropic"
echo "commit: $(git -C "$TMP/anthropic" rev-parse HEAD)"
install_dir "$TMP/anthropic/skills/frontend-design" frontend-design
install_dir "$TMP/anthropic/skills/theme-factory" theme-factory

echo "== zarazhangrui/frontend-slides"
git clone --depth 1 --quiet https://github.com/zarazhangrui/frontend-slides.git "$TMP/slides"
echo "commit: $(git -C "$TMP/slides" rev-parse HEAD)"
install_dir "$TMP/slides" frontend-slides

echo "== coleam00/excalidraw-diagram-skill"
git clone --depth 1 --quiet https://github.com/coleam00/excalidraw-diagram-skill.git "$TMP/excali"
echo "commit: $(git -C "$TMP/excali" rev-parse HEAD)"
install_dir "$TMP/excali" excalidraw-diagram

cat <<EOF

Installed into: $DEST

Next (manual):
1. Impeccable (from the repo root): npx impeccable install   then restart Codex and run: \$impeccable init
   (see https://github.com/pbakaus/impeccable for details)
2. Diagrams renderer (needs uv: brew install uv):
   cd $DEST/excalidraw-diagram/references && uv sync && uv run playwright install chromium
3. READ each SKILL.md and scripts/ before first use. Restart Codex and run /skills to check they are listed.
EOF
