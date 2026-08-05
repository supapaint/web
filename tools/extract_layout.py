#!/usr/bin/env python3
"""Zieht Header und Footer aus den Snapshot-Seiten in eigene Komponenten.

Beide stehen auf allen sechs Seiten inhaltlich identisch im Markup --
gepruefte Unterschiede sind ausschliesslich Whitespace aus der
Einrueckung. Als Komponente stehen sie einmal da statt sechsmal, und
Aenderungen an Navigation oder Footer sind eine Stelle statt sechs.

Die Umwandlung nutzt denselben Konverter wie die Seiten, damit interne
Links zu next/link werden und der tote Burger-Button gegen MobileMenu
getauscht wird.

Aufruf:  python3 tools/extract_layout.py
"""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import html2jsx as H

SOURCE = 'snapshot/terms.html'      # Header und Footer sind ueberall gleich

PARTS = {
    'header': ('components/SiteHeader.tsx', 'SiteHeader'),
    'footer': ('components/SiteFooter.tsx', 'SiteFooter'),
}


def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    os.chdir(root)

    raw = re.sub(r'<script\b.*?</script>', '', open(SOURCE, encoding='utf-8').read(),
                 flags=re.S)

    for tag, (dest, name) in PARTS.items():
        m = re.search(rf'<{tag}\b.*?</{tag}>', raw, re.S)
        if not m:
            print(f"  {tag}: nicht gefunden")
            continue

        H.LINK_HITS[0] = 0
        H.MENU_HITS[0] = 0
        jsx = H.to_jsx(m.group(), strip_layout=False)

        imports = []
        if H.LINK_HITS[0]:
            imports.append("import Link from 'next/link'")
        if H.MENU_HITS[0]:
            imports.append("import { MobileMenu } from '@/components/MobileMenu'")

        with open(dest, 'w', encoding='utf-8') as f:
            if imports:
                f.write('\n'.join(imports) + '\n\n')
            f.write(f"// Erzeugt von tools/extract_layout.py aus {SOURCE}.\n")
            f.write(f"// Auf allen sechs Seiten identisch -- Aenderungen hier, nicht im Snapshot.\n")
            f.write(f'export function {name}() {{\n  return (\n')
            f.write(jsx)
            f.write('\n  )\n}\n')

        print(f"  <{tag}> -> {dest:<32} {len(jsx)//1024:>2} KB, "
              f"{H.LINK_HITS[0]} Link, {H.MENU_HITS[0]}x Menu")


if __name__ == '__main__':
    main()
