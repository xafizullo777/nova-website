unzip -o nova-platform-v5-certificates.zip -d .
rm -f nova-platform-v5-certificates.zip
git add -A
git commit -m "feat: add NOVA v5 dual PDF certificate system"
git push origin main


