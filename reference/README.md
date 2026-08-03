# reference

Nichts hier wird gebaut oder ausgeliefert. Das ist Beleg­material.

## chunks/

Vier Chunks aus dem ursprünglichen Build der Seite plus die kompilierte CSS.
Sie sind Build-Output, kein Quellcode — Turbopack registriert Module über
buildspezifische IDs, die nur im damaligen Modulgraphen auflösen. Ausführen
lassen sie sich also nicht.

Ihr Wert liegt darin, dass sie der einzige Beleg sind, wie die Interaktivität
funktioniert hat. Wer die Animationen zurückholen will, findet hier die
Vorlagen:

| Datei | was drinsteht |
|---|---|
| `3wftyzc016u3r.js` | Animationen |
| `2rggsqu1d_pie.js` | Hero, Testimonials, `useIntroReveal` |
| `1v6d-03cjakf2.js` | Personen-Karussell auf careers, Datenliste |
| `2oydugapvvbbw.js` | Logo-SVG, Intro-Timing |
| `3bw4267p3jg49.css` | Ausgangsfassung von `app/globals.css` |

Die übrigen elf Chunks waren React- und Next-Runtime, rund 1,5 MB Fremdcode
ohne eigenen Inhalt. Sie wurden entfernt; über `git log` sind sie bei Bedarf
noch erreichbar.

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
| `switchlogo.py` | Wortmarke → `assets/supapaint-light.svg` |

Weiter in Gebrauch und deshalb in `tools/`: `html2jsx.py` und `deadbuttons.py`.
