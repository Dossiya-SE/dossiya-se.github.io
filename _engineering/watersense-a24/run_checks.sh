#!/usr/bin/env bash
set -euo pipefail
root="$(git rev-parse --show-toplevel)"
here="$root/_engineering/watersense-a24"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
mkdir -p "$work/baseline/a20" "$work/release" "$here/results"
git -C "$root" cat-file blob 87f9e17025d7a98839241acc5e9577825170545f > "$work/baseline/index.html"
git -C "$root" cat-file blob e877a54d44599a016de76ed369728f4ded422dd3 > "$work/baseline/a20/index.html"
cp "$here"/{a24.css,a24.js,build.py,test_engine.cjs,regression.py} "$work/release/"
python "$work/release/build.py"
cmp "$work/release/index.html" "$root/watersense-regional/index.html"
node "$work/release/test_engine.cjs"
cp "$work/release/"{verification_engine.json,example_assessment.json} "$here/results/"
python "$work/release/regression.py"
cp "$work/release/"{verification.json,example_trace.json,a24-desktop.png,a24-mobile.png} "$here/results/"
