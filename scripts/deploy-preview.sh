#!/usr/bin/env bash
# Build a static export for GitHub Pages and push it to the gh-pages branch.
# Preview URL: https://<owner>.github.io/<repo>/
set -euo pipefail

REPO_NAME="${REPO_NAME:-risikotek-frontend}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

rm -rf out
PAGES_BASE_PATH="/$REPO_NAME" npm run build
# Brand source files (PDF/AI/EPS) are not used by the site; keep them out of the preview.
rm -rf out/brand
touch out/.nojekyll

SRC_SHA="$(git rev-parse --short HEAD)"
TMP="$(mktemp -d)"
cp -R out/. "$TMP"
cd "$TMP"
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C "$ROOT" config user.name)" -c user.email="$(git -C "$ROOT" config user.email)" \
  commit -q -m "deploy: preview build of $SRC_SHA"
cd "$ROOT"
git fetch -q "$TMP" gh-pages
git push -f origin FETCH_HEAD:refs/heads/gh-pages
rm -rf "$TMP"
echo "Pushed preview build of $SRC_SHA to gh-pages."
