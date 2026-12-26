#!/usr/bin/env bash
# Keep switzerland-travel/ identical to the repo-root Next.js app.
# One Vercel project builds from /, the other still has Root Directory switzerland-travel.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/switzerland-travel"

mkdir -p "$DEST"

items=(
  .gitignore
  README.md
  app
  components
  lib
  next.config.mjs
  package.json
  package-lock.json
  postcss.config.mjs
  public
  scripts
  supabase
  tailwind.config.ts
  tsconfig.json
  vercel.json
)

for item in "${items[@]}"; do
  rm -rf "$DEST/$item"
  cp -a "$ROOT/$item" "$DEST/$item"
done

echo "Synced repo-root app files into switzerland-travel/"
