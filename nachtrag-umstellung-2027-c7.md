# Nachtrag C.7: Kopfbereich des Sprechstundenbriefs aufräumen (Auftrag an Claude Code, 20.12.2026)

Anlass: Handy-Screenshot des Autors (iPhone, 20.12.2026): „Alter“ steht nicht auf Höhe der übrigen Felder, und die Chips unter „Fachrichtung“ sind uneinheitlich (zwei Vollchips, drei gestrichelte in Orange und Grün, verschiedene Höhen). Nur Darstellung, keine Logik, keine Daten. Fundstellen app.html Commit 940445f, `SprechstundenbriefApp`, Z. 4469–4497. Mock-up der Zielanordnung: `06_UC/c7/mock_kopf_handy.png` und `mock_kopf_desktop.png` (HTML dazu `mock_kopf.html`, nur Vorlage, kein Code zum Übernehmen).

## 1. Patient-Block als Raster

Heute ein `flex-wrap` mit vier Kindern (Geschlecht, Seite, Alter, Begleitung, Z. 4469–4477); am Handy bricht es so, dass Geschlecht allein in Zeile 1 steht und Alter rechts neben Seite rutscht.

Neu: ein Raster mit Klasse `sb-kopf` (Stylesheet im `<style>`-Block der App, neben den `sb-split`-Regeln Z. 104–109):

- Handy (Fensterbreite unter 640 px): zwei Spalten `1fr auto`; Zeile 1 Geschlecht links, Alter rechts; Zeile 2 Seite über beide Spalten; Zeile 3 Begleitung über beide Spalten. `align-items: end`, damit Beschriftungen und Felder auf einer Linie stehen.
- Desktop (ab 640 px): eine Zeile Geschlecht · Seite · Alter · Begleitung (`grid-template-columns: auto auto auto 1fr`), wie seit C.4 gewollt (Alter und Begleitung auf einer Höhe).
- Das Alter-Feld bekommt die Maße der Chips: Höhe 38 px, `border: 2px solid rgba(0,0,0,.1)`, `border-radius: 8`, Schrift 13 px, Breite 84 px, Text zentriert, `margin: 3px` wie `GB`. Das Begleitung-Feld dieselbe Höhe und denselben Rahmen, Breite 100 %.
- Beschriftungen wie bisher (10 px, `#718096`, fett), `marginBottom: 3`.

Im Kontrollmodus (`kontrolleMode`) entfällt Begleitung wie heute; das Raster hat dann nur zwei Zeilen.

## 2. Fachrichtung und Anlass als zwei gleich gestaltete Zeilen

Heute (Z. 4480–4496): Fuß und Endoprothetik mit `GB`, Metallentfernung, Verlaufskontrolle und ZNA mit je eigenem Inline-Stil (gestrichelt, Orange/Grün, 11 px, kleinere Höhe).

Neu:
- Zeile „FACHRICHTUNG“: 🦶 Fuß / Sprunggelenk, 🦿 Endoprothetik, alle mit `GB(aktiv)`. Ein Chip „🩹 Unfallchirurgie“ kommt erst mit Auftrag UC-A; in C.7 nicht einbauen.
- Zeile „ANLASS“ (gleiche Beschriftung wie Fachrichtung, `marginTop: 8`): 🔩 Metallentfernung, 🩺 Verlaufskontrolle, 🚑 ZNA, ebenfalls mit `GB(aktiv)`. Die Sonderfarben (`#E65100`, `#00695C`, gestrichelte Rahmen) entfallen; aktiv ist aktiv wie überall (`#00897B`-Rahmen, helle Füllung). Die Klick-Logik (Z. 4493–4496: `meMode`, `kontrolleMode`, `znaMode`, Rücksetzen der anderen Modi) bleibt unverändert; nur der Stil wechselt.
- Der Fuß-Chip bleibt aktiv, solange kein Anlass läuft, und führt aus jedem Anlass zurück (Kommentar Z. 4484–4487 bleibt gültig).

Der Hinweis unter den Chips bei aktivem Sonder-Flow (Z. 4498 ff.) bleibt.

## 3. OP-Bericht-Generator

Der Kopf des OP-Berichts (Z. 8216–8221: Geschlecht, OP-Seite, Alter in einer Zeile) hat dasselbe Alter-Feld (Z. 8220). Dort nur das Feld angleichen (Höhe, Rahmen, Radius, Breite wie oben); das Layout des OP-Kopfs bleibt.

## Gegenprobe (Cowork)

Prüfstand mit Nachfolger von 940445f: 111 Briefe (`sb_matrix.js`) und 111 Erlöskarten gegen c940445f zeichengleich (nur Darstellung), 30 OP-Berichte gleich, Rückfall 2026 gleich; Screenshots Handybreite 390 px und Desktop 1280 px der Kopfbereiche Sprechstundenbrief und OP-Bericht; Sonder-Flows (ME, Verlaufskontrolle, ZNA) je einmal durchklicken. Selbsttest unverändert.

Vollzugsmeldung bitte mit Commit-Hash; Deployment nur app.html.
