# supapaint-web

Next.js 16 (App Router) über einem statischen Snapshot der supapaint-Seite.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # statischer Export nach out/
```

## Woher der Inhalt kommt

Der Ausgangspunkt war ein gerenderter Snapshot der Seite, kein Quellcode. Die
kompilierten Turbopack-Chunks waren Build-Output — daraus lässt sich kein
Next-Projekt zurückgewinnen. Wiederverwendet wurden Markup, CSS und Assets.
Was von den Chunks als Beleg übrig ist, liegt in `reference/`, siehe
[reference/README.md](reference/README.md).

| Quelle | wird zu |
|---|---|
| `snapshot/*.html` (6 Seiten) | `app/**/page.tsx` — erzeugt von `tools/html2jsx.py` |
| `reference/chunks/3bw…css` | `app/globals.css` (kompilierte Tailwind-v4-Ausgabe) |
| `brand/` | Schrift- und Logo-Originale; ausgeliefert werden `public/` |

**Die Dateien unter `app/` sind generiert.** Inhaltliche Änderungen gehören in die
Dateien unter `snapshot/`, danach `python3 tools/html2jsx.py`. Wer stattdessen direkt in den
TSX-Dateien arbeiten will, sollte den Generator aus dem Workflow nehmen — sonst
überschreibt der nächste Lauf die Änderungen.

## Was nicht übernommen wurde

Die Interaktivität steckte in den kompilierten Chunks und ist entfallen:
Framer-Motion-Animationen, Mobile-Menü, das Personen-Karussell auf `/careers`.
Die Seiten sind statisch. Ein paar `<button>`-Elemente ohne Handler stehen noch
im Markup (Menü-Toggles, Marken-Umschalter auf der Startseite).

## Schrift

Akzidenz-Grotesk Next, selbst gehostet als WOFF2 in 400/500/700. Die Schrift hat
keinen SemiBold — Gewicht 600, auf dem Fließtext und alle Überschriften laufen,
löst per CSS-Font-Matching auf Bold auf. Die Originaldateien liegen in `brand/fonts/`
(alle 14 Schnitte als TTF und WOFF2), die Logo-SVGs in `brand/logo/`.

Gegenüber der vorherigen Schrift (Suisse Intl) hat Akzidenz eine um 8,2 %
geringere x-Höhe. Der Text wirkt bei identischer `font-size` kleiner; die
Größenwerte selbst wurden nicht angefasst.

## Werkzeuge

`tools/html2jsx.py` erzeugt aus den `*.html` die Seiten unter `app/`.
`tools/deadbuttons.py` räumt funktionslose Buttons aus dem Markup.

Die abgearbeiteten Umbau-Skripte liegen in `reference/scripts/`.

## Offen

- `<title>`, `og:`- und `twitter:`-Metadaten sowie die animierte Schluss-Headline
  auf der Startseite tragen noch die alte Botschaft „Turn your business into software".
- Die drei Karussell-Poster auf `/careers` sind 96 × 54 px große Blur-Platzhalter,
  keine echten Stills.
- `public/media/portrait-1…png` ist 12,7 MB groß (3840 × 5760 px).
- Suisse Intl und Akzidenz-Grotesk Next sind lizenzpflichtige Schriften und liegen
  in einem öffentlichen Repository.
- Das Intro-Overlay wird per CSS ausgeblendet (`app/overrides.css`), weil das
  ursprüngliche JS dafür fehlt. Welche der beiden Original-Animationen dabei lief
  — Fade oder Wipe — ließ sich aus dem Snapshot nicht sicher ableiten.
