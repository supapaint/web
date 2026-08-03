#!/usr/bin/env python3
"""Zieht das Poetic -> supapaint Rebranding auf den restlichen Seiten nach.

Konvention aus index.html: alle Schreibweisen (POETIC/Poetic/poetic) werden zu
kleingeschriebenem "supapaint". Das trifft auch Handles und Domains korrekt
(poetichq -> supapainthq, poetictechnologies -> supapainttechnologies,
support@poetic.com -> support@supapaint.com).

AUSNAHME: URLs auf marketing-static.poetic.com bleiben unveraendert. Dieser Host
existiert unter dem supapaint-Namen nicht (NXDOMAIN) -- ein Ersetzen wuerde die
Videos toeten, genau wie es in index.html bereits passiert ist.

Aufruf:  ./rebrand.py --dry-run   |   ./rebrand.py --apply
"""
import re, sys, glob

PROTECTED = re.compile(r'https?://marketing-static\.poetic\.com/[^\s"\'<>\\]*')
BRAND = re.compile(r'[Pp][Oo][Ee][Tt][Ii][Cc]')
TOKEN = '\x00PROTECTED{}\x00'

TARGETS = sorted(set(glob.glob('*.html')) - {'index.html'}) + [
    'readable/1v6d-03cjakf2.js',
    'readable/2krzszdw9dsy4.js',
    'readable/2rggsqu1d_pie.js',
]


def rebrand(text):
    """Ersetzt Markenvorkommen, laesst geschuetzte URLs unangetastet."""
    kept = []

    def stash(m):
        kept.append(m.group())
        return TOKEN.format(len(kept) - 1)

    masked = PROTECTED.sub(stash, text)
    out, n = BRAND.subn('supapaint', masked)
    for i, url in enumerate(kept):
        out = out.replace(TOKEN.format(i), url)
    return out, n, len(kept)


def main():
    apply = '--apply' in sys.argv
    if not apply and '--dry-run' not in sys.argv:
        sys.exit(__doc__)

    total = protected_total = 0
    for path in TARGETS:
        try:
            text = open(path, encoding='utf-8').read()
        except FileNotFoundError:
            print(f"  uebersprungen (fehlt): {path}")
            continue
        out, n, kept = rebrand(text)
        total += n
        protected_total += kept
        print(f"  {path:<32} {n:4} ersetzt, {kept:2} URL(s) geschuetzt")
        if apply and out != text:
            open(path, 'w', encoding='utf-8').write(out)

    print(f"\n{'ANGEWENDET' if apply else 'DRY-RUN'}: "
          f"{total} Ersetzungen, {protected_total} geschuetzte URLs")


if __name__ == '__main__':
    main()
