# Auftrag UC-G – UC-OP-Bericht ohne Abschnitt „Nachbehandlung:“

Stand: 26.12.2026 · Entscheidung des Autors 26.12.2026 („im OP-Bericht keine Nachbehandlung, diese wird an anderer Stelle festgelegt“) · Grundlage: `pruefbericht-einheitlichkeit-2026-12-26.md`, Befund A4 · Betrifft nur `app.html`, OP-Bericht, Sektion UC (Stand b94ccc9).

## Ausgangslage (b94ccc9)

Der UC-OP-Bericht endet mit dem Abschnitt „Nachbehandlung:“ (Z. 8376–8384): Text aus `UC_EINGRIFFE[k].nachbehandlung`, ergänzt um `UC_TOGGLES[id].nachbehandlung` der aktiven Zusätze (derzeit nur `syndesmose`). Der Fuß-OP-Bericht hat keinen solchen Abschnitt. Der Selbsttest meldet in (22b) Einträge „ohne nachbehandlung“ (Z. 13033).

## Änderung

1. Der Block Z. 8376–8384 entfällt. Der UC-OP-Bericht endet mit dem Verband-Absatz (und, falls gewählt, dem Absatz zum Entlassgespräch).
2. Die Selbsttest-Zeile `if (!e.nachbehandlung) p22b.push(k + " ohne nachbehandlung");` entfällt.
3. Der Kommentar Z. 8307 wird angepasst.

## Nicht ändern

- Daten: `optexte.json` bleibt unverändert. Die Felder `nachbehandlung` (43 Eingriffe, Zusatz `syndesmose`) bleiben vorerst stehen und werden vom OP-Bericht nicht mehr gelesen. Bitte in der Rückmeldung nennen, ob sie noch an anderer Stelle gelesen werden.
- Einleitungssatz des UC-Berichts („… die Risiken und die Nachbehandlung wurde aufgeklärt …“) und der Absatz zum Entlassgespräch: unverändert.
- Fuß-Pfad, Sprechstundenbrief, Fallsteuerungskarte, Fußzeile der Karte („… bei Nachbehandlung im KH …“).

## Erwartung

- UC, alle 46 Kombinationen des Auswahlbaums (Referenz `ucbaum2_cb94c.json`): Der Berichtstext ist zeichengleich bis auf den entfallenen Schluss ab „\n\nNachbehandlung:\n“. ICD, Karte, Kodes, Material und Verband-Chips unverändert.
- Außenknöchel mit Zusatz „Stellschraube Syndesmose“: kein Nachbehandlungssatz der Stellschraube mehr; der Zusatzabsatz im OP-Text und die Kodes bleiben.
- Mit „Entlassgespräch amb.“: Der Absatz zum Entlassgespräch folgt direkt auf den Verband-Absatz.
- Zwischenablage: endet mit dem Verband-Absatz bzw. dem Entlassgespräch.
- Fuß-Berichte (28 Fälle), Fuß-, UC- und Endo-Briefe zeichengleich.
- Selbsttest ohne Fehler, (22b) ohne neue Meldung.
