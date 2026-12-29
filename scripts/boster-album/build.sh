#!/usr/bin/env bash
set -euo pipefail
frontend="$(cd "${1:?Pass path to the goster frontend checkout}" && pwd)"
landing="$(cd "$(dirname "$0")/../.." && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
cp "$landing/scripts/boster-album/album.tsx" "$tmp/album.tsx"
ln -s "$frontend/src" "$tmp/src"
ln -s "$frontend/node_modules" "$tmp/node_modules"
cd "$tmp"
"$frontend/node_modules/.bin/esbuild" album.tsx --bundle --minify --jsx=automatic \
 --format=iife --target=es2020 --define:process.env.NODE_ENV='"production"' \
 --define:import.meta.env.BASE_URL='"/"' --loader:.png=file --loader:.webp=file \
 --asset-names='../assets/boster/[name]' '--external:/tamagoster/*' \
 '--external:/assets/*' '--external:/goster*' --outdir="$landing/boster"
