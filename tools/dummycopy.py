#!/usr/bin/env python3
"""Ersetzt die verbliebenen Texte aus dem Original durch Platzhalter.

Betroffen sind drei Dinge, die das Rebranding nicht erfasst hat:

  1. Metadaten der Startseite (title, description, og:, twitter:) tragen
     noch die alte Positionierung "Turn your business into software".
     Ebenso die Beschreibungen von product und careers.
  2. Die Schluss-Headline auf der Startseite. Sie ist wortweise in Spans
     zerlegt (jedes Wort ein <span aria-hidden> mit opacity:0 und der
     Blitzfarbe), muss also neu umbrochen statt ersetzt werden.
  3. "LEVER AI, INC." -- fuenfmal im Footer, einmal im ersten Absatz der
     AGB. Ob das der richtige Rechtstraeger ist, war nicht zu klaeren,
     deshalb ein unmissverstaendlicher Platzhalter.

Die Texte sind als PLACEHOLDER gekennzeichnet, damit sie nicht
versehentlich veroeffentlicht werden.

Aufruf:  python3 tools/dummycopy.py [--check]
"""
import glob
import html as H
import os
import re
import sys

ENTITY_OLD = 'LEVER AI, INC.'
ENTITY_NEW = 'PLACEHOLDER INC.'

HEADLINE_OLD = 'Turn your business into software.'
HEADLINE_NEW = 'What you see is what you paint.'

TITLE_OLD = 'supapaint — Turn your business into software'
TITLE_NEW = 'supapaint — What you see is what you paint'

DESC_OLD_PREFIX = 'supapaint is AI that learns your rules'
DESC_OLD_FULL = ('supapaint is AI that learns your rules and follows them every '
                 'time, handling end-to-end processes and expanding the breadth '
                 'and depth of what you can automate.')
DESC_NEW = ('Placeholder description. supapaint turns your photo into a '
            'painting — made by you.')

PAGE_DESC = {
    'product.html': 'Placeholder description for the product page.',
    'careers.html': 'Placeholder description for the careers page.',
}

FLASH = 'opacity:0;color:#221fc3'


def word_spans(text):
    """Wortweise Spans wie im Original: jedes Wort aria-hidden, durch
    Leerzeichen getrennt."""
    return ' '.join(
        f'<span aria-hidden="true" style="{FLASH}">{w}</span>'
        for w in text.split(' '))


def patch(path, text):
    n = 0

    # --- Rechtstraeger
    text, k = re.subn(re.escape(ENTITY_OLD), ENTITY_NEW, text)
    n += k

    # --- Titel in <title> und allen title/alt-Metafeldern
    for old in (TITLE_OLD, H.escape(TITLE_OLD), TITLE_OLD.replace('—', '\\u2014')):
        text, k = re.subn(re.escape(old), TITLE_NEW, text)
        n += k

    # --- Beschreibungen
    def swap_desc(m, new):
        return m.group(0).replace(m.group(1), new)

    for attr in ('name="description"', 'property="og:description"',
                 'name="twitter:description"'):
        pat = re.compile(rf'<meta\s+{re.escape(attr)}\s+content="([^"]*)"\s*/?>', re.S)
        m = pat.search(text)
        if m and m.group(1).startswith(DESC_OLD_PREFIX):
            text = pat.sub(lambda mm: swap_desc(mm, DESC_NEW), text, count=1)
            n += 1

    page = os.path.basename(path)
    if page in PAGE_DESC:
        for attr in ('name="description"', 'property="og:description"',
                     'name="twitter:description"'):
            pat = re.compile(rf'<meta\s+{re.escape(attr)}\s+content="([^"]*)"\s*/?>', re.S)
            if pat.search(text):
                text = pat.sub(lambda mm: swap_desc(mm, PAGE_DESC[page]), text, count=1)
                n += 1

    # Die Beschreibung steht zusaetzlich im RSC-Payload, dort escaped. Sie
    # enthaelt keine Anfuehrungszeichen, ist also in beiden Formen derselbe
    # String und laesst sich pauschal ersetzen.
    text, k = re.subn(re.escape(DESC_OLD_FULL), DESC_NEW, text)
    n += k

    # --- Schluss-Headline: aria-label plus die Wort-Spans dahinter
    def swap_headline(m):
        return f'aria-label="{HEADLINE_NEW}">{word_spans(HEADLINE_NEW)}'

    text, k = re.subn(
        rf'aria-label="{re.escape(HEADLINE_OLD)}">'
        r'(?:\s*<span\s+aria-hidden="true"\s+style="[^"]*">[^<]*</span>)+',
        swap_headline, text, flags=re.S)
    n += k

    # --- gleiche Stelle im RSC-Payload
    text, k = re.subn(rf'\\"text\\":\\"{re.escape(HEADLINE_OLD)}\\"',
                      f'\\\\"text\\\\":\\\\"{HEADLINE_NEW}\\\\"', text)
    n += k

    return text, n


def main():
    check = '--check' in sys.argv
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    os.chdir(root)

    total = 0
    for p in sorted(glob.glob('snapshot/*.html')):
        t = open(p, encoding='utf-8').read()
        t2, n = patch(p, t)
        rest = len(re.findall(
            rf'{re.escape(ENTITY_OLD)}|{re.escape(HEADLINE_OLD)}|'
            rf'{re.escape(DESC_OLD_PREFIX)}', t2))
        print(f"  {os.path.basename(p):<14} {n:>3} Ersetzungen, Reste: {rest}")
        total += n
        if not check:
            open(p, 'w', encoding='utf-8').write(t2)

    print(f"\n  {total} Ersetzungen{' (--check: nichts geschrieben)' if check else ''}")


if __name__ == '__main__':
    main()
