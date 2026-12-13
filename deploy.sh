#!/bin/bash
set -e
rm -f src/app/icon.svg
unzip -o nova-platform-v8.1-logo.zip
rm -f nova-platform-v8.1-logo.zip
git add .
git commit -m "NOVA v8.1: yangi sapfir-oltin logotip"
git push



