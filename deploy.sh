#!/usr/bin/env bash
set -e
unzip -o nova-platform-v4-fullstack.zip
rm -f nova-platform-v4-fullstack.zip
npm install
npm run build
git add -A
git commit -m "feat: launch NOVA v4 full-stack portal"
git push

