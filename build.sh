#!/usr/bin/env bash
# Baut aus dem Snapshot (*.html, media/, readable/) eine servierbare Seite in dist/.
# Die Original-Pfadstruktur /_next/static/... wird wiederhergestellt, damit die HTML-Seiten
# und die Turbopack-Chunks unveraendert funktionieren (die CSS laedt ihre Fonts ueber
# ../media/ relativ zu /_next/static/chunks/).
# Unterseiten landen als <route>/index.html, damit die Links /product, /careers usw.
# ohne .html-Endung aufloesen.
set -euo pipefail
cd "$(dirname "$0")"

rm -rf dist
mkdir -p dist/_next/static/chunks dist/_next/static/media

cp readable/* dist/_next/static/chunks/
cp media/*    dist/_next/static/media/

# Favicons liegen in media/, werden vom HTML aber an der Root angefordert.
for icon in favicon.ico icon.png apple-icon.png; do
  [ -f "media/$icon" ] && cp "media/$icon" "dist/$icon"
done

cp index.html dist/index.html
for f in *.html; do
  route="${f%.html}"
  [ "$route" = "index" ] && continue
  mkdir -p "dist/$route"
  cp "$f" "dist/$route/index.html"
done

echo "dist/ gebaut: $(find dist -type f | wc -l | tr -d ' ') Dateien, $(du -sh dist | cut -f1)"
echo "Routen: $(cd dist && ls -d */ | grep -v _next | tr -d / | tr '\n' ' ')"
