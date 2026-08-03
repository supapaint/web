#!/usr/bin/env python3
"""Ersetzt <video> durch das jeweilige Poster-Standbild.

Drei Ebenen muessen angefasst werden, sonst setzt die Hydration die Videos
wieder ein:

  1. Sichtbares HTML-Markup
     - <video ... poster="X" ... class="Y"> -> <img src="X" alt="" class="Y">
     - Produktdemos ohne Poster -> ersatzlos entfernt
  2. RSC-Flight-Payload (index.html, product.html)
     Das Tupel ["$","video",null,{...}] wird durch null ersetzt; React
     rendert null als nichts.
  3. Die Client-Komponente (readable/2rggsqu1d_pie.js) -- separat per Hand,
     dieses Skript fasst nur die HTML-Dateien an.

Aufruf:  ./devideo.py --dry-run  |  ./devideo.py --apply
"""
import re, sys, glob

RSC_NEEDLE = '\\"$\\",\\"video\\"'


def find_tuple_bounds(text, needle_pos):
    """Grenzen des RSC-Tupels ["$","video",null,{...}] um needle_pos herum.

    Der Payload ist escapter JS-String-Inhalt: Strings werden von \\" begrenzt,
    und in className stecken Klammern (max-w-[1059.15px]). Deshalb wird beim
    Zaehlen der Klammertiefe der String-Inhalt uebersprungen.
    """
    start = text.rfind('[', 0, needle_pos)
    depth, i, in_str = 0, start, False
    while i < len(text):
        if text[i] == '\\' and text[i + 1:i + 2] == '"':
            in_str = not in_str
            i += 2
            continue
        if not in_str:
            if text[i] in '[{':
                depth += 1
            elif text[i] in ']}':
                depth -= 1
                if depth == 0:
                    return start, i + 1
        i += 1
    raise ValueError('unbalanciertes RSC-Tupel')


def strip_markup(text):
    """<video> im sichtbaren Markup ersetzen. Gibt (text, ersetzt, entfernt)."""
    replaced = removed = 0
    out, pos = [], 0
    for m in re.finditer(r'<video\b', text):
        if m.start() < pos:
            continue
        end = text.index('</video>', m.start()) + len('</video>')
        block = text[m.start():end]
        poster = re.search(r'poster="([^"]+)"', block)
        cls = re.search(r'class="([^"]*)"', block)
        out.append(text[pos:m.start()])
        if poster:
            c = f' class="{cls.group(1)}"' if cls else ''
            out.append(f'<img src="{poster.group(1)}" alt="" aria-hidden="true"{c} />')
            replaced += 1
        else:
            removed += 1          # Produktdemo ohne Poster: ersatzlos
        pos = end
    out.append(text[pos:])
    return ''.join(out), replaced, removed


def strip_rsc(text):
    """RSC-Video-Tupel durch null ersetzen. Gibt (text, anzahl)."""
    n = 0
    while (i := text.find(RSC_NEEDLE)) != -1:
        a, b = find_tuple_bounds(text, i)
        text = text[:a] + 'null' + text[b:]
        n += 1
    return text, n


def main():
    apply = '--apply' in sys.argv
    if not apply and '--dry-run' not in sys.argv:
        sys.exit(__doc__)

    for path in sorted(glob.glob('*.html')):
        text = open(path, encoding='utf-8').read()
        if '<video' not in text:
            continue
        new, rep, rem = strip_markup(text)
        new, rsc = strip_rsc(new)
        print(f"  {path:<14} {rep:2} -> <img>, {rem} entfernt, {rsc} RSC-Tupel -> null")
        if apply:
            open(path, 'w', encoding='utf-8').write(new)

    print(f"\n{'ANGEWENDET' if apply else 'DRY-RUN'}")


if __name__ == '__main__':
    main()
