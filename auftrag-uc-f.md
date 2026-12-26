# Auftrag UC-F – „Kopieren“ im UC-OP-Bericht ohne Erlösübersicht

Stand: 26.12.2026 · Freigabe des Autors 26.12.2026 · Grundlage: `pruefbericht-einheitlichkeit-2026-12-26.md`, Befund A1 · Betrifft nur `app.html`, OP-Bericht, Sektion UC, Z. 10186 (Stand 2aa3ecb).

## Ausgangslage (2aa3ecb)

Der Kopierknopf unter dem UC-OP-Bericht ruft `obFallbackCopy(ucFullText+ucErloesText)` auf. In der Zwischenablage steht deshalb nach dem Bericht ein Block „ERLÖSÜBERSICHT – …“ mit DRG, Eurobeträgen und Belegungstagen (`ucErloesText`, Z. 8422 ff.). Im Fuß-Pfad kopiert der Knopf nur den Bericht (`obFallbackCopy(fullText)`, Z. 8906). Regel des Autors: keine Erlösaussagen in Brief- und Berichtstexten.

## Änderung

Der Kopierknopf im UC-Pfad kopiert nur noch `ucFullText`.

`ucErloesText` wird danach an keiner Stelle mehr verwendet (einzige Verwendung ist Z. 10186). Der `useMemo`-Block Z. 8422 ff. kann entfallen; `ucErloesData` und die Fallsteuerungskarte bleiben unverändert.

## Nicht ändern

- Anzeige: Fallsteuerungskarte, „Erlösrelevante Kodierhinweise“, Materialzeile, Text des Berichts.
- Fuß-Pfad, Sprechstundenbrief, alle Daten.
- Meldung „📋 Kopiert!“.

## Erwartung

- UC, Innenknöchel, Schrauben: Die Zwischenablage endet mit dem Absatz „Nachbehandlung: … Röntgenkontrolle nach einer und nach sechs Wochen.“ Sie enthält weder „ERLÖSÜBERSICHT“ noch „€“ noch „DRG“.
- Dasselbe für einen Eingriff ohne Hybrid-DRG (zum Beispiel Pilon, winkelstabile Platte) und für Duokopf.
- Die Anzeige des UC-Berichts und der Karte ist zeichengleich mit 2aa3ecb (46 Kombinationen des Auswahlbaums, Referenz `ucbaum2_cbd08_p.json`).
- Fuß-Pfad: Zwischenablage unverändert.
- Selbsttest ohne Fehler; `check_single_source.py` 0 Treffer.
