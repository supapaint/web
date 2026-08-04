# reference

Nichts hier wird gebaut oder ausgeliefert. Das ist Belegmaterial.

## chunks/

Chunks aus dem ursprünglichen Build der Seite plus die kompilierte CSS. Sie sind
Build-Output, kein Quellcode — Turbopack registriert Module über buildspezifische
IDs, die nur im damaligen Modulgraphen auflösen. Ausführen lassen sie sich nicht.

Ihr Wert liegt darin, dass sie der einzige Beleg sind, wie die Interaktivität
funktioniert hat: Timings, Klassennamen, Inhaltsdaten. Die Dateinamen sind von
den Build-Hashes auf ihren Inhalt umgestellt.

| Datei | Größe | eigener Code | Inhalt |
|---|---|---|---|
| `product-demo.js` | 318 KB | ~99 KB | Produkt-Demo mit Dateiliste (`Disputes_SOP.pdf`, `Training Session.mp4`). Der Rest ist **framer-motion** — die kommt aus npm, nicht von hier. |
| `mobile-menu.js` | 67 KB | ~6 KB | Radix-Sheet mit dem Mobile-Menü. Bereits nachgebaut als `components/MobileMenu.tsx`. |
| `home-sections.js` | 55 KB | ~25 KB | Hero, Testimonials (`Anthony Noto`, `Peter Zaffino`), Kennzahlen, `useIntroReveal`, `useRevealHeadline`, `useInView` |
| `careers-carousel.js` | 28 KB | ~7 KB | Personen-Karussell auf `/careers` samt Namensliste |
| `intro-sequence.js` | 23 KB | klein | `BurnProvider`, `useBurn`, `DEFAULT_TIMING` — steuert, wann das Intro-Overlay endet. Daran hing die gestaffelte Einblendung der Inhalte. |
| `original.css` | 50 KB | — | Ausgangsfassung von `app/globals.css` |

Entfernt wurden neun Chunks mit reiner React-, Next- und Vendor-Runtime, darunter
Next.js' eingebaute Fehlerseite. Über `git log` sind sie bei Bedarf erreichbar.

### Was davon noch fehlt

Im Next-Projekt nicht nachgebaut sind die gestaffelte Einblendung der Inhalte
(`useIntroReveal`, betrifft 87 Elemente auf der Startseite), die wortweise
erscheinenden Headlines (`useRevealHeadline`, 70 `<span>`) und das
Personen-Karussell. Die Inhaltsdaten — Testimonials, Kennzahlen, Namen — stecken
in den Chunks, nicht im Markup; beim Zerlegen in Komponenten wären sie der
natürliche Inhalt einer `content/`-Datei.

## scripts/

Die Umbauten dieser Codebasis, jeweils als eigenständiges Skript mit
Dry-Run-Schalter. Alle abgearbeitet, alle setzen ein `readable/`-Verzeichnis
voraus, das es nicht mehr gibt — sie laufen also nicht mehr, dokumentieren aber,
was genau passiert ist.

| Skript | |
|---|---|
| `rebrand.py` | Poetic → supapaint, 517 Ersetzungen |
| `devideo.py` | `<video>` → Poster-Standbilder |
| `switchfont.py` | Suisse Intl → Akzidenz-Grotesk Next |
| `switchlogo.py` | Wortmarke → `brand/logo/supapaint-light.svg` |

Weiter in Gebrauch und deshalb in `tools/`: `html2jsx.py`, `html2md.py`,
`deadbuttons.py`.
