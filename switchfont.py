#!/usr/bin/env python3
"""Stellt die Seite von Suisse Intl auf Akzidenz-Grotesk Next um.

Akzidenz hat keinen 600er-Schnitt. Deklariert werden die drei echten Gewichte
400/500/700; das ueberall benutzte Gewicht 600 loest per CSS-Font-Matching
("bei Gewicht > 500 zuerst aufwaerts suchen") auf Bold auf.

Die Fallback-Metriken sind aus den TTF-Tabellen neu berechnet (x-Height
gegen Arial), die alten waren auf Suisse geeicht.

Aufruf:  ./switchfont.py --dry-run  |  ./switchfont.py --apply
"""
import re, sys, glob

CSS = 'readable/3bw4267p3jg49.css'

FACES = (
    '@font-face{font-family:akzidenz;src:url(../media/AkzidGrtskNext-Regular.woff2)'
    'format("woff2");font-display:swap;font-weight:400;font-style:normal}'
    '@font-face{font-family:akzidenz;src:url(../media/AkzidGrtskNext-Med.woff2)'
    'format("woff2");font-display:swap;font-weight:500;font-style:normal}'
    '@font-face{font-family:akzidenz;src:url(../media/AkzidGrtskNext-Bold.woff2)'
    'format("woff2");font-display:swap;font-weight:700;font-style:normal}'
)
FALLBACK = (
    '@font-face{font-family:akzidenz Fallback;src:local(Arial);'
    'ascent-override:104.76%;descent-override:29.71%;'
    'line-gap-override:0.0%;size-adjust:95.26%}'
)

# Preload-Pfade: semibold zeigt mit auf Bold, da es keinen 600er mehr gibt.
PATHS = {
    'suisse_intl_regular-s.p.1a92yfymyloyg.ttf':  'AkzidGrtskNext-Regular.woff2',
    'suisse_intl_book-s.p.23ciou9on5ecs.ttf':     'AkzidGrtskNext-Med.woff2',
    'suisse_intl_semibold-s.p.0bjs5__wgpu6a.ttf': 'AkzidGrtskNext-Bold.woff2',
    'suisse_intl_bold-s.p.0h742etcz27xg.ttf':     'AkzidGrtskNext-Bold.woff2',
}

LINK = re.compile(r'<link rel="preload"[^>]*?/>', re.S)


def patch_css(t):
    n = len(re.findall(r'@font-face\{', t))
    t = re.sub(r'(@font-face\{[^}]*\})+', lambda m: FACES + FALLBACK, t, count=1)
    t = t.replace('--font-suisse:"suisse", "suisse Fallback"',
                  '--font-suisse:"akzidenz", "akzidenz Fallback"')
    t = t.replace('"Suisse Intl"', '"Akzidenz-Grotesk Next"')
    return t, n, len(re.findall(r'@font-face\{', t))


def patch_html(t):
    for old, new in PATHS.items():
        t = t.replace(old, new)
    t = t.replace('font/ttf', 'font/woff2')

    seen, dupes = set(), 0          # identische Preloads zusammenfassen
    def dedupe(m):
        nonlocal dupes
        key = re.sub(r'\s+', ' ', m.group())
        if key in seen:
            dupes += 1
            return ''
        seen.add(key)
        return m.group()
    return LINK.sub(dedupe, t), dupes


def main():
    apply = '--apply' in sys.argv
    if not apply and '--dry-run' not in sys.argv:
        sys.exit(__doc__)

    t = open(CSS, encoding='utf-8').read()
    new, before, after = patch_css(t)
    print(f"  {CSS}\n      @font-face: {before} -> {after}, "
          f"--font-suisse umgehaengt: {'ja' if '--font-suisse:\"akzidenz' in new else 'NEIN'}")
    if apply:
        open(CSS, 'w', encoding='utf-8').write(new)

    for p in sorted(glob.glob('*.html')):
        t = open(p, encoding='utf-8').read()
        new, dupes = patch_html(t)
        left = len(re.findall(r'suisse_intl', new))
        print(f"  {p:<14} {len(re.findall('AkzidGrtskNext', new)):2} Akzidenz-Referenzen, "
              f"{dupes} doppelte Preloads entfernt, {left} suisse-Pfade uebrig")
        if apply:
            open(p, 'w', encoding='utf-8').write(new)

    print(f"\n{'ANGEWENDET' if apply else 'DRY-RUN'}")


if __name__ == '__main__':
    main()
