# Auftrag UC-C1 – zwei Kleinigkeiten nach der Gegenprobe von UC-C

Stand: 20.12.2026 · Bezug: Commit a47c2a1 (UC-C), Gegenprobe Abschnitt 20 · Betrifft nur `app.html`, zwei Stellen

## Datenstand

`data/optexte.json` **2d9bd6a9** (liegt auf dem Mac): wie 4c949338 plus `UC_GLIEDERUNG.diagnoseDativ` = `{ "S52.5": "distaler Radiusfraktur", "S72.1": "pertrochantärer Femurfraktur", "S82.81": "Bimalleolarfraktur" }` (Schlüssel = ICD-Kode der Hauptdiagnose ohne Seitenkennzeichen; `_kommentar` daneben). Alle anderen Dateien unverändert (opsteuerung 098b5170, aufklaerung d9328bbb, implantat_zuordnung 959758f0).

## Punkte

1. **`{DIAGNOSE}` gebeugt** (Indikation im UC-Kopiertext, Punkt 1 von UC-C): `UC_GLIEDERUNG.diagnoseDativ[code] || desc`, mit `code` = Kode der Hauptdiagnose ohne das Seitenkennzeichen R/L/B. Heute entsteht „nach Unfall mit Distale Radiusfraktur links“; erwartet „nach Unfall mit distaler Radiusfraktur links“, „… mit pertrochantärer Femurfraktur rechts“; Außenknöchel, Klavikula, Olekranon, Radiuskopf, Humerus und Schenkelhals bleiben wie heute (die ICD-Bezeichnung passt dort).
2. **Selbsttest (22b) bei Daten ohne Stufe B** (Rückfall 2026): Fehlt `UC_GLIEDERUNG` in `optexte.json` ganz, meldet (22b) heute den Fehler „UC_GLIEDERUNG fehlt (optexte.json)“. Gewollt: in diesem Fall (22b) als ein Hinweis „Stufe B nicht in den Daten (optexte.json ohne UC_GLIEDERUNG)“ und keine weiteren (22b)-Treffer; ist `UC_GLIEDERUNG` vorhanden, bleibt alles wie jetzt (Fehler je fehlendem Feld).

Nicht ändern: alles andere. Erwartung: Prüfstand 2027 zeichengleich bis auf die zwei Indikationszeilen; Rückfall 2026 (22b) 1 Hinweis statt 1 Fehler; alle Matrizen unverändert.

Zur Kenntnis, keine Änderung: Die Liste `allgemein` der Aufklärung enthält „Verlust der aktiven und passiven Beweglichkeit des Fußes oder der Zehen“; sie erscheint jetzt auch bei Arm- und Hüfteingriffen. Ob die UC-Gruppen eine eigene Allgemeinliste bekommen, entscheidet der Autor; das wäre ein Datenfeld (`allgemeinUC`) plus drei Zeilen Code, nicht Teil dieses Auftrags.
