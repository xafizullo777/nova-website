#!/bin/bash
ZIP=$(ls -t nova-platform-*.zip | head -n 1)
echo "Yangilanmoqda: $ZIP"
unzip -o "$ZIP"
git add -A
git commit -m "update: $ZIP"
git push








