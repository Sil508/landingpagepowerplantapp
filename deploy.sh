#!/usr/bin/env bash
# Sync website/ to the GitHub Pages landing repo and push.
set -euo pipefail

SRC="$(cd "$(dirname "$0")" && pwd)"
DEST="${LANDING_REPO:-$HOME/landingpagepowerplantapp}"

if [[ ! -d "$DEST/.git" ]]; then
  echo "Landing repo not found at: $DEST"
  echo "Clone it once, then re-run this script:"
  echo "  git clone https://github.com/Sil508/landingpagepowerplantapp.git \"$DEST\""
  echo "Or set LANDING_REPO to your clone path."
  exit 1
fi

echo "Syncing $SRC → $DEST"

# Clear destination (keep .git only), then copy site files.
# Prefer rsync when available; otherwise use tar (no extra packages needed).
if command -v rsync >/dev/null 2>&1; then
  rsync -a --delete \
    --exclude '.git' \
    --exclude 'deploy.sh' \
    --exclude 'README.md' \
    "$SRC/" "$DEST/"
else
  find "$DEST" -mindepth 1 -maxdepth 1 ! -name '.git' -exec rm -rf {} +
  tar -C "$SRC" \
    --exclude='./.git' \
    --exclude='./deploy.sh' \
    --exclude='./README.md' \
    -cf - . | tar -C "$DEST" -xf -
fi

cd "$DEST"
git add -A

if git diff --cached --quiet; then
  echo "No new file changes to commit."
else
  git status
  git commit -m "Update landing page"
fi

# Push if we are ahead of origin (covers the case where commit succeeded but push failed earlier).
ahead="$(git rev-list --count '@{u}..HEAD' 2>/dev/null || true)"
if [[ -z "$ahead" ]]; then
  # No upstream configured — try push -u
  git push -u origin HEAD
elif [[ "$ahead" -gt 0 ]]; then
  echo "Local branch is ahead by $ahead commit(s). Pushing…"
  git push
else
  echo "Already up to date with GitHub."
fi

echo "Done."
