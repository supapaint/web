#!/usr/bin/env python3
"""Entfernt die funktionslosen Play-Buttons aus dem Snapshot-Markup.

Beim Ersetzen der Videos durch Poster-Standbilder wurden die umgebenden
Play-Buttons nur in den React-Komponenten entfernt, nicht im gerenderten
Markup. Solange die kompilierten Chunks liefen, war das folgenlos -- die
Hydration hat das Markup ersetzt. Im Next-Projekt gibt es diese Chunks
nicht mehr, also bleiben die Buttons stehen: klickbar ohne Funktion, mit
einem aria-label, das ein Video verspricht, das es nicht gibt.

Aus <button aria-label="Play video for X"> wird ein <div>, das
Play-Dreieck-Overlay entfaellt.

Aufruf:  python3 tools/deadbuttons.py
"""
import os
import re

OVERLAY = re.compile(
    r'<span class="absolute inset-0 flex items-center justify-center bg-black/0[^"]*">'
    r'.*?</span></span></span>', re.S)


def strip(text):
    out, pos, n = [], 0, 0
    for m in re.finditer(r'<button\b[^>]*aria-label="Play video[^"]*"[^>]*>', text):
        if m.start() < pos:
            continue
        end = text.index('</button>', m.start()) + len('</button>')
        block = text[m.start():end]

        cls = re.search(r'class="([^"]*)"', block)
        cls = cls.group(1).replace('cursor-pointer ', '').replace(' cursor-pointer', '') if cls else ''
        inner = block[block.index('>') + 1:-len('</button>')]
        inner = OVERLAY.sub('', inner)

        out.append(text[pos:m.start()])
        out.append(f'<div class="{cls}">{inner}</div>')
        pos = end
        n += 1
    out.append(text[pos:])
    return ''.join(out), n


def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    os.chdir(root)
    for p in sorted(os.path.join('snapshot', f)
                    for f in os.listdir('snapshot') if f.endswith('.html')):
        t = open(p, encoding='utf-8').read()
        t2, n = strip(t)
        if n:
            open(p, 'w', encoding='utf-8').write(t2)
        rest = len(re.findall(r'Play video', t2))
        print(f"  {p:<14} {n} Buttons -> div, 'Play video' verbleibend: {rest}")


if __name__ == '__main__':
    main()
