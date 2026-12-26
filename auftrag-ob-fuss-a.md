# Auftrag OB-Fuß-A – Gruppe „Frakturen (Fuß)“ entfällt, Verweis auf die Sektion UC

Stand: 26.12.2026 · Freigabe des Autors 26.12.2026 · Grundlage: `pruefbericht-einheitlichkeit-2026-12-26.md`, Befund A2 · Betrifft nur `app.html`, OP-Bericht, Sektion Fuß / Sprunggelenk (Stand 2aa3ecb).

## Ausgangslage (2aa3ecb)

Unter ③ OP-Durchführung führt der Fuß-Pfad die Gruppe „Frakturen (Fuß)“ mit den Chips „Weber B einfach (WSP)“ und „Weber B/C Mehrfragment“ sowie dem Schalter „+ Syndesmose“ (Z. 9325–9335, Zustände `fxOp`, `fxSyndes`). Dieselben Eingriffe stehen vollständig in der Sektion UC unter Außenknöchelfraktur. Der Fuß-Pfad weicht davon ab:

- Er zeigt je Chip zwei Kodes, die Alternativen sind (Z. 7959: 5-793.3r und 5-793.kr bzw. 5-794.2r und 5-794.kr).
- Er kann Platte und winkelstabile Platte nicht trennen; bei der Mehrfragmentfraktur zeigt er immer I13N, die UC für die winkelstabile Platte I13M.
- Er schreibt die elektive Einleitung des Fußes („wünscht keine Durchführung weiterer konservativer Maßnahmen“), den Vorfuß-Rahmen der Lagerung und keine Nachbehandlung.

## Änderung

1. Die Chips „Weber B einfach (WSP)“ und „Weber B/C Mehrfragment“ und der Schalter „+ Syndesmose“ entfallen im Fuß-Pfad.
2. Die Gruppe bleibt als Zeile sichtbar, heißt „Frakturen“ und enthält statt der Chips einen Verweis:

   > Frakturen des Sprunggelenks und des Fußes stehen in der Sektion UC unter „Sprunggelenk und Fuß“.

   Darunter ein Knopf „Zur Sektion UC“, der `sektion` auf `"uc"` stellt. Geschlecht, Seite und Alter bleiben erhalten.
3. Alles, was im Fuß-Pfad nur an `fxOp`/`fxSyndes` hängt, entfällt mit (Zustände, ICD-Zeilen Z. 7807–7809, Kodes Z. 7959–7963, Textblock Z. 8799–8808, Kandidat `fx` Z. 8007, Zähler `hasFX`, Einträge in `OB_LABEL` und der Zuordnung Z. 2534–2552 und 2628–2630), soweit es danach keinen Aufrufer mehr hat.

## Nicht ändern

- Sektion UC, einschließlich der Bausteine `fraktur_fibula_einf` und `fraktur_fibula_schr`, die die UC über `UC_TEXT_MAP` weiter nutzt.
- Daten: `opsteuerung.json` (Einträge `fraktur_fibula_einfach` und `fraktur_fibula_mehrfragment` bleiben vorerst stehen; ob sie danach noch gelesen werden, bitte in der Rückmeldung nennen), `optexte.json`, Merkblatt `fibula_distal`.
- Sprechstundenbrief, Baustein-Index für eigene Textbausteine (Titel der Zeile `fraktur_fibula_einf` bitte auf „Fibula distal (Platte, winkelstabile Platte)“ ändern, weil es „Weber B einfach (WSP)“ als Chip nicht mehr gibt).

## Erwartung

- Fuß-Pfad: Unter ③ steht die Zeile „Frakturen“ mit dem Verweis und dem Knopf; es gibt keinen Chip „Weber B …“ mehr. Der Knopf öffnet die Sektion UC.
- Alle übrigen Fuß-Berichte zeichengleich (Referenz `ob_cbd08.json`: 28 von 30 Fällen; die zwei Fälle „Frakturen (Fuß)“ entfallen).
- UC: 46 Kombinationen zeichengleich, darunter die sechs Außenknöchel-Varianten.
- Fuß-Briefe, UC-Briefe, Erlöskarten zeichengleich.
- Selbsttest ohne Fehler; falls eine Prüfung die entfernten Einträge erwartet, in der Rückmeldung nennen.
