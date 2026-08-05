#!/usr/bin/env python3
"""Rechnet die Bilder in public/media auf WebP um und zieht die Referenzen mit.

Die Bilder kommen unveraendert aus dem Original: Fotografien als PNG, eine
Datei mit 12,7 MB in 3840x5760 px, die per CSS auf Portraitgroesse skaliert
wird. /careers zieht dadurch 18 MB.

WebP statt JPEG, weil es Alpha kann: bei inner1 bis inner3 ist die
Transparenz tatsaechlich genutzt (Alpha-Minimum 0), sie liessen sich also
nicht nach JPEG ueberfuehren. Gemessen ist WebP ausserdem durchweg besser --
portrait-1 auf 1200 px ergibt 36 KB gegen 76 KB als JPEG.

Herunterskaliert wird nur, wo die Datei deutlich groesser ist als ihre
Darstellung. Die Werte in MAX_EDGE stammen aus den width-Attributen und
CSS-Klassen der gerenderten Seiten, nicht aus Schaetzung.

Dateinamen behalten ihren Hash und wechseln nur die Endung, die Referenzen
in snapshot/*.html sind daher eine simple Ersetzung. Danach:

    python3 tools/html2jsx.py

Aufruf:  python3 tools/optimize_images.py [--check]
"""
import glob
import io
import os
import re
import sys

from PIL import Image

MEDIA = 'public/media'
QUALITY = 80

# Laengste Kante nach dem Umrechnen. Ohne Eintrag bleibt die native Groesse --
# das Bild wird dann nur neu kodiert.
MAX_EDGE = {
    'portrait-': 1200,   # sieben der acht liegen bereits so vor
    'avatar-': 200,      # dargestellt 100x100, also doppelt fuer Retina
}

# Bleiben unangetastet: die Blur-Platzhalter des Karussells (96x54, werden
# ohnehin ersetzt) und das SVG.
SKIP = ('poster-ria', 'poster-sam', 'poster-shantam', '.svg')


def max_edge_for(name):
    for prefix, edge in MAX_EDGE.items():
        if name.startswith(prefix):
            return edge
    return None


def encode(path, edge):
    im = Image.open(path)
    before = im.size
    if edge and max(im.size) > edge:
        r = edge / max(im.size)
        im = im.resize((round(im.size[0] * r), round(im.size[1] * r)), Image.LANCZOS)
    # Ein Alphakanal, der nur opake Werte enthaelt, kostet nur Platz
    if im.mode in ('RGBA', 'LA', 'PA') and im.getchannel('A').getextrema()[0] == 255:
        im = im.convert('RGB')
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=QUALITY, method=6)
    return buf.getvalue(), before, im.size


def main():
    check = '--check' in sys.argv
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    os.chdir(root)

    renames = {}
    before_total = after_total = 0
    print(f"  {'Datei':<40}{'vorher':>11}{'nachher':>10}   Groesse")

    for path in sorted(glob.glob(f'{MEDIA}/*')):
        name = os.path.basename(path)
        if any(s in name for s in SKIP):
            continue
        if not name.lower().endswith(('.png', '.jpg', '.jpeg')):
            continue

        data, before_px, after_px = encode(path, max_edge_for(name))
        old_kb = os.path.getsize(path) // 1024
        new_kb = len(data) // 1024
        before_total += os.path.getsize(path)
        after_total += len(data)

        target = re.sub(r'\.(png|jpe?g)$', '.webp', name, flags=re.I)
        renames[name] = target
        dim = (f'{before_px[0]}x{before_px[1]}' if before_px == after_px
               else f'{before_px[0]}x{before_px[1]} -> {after_px[0]}x{after_px[1]}')
        print(f"  {name[:38]:<40}{old_kb:>8} KB{new_kb:>7} KB   {dim}")

        if not check:
            with open(f'{MEDIA}/{target}', 'wb') as f:
                f.write(data)
            if target != name:
                os.remove(path)

    # Referenzen mitziehen -- der Hash bleibt, nur die Endung wechselt
    touched = 0
    for page in sorted(glob.glob('snapshot/*.html')):
        t = open(page, encoding='utf-8').read()
        orig = t
        for old, new in renames.items():
            if old != new:
                t = t.replace(old, new)
        if t != orig:
            touched += 1
            if not check:
                open(page, 'w', encoding='utf-8').write(t)

    print(f"\n  {before_total // 1024} KB -> {after_total // 1024} KB "
          f"({100 - 100 * after_total // max(before_total, 1)} % gespart), "
          f"{touched} Seiten angepasst"
          f"{'  (--check: nichts geschrieben)' if check else ''}")


if __name__ == '__main__':
    main()
