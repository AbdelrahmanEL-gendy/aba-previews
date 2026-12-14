#!/usr/bin/env bash
# Build the ABA previews for demos.growna.ai and copy them into a growna-demos checkout.
# Usage: ./export-demos.sh <path-to-growna-demos-checkout>
# Pages land at /<slug>/; Next's files and the photos go under /aba-kit/ so they never
# collide with other demos at the root.
set -euo pipefail
DEST="${1:?path to growna-demos checkout}"
rm -rf out
# Git Bash on Windows would rewrite /aba-kit into a Windows path; keep it literal.
export MSYS2_ENV_CONV_EXCL=ASSET_PREFIX MSYS_NO_PATHCONV=1
ASSET_PREFIX=/aba-kit pnpm exec next build
rm -rf "$DEST/aba-kit"
mkdir -p "$DEST/aba-kit"
cp -r out/_next "$DEST/aba-kit/_next"
cp -r out/t "$DEST/aba-kit/t"
for slug in $(ls tenants | grep -v -e index.ts -e types.ts -e endings.ts -e styles.ts -e skins.ts -e v2.ts | sed 's/\.ts$//'); do
  rm -rf "$DEST/$slug"
  cp -r "out/$slug" "$DEST/$slug"
done
echo "Copied into $DEST: aba-kit/ and $(ls tenants | grep -v -e index.ts -e types.ts -e endings.ts -e styles.ts -e skins.ts -e v2.ts | sed 's/\.ts$//' | tr '\n' ' ')"
