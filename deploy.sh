#!/usr/bin/env bash
set -e
rm -rf src/components/three
unzip -o nova-platform-v3-bento.zip
rm -f nova-platform-v3-bento.zip
npm install
npm run build
git add -A
git commit -m "feat: launch NOVA v3 airy bento UI"
git push
