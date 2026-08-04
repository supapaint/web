#!/usr/bin/env python3
"""Ueberfuehrt die drei Prosa-Seiten aus snapshot/ nach content/*.md.

privacy, terms und support bestehen zu drei Vierteln aus Fliesstext. Ihr
Markup kennt nur sieben Elementtypen (a, h2, h3, li, p, strong, ul), und
gestylt wird ueber den umgebenden Container per Tailwind-Nachfahrenselektor
([&_h2]:text-[24px] und so weiter) -- die Elemente selbst tragen keine
Klassen. Deshalb laesst sich der Text verlustfrei nach Markdown ueberfuehren:
gerendert im selben Container greifen dieselben CSS-Regeln.

Aus dem <h1> und der optionalen Datumszeile wird Frontmatter.

Aufruf:  python3 tools/html2md.py [--check]

--check schreibt nichts, sondern vergleicht nur: Textinhalt, Elementzahlen
und Linkziele vorher gegen nachher.
"""
import html as htmllib
import os
import re
import sys

PAGES = {
    'privacy.html': 'content/privacy.md',
    'terms.html': 'content/terms.md',
    'support.html': 'content/support.md',
}


def strip_scripts(t):
    return re.sub(r'<script\b.*?</script>', '', t, flags=re.S)


def prose_container(t):
    """Inneres des Prosa-Containers. Erkannt an den [&_h2]-Klassen."""
    i = t.find('[&amp;_h2]')
    if i == -1:
        raise ValueError('Prosa-Container nicht gefunden')
    start = t.rfind('<div', 0, i)
    depth, j = 0, start
    while j < len(t):
        if t.startswith('<div', j):
            depth += 1
        elif t.startswith('</div>', j):
            depth -= 1
            if depth == 0:
                break
        j += 1
    return t[t.index('>', start) + 1:j]


def inline(s):
    """Inline-Auszeichnung nach Markdown."""
    s = re.sub(r'<strong>(.*?)</strong>', r'**\1**', s, flags=re.S)
    s = re.sub(r'<a\s+[^>]*href="([^"]*)"[^>]*>(.*?)</a>', r'[\2](\1)', s, flags=re.S)
    s = re.sub(r'<a>(.*?)</a>', r'\1', s, flags=re.S)
    s = re.sub(r'<[^>]+>', '', s)
    s = htmllib.unescape(s)
    return re.sub(r'\s+', ' ', s).strip()


def convert_list(html, depth=0):
    """<ul> nach Markdown. Verschachtelte Listen ruecken pro Ebene zwei Zeichen ein."""
    out = []
    pos = 0
    for m in re.finditer(r'<li>(.*?)</li>', html, re.S):
        if m.start() < pos:
            continue
        item = m.group(1)
        nested = ''
        n = re.search(r'<ul>.*</ul>', item, re.S)
        if n:
            nested = convert_list(n.group(), depth + 1)
            item = item[:n.start()] + item[n.end():]
        out.append('  ' * depth + '- ' + inline(item))
        if nested:
            out.append(nested)
        pos = m.end()
    return '\n'.join(out)


def to_markdown(inner):
    blocks, pos = [], 0
    pattern = re.compile(r'<(h2|h3|p|ul)\b[^>]*>(.*?)</\1>', re.S)
    for m in pattern.finditer(inner):
        if m.start() < pos:
            continue
        tag, body = m.group(1), m.group(2)
        if tag == 'h2':
            blocks.append('## ' + inline(body))
        elif tag == 'h3':
            blocks.append('### ' + inline(body))
        elif tag == 'p':
            blocks.append(inline(body))
        elif tag == 'ul':
            blocks.append(convert_list(m.group()))
        pos = m.end()
    return '\n\n'.join(b for b in blocks if b) + '\n'


def frontmatter(t):
    h1 = re.search(r'<h1\b[^>]*>(.*?)</h1>', t, re.S)
    title = inline(h1.group(1)) if h1 else ''
    updated = None
    m = re.search(r'<p class="mt-4 text-body[^"]*">(.*?)</p>', t, re.S)
    if m:
        updated = inline(m.group(1))
    fm = ['---', f'title: {title}']
    if updated:
        fm.append(f'updated: {updated}')
    fm.append('---')
    return '\n'.join(fm)


def signature(html_or_md, is_md):
    """Vergleichsgroessen: reiner Text, Elementzahlen, Linkziele."""
    if is_md:
        text = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', html_or_md)
        text = text.replace('**', '')
        text = re.sub(r'^#{2,3} ', '', text, flags=re.M)
        text = re.sub(r'^\s*- ', '', text, flags=re.M)
        counts = {
            'h2': len(re.findall(r'^## ', html_or_md, re.M)),
            'h3': len(re.findall(r'^### ', html_or_md, re.M)),
            'li': len(re.findall(r'^\s*- ', html_or_md, re.M)),
            'strong': len(re.findall(r'\*\*', html_or_md)) // 2,
        }
        links = re.findall(r'\]\(([^)]*)\)', html_or_md)
    else:
        text = re.sub(r'<[^>]+>', ' ', html_or_md)
        counts = {t: len(re.findall(rf'<{t}[ >]', html_or_md))
                  for t in ('h2', 'h3', 'li', 'strong')}
        links = re.findall(r'<a\s+[^>]*href="([^"]*)"', html_or_md)
    text = htmllib.unescape(text)
    return re.sub(r'\s+', ' ', text).strip(), counts, links


def main():
    check = '--check' in sys.argv
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    os.chdir(root)
    os.makedirs('content', exist_ok=True)

    ok = True
    for src, dest in PAGES.items():
        raw = strip_scripts(open(os.path.join('snapshot', src), encoding='utf-8').read())
        inner = prose_container(raw)
        md_body = to_markdown(inner)
        doc = frontmatter(raw) + '\n\n' + md_body

        t_html, c_html, l_html = signature(inner, False)
        t_md, c_md, l_md = signature(md_body, True)

        same_text = t_html == t_md
        same_counts = c_html == c_md
        same_links = l_html == l_md
        ok &= same_text and same_counts and same_links

        print(f"  {src:<14} -> {dest}")
        print(f"      Text   {'identisch' if same_text else 'ABWEICHUNG'}"
              f"  ({len(t_html)} vs {len(t_md)} Zeichen)")
        print(f"      Tags   {'identisch' if same_counts else 'ABWEICHUNG'}  {c_html} / {c_md}")
        print(f"      Links  {'identisch' if same_links else 'ABWEICHUNG'}"
              f"  ({len(l_html)} vs {len(l_md)})")
        if not same_text:
            for i, (a, b) in enumerate(zip(t_html, t_md)):
                if a != b:
                    print(f"      erste Abweichung bei Zeichen {i}:")
                    print(f"        HTML: …{t_html[max(0,i-60):i+60]}…")
                    print(f"        MD  : …{t_md[max(0,i-60):i+60]}…")
                    break
        if not check:
            open(dest, 'w', encoding='utf-8').write(doc)

    print(f"\n  {'ALLES IDENTISCH' if ok else 'ABWEICHUNGEN GEFUNDEN'}"
          f"{' (--check: nichts geschrieben)' if check else ''}")
    return 0 if ok else 1


if __name__ == '__main__':
    sys.exit(main())
