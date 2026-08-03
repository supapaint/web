#!/usr/bin/env python3
"""Tauscht die Wortmarke gegen assets/supapaint-light.svg.

Die alte Marke steckt an drei Stellen im gerenderten Markup (Header, Footer,
Intro-Overlay), zweimal im RSC-Payload und einmal in der Komponente
readable/2oydugapvvbbw.js -- alle muessen umgestellt werden, sonst setzt die
Hydration die alte Marke wieder ein.

Zwei Anpassungen ueber das reine Pfad-Tauschen hinaus:
  * fill="black" im Quell-SVG wird zu currentcolor. Das Intro-Overlay rendert
    die Marke via text-white auf Schwarz; mit hartem Schwarz waere sie dort
    unsichtbar.
  * Das Seitenverhaeltnis aendert sich von 626/137 (4.57) auf 524/127 (4.13).
    Header-Breite und die aspect-Klasse werden mitgezogen, die beiden neuen
    Tailwind-Regeln in die kompilierte CSS nachgetragen.

Aufruf:  ./switchlogo.py --dry-run  |  ./switchlogo.py --apply
"""
import re, sys, glob

SRC = 'assets/supapaint-light.svg'
CSS = 'readable/3bw4267p3jg49.css'
JS = 'readable/2oydugapvvbbw.js'
OLD_VB, NEW_VB = '0 0 626 137', '0 0 524 127'

NEW_D = re.search(r'<path d="([^"]+)"', open(SRC, encoding='utf-8').read()).group(1)

CSS_ADD = r'.w-\[88\.87px\]{width:88.87px}.aspect-524\/127{aspect-ratio:524/127}'


def scan(text, start, opens, closes, escaped):
    """Ende des bei start beginnenden Klammerblocks. Strings werden uebersprungen."""
    q = '\\"' if escaped else '"'
    depth, i, in_str = 0, start, False
    while i < len(text):
        if text.startswith(q, i):
            in_str = not in_str
            i += len(q)
            continue
        if not in_str:
            if text[i] in opens:
                depth += 1
            elif text[i] in closes:
                depth -= 1
                if depth == 0:
                    return i + 1
        i += 1
    raise ValueError('unbalanciert')


def fix_classes(s):
    return s.replace('w-[98.42px]', 'w-[88.87px]').replace('aspect-626/137', 'aspect-524/127')


def patch_markup(t):
    """Gerenderte <svg>-Bloecke ersetzen."""
    n = 0
    while (i := t.find(f'viewBox="{OLD_VB}"')) != -1:
        a = t.rfind('<svg', 0, i)
        b = t.index('</svg>', i) + len('</svg>')
        head = t[a:t.index('>', i) + 1]
        head = (head.replace('width="626"', 'width="524"')
                    .replace('height="137"', 'height="127"')
                    .replace(f'viewBox="{OLD_VB}"', f'viewBox="{NEW_VB}"'))
        head = fix_classes(head)
        t = t[:a] + head + f'<path d="{NEW_D}" fill="currentcolor" /></svg>' + t[b:]
        n += 1
    return t, n


SVG_ANCHOR = '[\\"$\\",\\"svg\\",null,{'


def patch_rsc(t):
    """RSC-Tupel des svg-Elements ersetzen.

    Anker ist die svg-Tupel-Signatur selbst. Blindes Rueckwaertssuchen nach '['
    trifft je nach Einbettung das falsche Element: im Header liegt das svg als
    einzelnes Kind eines Links (\"children\":[\"$\",\"svg\",...]), im Footer als
    Element einer Kinder-Liste -- die Klammertiefe unterscheidet sich also.
    """
    n = 0
    needle = f'\\"viewBox\\":\\"{OLD_VB}\\"'
    while (i := t.find(needle)) != -1:
        a = t.rfind(SVG_ANCHOR, 0, i)
        if a == -1:
            raise ValueError('svg-Tupel zum viewBox-Treffer nicht gefunden')
        b = scan(t, a, '[{', ']}', escaped=True)
        blk = t[a:b]
        ch = blk.find('\\"children\\":')
        arr = blk.index('[', ch)
        end = scan(blk, arr, '[{', ']}', escaped=True)
        new_child = ('[\\"$\\",\\"path\\",null,{\\"d\\":\\"' + NEW_D +
                     '\\",\\"fill\\":\\"currentcolor\\"}]')
        blk = (blk[:arr] + '[' + new_child + ']' + blk[end:])
        blk = (blk.replace('\\"width\\":\\"626\\"', '\\"width\\":\\"524\\"')
                  .replace('\\"height\\":\\"137\\"', '\\"height\\":\\"127\\"')
                  .replace(needle, f'\\"viewBox\\":\\"{NEW_VB}\\"'))
        t = t[:a] + fix_classes(blk) + t[b:]
        n += 1
    return t, n


def patch_js(t):
    i = t.find(f'viewBox: "{OLD_VB}"')
    if i == -1:
        return t, 0
    ch = t.index('children: [', i)
    arr = t.index('[', ch)
    end = scan(t, arr, '[{', ']}', escaped=False)
    new_child = f'[(0, t.jsx)("path", {{\n            d: "{NEW_D}",\n            fill: "currentcolor"\n        }})]'
    t = t[:arr] + new_child + t[end:]
    t = (t.replace('width: "626"', 'width: "524"')
          .replace('height: "137"', 'height: "127"')
          .replace(f'viewBox: "{OLD_VB}"', f'viewBox: "{NEW_VB}"'))
    return t, 1


def main():
    apply = '--apply' in sys.argv
    if not apply and '--dry-run' not in sys.argv:
        sys.exit(__doc__)
    print(f"  Quelle: {SRC}, Pfad {len(NEW_D)} Zeichen, viewBox {NEW_VB}\n")

    for p in sorted(glob.glob('*.html')):
        t = open(p, encoding='utf-8').read()
        t, a = patch_markup(t)
        t, b = patch_rsc(t)
        print(f"  {p:<14} {a} Markup-SVG, {b} RSC-Tupel, "
              f"Rest '626 137': {t.count('626 137')}")
        if apply:
            open(p, 'w', encoding='utf-8').write(t)

    t = open(JS, encoding='utf-8').read()
    t, n = patch_js(t)
    print(f"  {JS}  {n} Komponente, Rest '626 137': {t.count('626 137')}")
    if apply:
        open(JS, 'w', encoding='utf-8').write(t)

    c = open(CSS, encoding='utf-8').read()
    if CSS_ADD not in c:
        c += CSS_ADD
    print(f"  {CSS}  2 Tailwind-Regeln ergaenzt (w-[88.87px], aspect-524/127)")
    if apply:
        open(CSS, 'w', encoding='utf-8').write(c)

    print(f"\n{'ANGEWENDET' if apply else 'DRY-RUN'}")


if __name__ == '__main__':
    main()
