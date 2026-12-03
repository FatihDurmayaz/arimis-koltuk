#!/bin/sh
# Build for GitHub Pages and push dist to the gh-pages branch.
set -e
OUT="$(mktemp -d)"
npx astro build --outDir "$OUT"
touch "$OUT/.nojekyll"
REMOTE="$(git remote get-url origin)"
cd "$OUT"
git init -q -b gh-pages
git add -A
git commit -qm "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
git push -f "$REMOTE" gh-pages
echo "deployed from $OUT"
