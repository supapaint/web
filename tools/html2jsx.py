#!/usr/bin/env python3
"""Erzeugt aus den Seiten in snapshot/ die Next.js-App-Router-Seiten.

Der Snapshot ist gerendertes Next-16-Output. Die zugehoerigen Chunks waren
kompiliert und damit kein Quellcode -- wiederverwendbar sind nur Markup,
CSS und Assets (Reste davon liegen in reference/). Dieses Skript uebernimmt
das Markup:

  <head>  -> ein `metadata`-Export (Next Metadata API)
  <body>  -> eine React-Komponente, Skripte und SSR-Marker entfernt
  Pfade   -> /_next/static/media/... wird zu /media/...

Nicht uebernommen wird die kompilierte Interaktivitaet (Framer-Animationen,
Mobile-Menue, Karussell). Die Seiten sind danach statisch.

Aufruf:  python3 tools/html2jsx.py
"""
import html as htmllib
import json
import os
import re

SRC_DIR = 'snapshot'

PAGES = {
    'index.html': ('app/page.tsx', 'Home'),
    'product.html': ('app/product/page.tsx', 'Product'),
    'careers.html': ('app/careers/page.tsx', 'Careers'),
    'support.html': ('app/support/page.tsx', 'Support'),
    'privacy.html': ('app/privacy/page.tsx', 'Privacy'),
    'terms.html': ('app/terms/page.tsx', 'Terms'),
}

VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link',
        'meta', 'param', 'source', 'track', 'wbr'}

ATTR = {
    'class': 'className', 'for': 'htmlFor', 'tabindex': 'tabIndex',
    'crossorigin': 'crossOrigin', 'srcset': 'srcSet', 'charset': 'charSet',
    'autoplay': 'autoPlay', 'playsinline': 'playsInline', 'readonly': 'readOnly',
    'maxlength': 'maxLength', 'colspan': 'colSpan', 'rowspan': 'rowSpan',
    'contenteditable': 'contentEditable', 'spellcheck': 'spellCheck',
    'autocomplete': 'autoComplete', 'autofocus': 'autoFocus', 'novalidate': 'noValidate',
    'enctype': 'encType', 'formaction': 'formAction', 'accesskey': 'accessKey',
    'datetime': 'dateTime', 'usemap': 'useMap', 'frameborder': 'frameBorder',
    'allowfullscreen': 'allowFullScreen',
    # SVG
    'stroke-width': 'strokeWidth', 'stroke-linecap': 'strokeLinecap',
    'stroke-linejoin': 'strokeLinejoin', 'stroke-dasharray': 'strokeDasharray',
    'stroke-dashoffset': 'strokeDashoffset', 'stroke-opacity': 'strokeOpacity',
    'fill-rule': 'fillRule', 'clip-rule': 'clipRule', 'clip-path': 'clipPath',
    'fill-opacity': 'fillOpacity', 'stop-color': 'stopColor',
    'stop-opacity': 'stopOpacity', 'text-anchor': 'textAnchor',
    'font-family': 'fontFamily', 'font-size': 'fontSize',
    'letter-spacing': 'letterSpacing', 'xlink:href': 'xlinkHref',
    'color-interpolation-filters': 'colorInterpolationFilters',
    'shape-rendering': 'shapeRendering', 'vector-effect': 'vectorEffect',
    'dominant-baseline': 'dominantBaseline', 'paint-order': 'paintOrder',
}

BOOLEAN = {'disabled', 'hidden', 'checked', 'selected', 'multiple', 'muted',
           'controls', 'loop', 'default', 'reversed', 'required', 'open'}

# React typisiert diese als number, ein String-Literal wird abgelehnt.
NUMERIC = {'tabindex', 'colspan', 'rowspan', 'maxlength', 'minlength',
           'rows', 'cols', 'span', 'start'}

MENU_HITS = [0]   # wie oft der Burger-Button je Seite ersetzt wurde
LINK_HITS = [0]   # wie viele interne <a> zu next/link wurden
INTRO_HITS = [0]  # ob das Intro-Overlay aus der Seite entfernt wurde
LAYOUT_HITS = [0] # Header/Footer, die durch Komponenten ersetzt wurden

# Interne Ziele: absolute Pfade, aber keine protokollrelativen URLs und
# keine reinen Anker. mailto: und externe Links bleiben <a>.
INTERNAL_HREF = re.compile(r'^/(?!/)')


def camel(prop):
    parts = prop.strip().split('-')
    if parts[0].startswith('--'):          # CSS-Custom-Property bleibt woertlich
        return None
    return parts[0] + ''.join(p.capitalize() for p in parts[1:])


def style_to_obj(value):
    out = {}
    for decl in value.split(';'):
        if ':' not in decl:
            continue
        k, v = decl.split(':', 1)
        k, v = k.strip(), v.strip()
        if not k:
            continue
        if k.startswith('--'):
            out[k] = v
        else:
            ck = camel(k)
            if ck:
                out[ck] = v
    if not out:
        return None
    body = ', '.join(f'{json.dumps(k)}: {json.dumps(v)}' for k, v in out.items())
    return '{{' + body + '}}'


def convert_attrs(raw):
    """Attribut-String eines Tags nach JSX uebersetzen."""
    out = []
    for m in re.finditer(r'([:\w-]+)(?:\s*=\s*"([^"]*)")?', raw):
        name, val = m.group(1), m.group(2)
        low = name.lower()
        if low in ('xmlns', 'xmlns:xlink'):
            out.append(f'{"xmlnsXlink" if ":" in low else "xmlns"}="{val}"')
            continue
        if low.startswith('data-') or low.startswith('aria-'):
            out.append(f'{low}="{val}"' if val is not None else f'{low}={{true}}')
            continue
        jsx = ATTR.get(low, name)
        if low in BOOLEAN and val in (None, '', low):
            out.append(f'{jsx}={{true}}')       # hidden="" ist in JSX sonst falsy
            continue
        if val is None:
            out.append(f'{jsx}=""')
            continue
        if low in NUMERIC and re.fullmatch(r'-?\d+', val.strip()):
            out.append(f'{jsx}={{{val.strip()}}}')
            continue
        if low == 'style':
            obj = style_to_obj(val)
            if obj:
                out.append(f'style={obj}')
            continue
        val = val.replace('{', '&#123;').replace('}', '&#125;')
        out.append(f'{jsx}="{val}"')
    return ' '.join(out)


def drop_overlay(markup):
    """Entfernt das Intro-Overlay samt Inhalt.

    Die Verschachtelung wird gezaehlt statt per Regex geraten -- der Layer
    enthaelt drei ineinanderliegende <div>, und ein Muster mit drei
    </div> am Stueck bricht, sobald sich der Zeilenumbruch aendert.
    """
    m = re.search(r'<div\b[^>]*class="fixed inset-0 z-\[104\]', markup)
    if not m:
        return markup, 0
    depth, i = 0, m.start()
    while i < len(markup):
        if markup.startswith('<div', i):
            depth += 1
        elif markup.startswith('</div>', i):
            depth -= 1
            if depth == 0:
                return markup[:m.start()] + markup[i + len('</div>'):], 1
        i += 1
    raise ValueError('Intro-Overlay nicht balanciert')


def to_jsx(markup, strip_layout=True):
    markup = re.sub(r'<script\b[^>]*>.*?</script>', '', markup, flags=re.S)
    markup = re.sub(r'<!--.*?-->', '', markup, flags=re.S)      # inkl. <!--$--> Marker
    markup = markup.replace('/_next/static/media/', '/media/')

    # <style>-Inhalte aus dem Textfluss nehmen: CSS-Klammern wuerden sonst als
    # JSX-Ausdruecke escaped. Sie kommen am Ende per dangerouslySetInnerHTML rein.
    styles = []

    def stash_style(m):
        styles.append(m.group(1))
        return f'<style data-stash-{len(styles) - 1}="1"></style>'

    markup = re.sub(r'<style\b[^>]*>(.*?)</style>', stash_style, markup, flags=re.S)

    # Header und Footer stehen auf allen Seiten identisch und liegen als
    # eigene Komponenten vor (tools/extract_layout.py). Sie werden hier
    # herausgenommen, bevor Links und Menue verarbeitet werden -- das
    # passiert bei der Komponentenerzeugung.
    LAYOUT_HITS[0] = 0
    if strip_layout:
        markup, n = re.subn(r'<header\b.*?</header>', '<span data-stash-header="1"></span>',
                            markup, flags=re.S)
        LAYOUT_HITS[0] = n
        markup, n = re.subn(r'<footer\b.*?</footer>', '<span data-stash-footer="1"></span>',
                            markup, flags=re.S)
        LAYOUT_HITS[0] += n

    # Der Burger-Button im Markup ist funktionslos -- das Panel dazu lag in den
    # Chunks. Er wird durch die nachgebaute Client-Komponente ersetzt.
    markup, MENU_HITS[0] = re.subn(
        r'<button\b[^>]*aria-label="Open menu".*?</button>',
        '<span data-stash-menu="1"></span>', markup, flags=re.S)

    # Das Intro-Overlay steckte in jeder Seite. Mit client-seitigem Routing
    # liefe es bei jedem Wechsel neu, deshalb kommt es aus den Seiten heraus
    # und liegt als IntroOverlay im Layout.
    markup, INTRO_HITS[0] = drop_overlay(markup)

    out, pos, anchors = [], 0, []
    # Attribute bis zum '>' greifen, Anfuehrungszeichen respektieren. Das
    # schliessende '/' wird nachtraeglich abgetrennt -- ein gieriges Muster
    # verschluckt es sonst und laesst z.B. <path .../> unbeendet zurueck.
    for m in re.finditer(r'<(/?)([a-zA-Z][\w:-]*)((?:[^>"]|"[^"]*")*)>', markup):
        text = markup[pos:m.start()]
        out.append(text.replace('{', '&#123;').replace('}', '&#125;'))
        closing, tag, attrs = m.group(1), m.group(2), m.group(3)
        selfclose = attrs.rstrip().endswith('/')
        if selfclose:
            attrs = attrs.rstrip()[:-1]
        if closing:
            # <a> verschachtelt sich nicht, ein Stapel genuegt zur Zuordnung
            if tag.lower() == 'a' and anchors and anchors.pop():
                out.append('</Link>')
            else:
                out.append(f'</{tag}>')
        else:
            a = convert_attrs(attrs)
            a = (' ' + a) if a else ''
            if tag.lower() == 'a' and not selfclose:
                href = re.search(r'href="([^"]*)"', attrs)
                internal = bool(href and INTERNAL_HREF.match(href.group(1)))
                anchors.append(internal)
                if internal:
                    LINK_HITS[0] += 1
                    out.append(f'<Link{a}>')
                    pos = m.end()
                    continue
            if tag.lower() in VOID or selfclose:
                out.append(f'<{tag}{a} />')
            else:
                out.append(f'<{tag}{a}>')
        pos = m.end()
    out.append(markup[pos:].replace('{', '&#123;').replace('}', '&#125;'))
    result = ''.join(out)

    for i, css in enumerate(styles):
        result = result.replace(
            f'<style data-stash-{i}="1"></style>',
            '<style dangerouslySetInnerHTML={{ __html: %s }} />' % json.dumps(css))
    result = result.replace('<span data-stash-menu="1"></span>',
                            '<MobileMenu className="lg:hidden" />')
    result = result.replace('<span data-stash-header="1"></span>', '<SiteHeader />')
    result = result.replace('<span data-stash-footer="1"></span>', '<SiteFooter />')
    return result


def extract_metadata(head):
    # Der <head> ist uneinheitlich formatiert: manche <meta> stehen auf einer
    # Zeile, andere haben einen Umbruch zwischen den Attributen. Ohne diese
    # Normalisierung faellt genau die Startseiten-Description durch.
    head = re.sub(r'\s+', ' ', head)

    def meta(pattern):
        m = re.search(pattern, head)
        return htmllib.unescape(m.group(1)) if m else None

    md = {}
    t = meta(r'<title>(.*?)</title>')
    if t:
        md['title'] = t
    d = meta(r'<meta name="description" content="([^"]*)"')
    if d:
        md['description'] = d
    c = meta(r'<link rel="canonical" href="([^"]*)"')
    if c:
        md['alternates'] = {'canonical': c}

    og = {k: meta(rf'<meta property="og:{k}" content="([^"]*)"')
          for k in ('title', 'description', 'type', 'url')}
    og = {k: v for k, v in og.items() if v}
    ogimg = meta(r'<meta property="og:image" content="([^"]*)"')
    if ogimg:
        og['images'] = [ogimg]
    if og:
        md['openGraph'] = og

    tw = {k: meta(rf'<meta name="twitter:{k}" content="([^"]*)"')
          for k in ('card', 'site', 'title', 'description')}
    tw = {k: v for k, v in tw.items() if v}
    twimg = meta(r'<meta name="twitter:image" content="([^"]*)"')
    if twimg:
        tw['images'] = [twimg]
    if tw:
        md['twitter'] = tw
    return md


def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    os.chdir(root)
    for src, (dest, name) in PAGES.items():
        raw = open(os.path.join(SRC_DIR, src), encoding='utf-8').read()
        head = re.search(r'<head>(.*?)</head>', raw, re.S).group(1)
        body = re.search(r'<body[^>]*>(.*?)</body>', raw, re.S).group(1)

        md = extract_metadata(head)
        MENU_HITS[0] = 0
        LINK_HITS[0] = 0
        INTRO_HITS[0] = 0
        LAYOUT_HITS[0] = 0
        jsx = to_jsx(body)

        os.makedirs(os.path.dirname(dest), exist_ok=True)
        with open(dest, 'w', encoding='utf-8') as f:
            f.write("import type { Metadata } from 'next'\n")
            if LINK_HITS[0]:
                f.write("import Link from 'next/link'\n")
            if MENU_HITS[0]:
                f.write("import { MobileMenu } from '@/components/MobileMenu'\n")
            if '<SiteHeader />' in jsx:
                f.write("import { SiteHeader } from '@/components/SiteHeader'\n")
            if '<SiteFooter />' in jsx:
                f.write("import { SiteFooter } from '@/components/SiteFooter'\n")
            f.write("\n")
            f.write('export const metadata: Metadata = ')
            f.write(json.dumps(md, indent=2, ensure_ascii=False))
            f.write('\n\nexport default function %s() {\n  return (\n    <>\n' % name)
            f.write(jsx)
            f.write('\n    </>\n  )\n}\n')
        print(f"  {src:<14} -> {dest:<24} {len(jsx)//1024:>4} KB JSX, "
              f"{len(md)} Felder, {LINK_HITS[0]:>2} Link, {MENU_HITS[0]}x Menu, "
              f"{INTRO_HITS[0]}x Intro, {LAYOUT_HITS[0]}x Layout raus")


if __name__ == '__main__':
    main()
