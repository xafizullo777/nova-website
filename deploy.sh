#!/bin/bash
set -e
unzip -o nova-platform-v8-visuals.zip
rm -f nova-platform-v8-visuals.zip
git add .
git commit -m "NOVA v8: yangi orqa fon rasmlari"
git push



