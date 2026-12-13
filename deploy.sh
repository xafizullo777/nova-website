#!/bin/bash
set -e
rm -f src/app/icon.svg
unzip -o nova-platform-v9.1-reglock.zip
rm -f nova-platform-v9.1-reglock.zip
git add .
git commit -m "NOVA v9.1: faqat ro'yxatdan o'tganlar uchun test qulfi"
git push




