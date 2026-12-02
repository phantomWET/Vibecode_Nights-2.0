#!/usr/bin/env bash
# Pull latest changes and show the newest entries from every handoff file.
set -e
cd "$(git rev-parse --show-toplevel)"

git pull --rebase --autostash --quiet || {
  echo "!! pull failed (conflict?). Do not force anything. Tell your human."
  exit 1
}

echo "=== last commits ==="
git log --oneline -8

echo
echo "=== handoff (last 15 lines per role) ==="
for f in docs/handoff/*.md; do
  [ -f "$f" ] || continue
  echo "--- $f"
  tail -n 15 "$f"
done
