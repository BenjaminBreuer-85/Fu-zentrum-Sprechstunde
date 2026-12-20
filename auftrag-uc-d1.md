# Auftrag UC-D1 – UC-OP-Bericht ohne `UC_AUSWAHL` (Rückfall), Selbsttest-Hinweis, Hinweiszeile

Stand: 20.12.2026 · Anlass: Gegenprobe UC-D (c3e2ca3), Abschnitt 23 in `gegenprobe-2026-12-18-etappe-c.md` · Bezug: Commit c3e2ca3 · Betrifft nur `app.html`, UC-Block des OP-Berichts und Selbsttest (22d); keine Datenänderung

## Befund

Mit Daten ohne `UC_AUSWAHL` zeigt der OP-Bericht im UC-Modul keine einzige Fraktur: `(((ucAuswahl()||{}).regionen)||[]).map(…)` liefert nichts, es bleiben nur „Sehnen“, „Metallentfernung“ und der Satz „Eingriff oben auswählen …“. Das betrifft

- den 2026-Rückfall (`ABRECHNUNGSJAHR = 2026` mit den 2026-Daten: `UC_EINGRIFFE` mit 21 Einträgen, kein `UC_AUSWAHL`) – bis 80b2bdf standen dort sechs Abschnitte mit 21 Chips;
- jeden Zeitraum, in dem der Code schon neu und der Bucket noch alt ist.

Der Selbsttest meldet das nicht: (22d) steht in beiden Fällen auf 0. Der Sprechstundenbrief ist nicht betroffen – er fällt ohne `UC_AUSWAHL` richtig auf die Methoden-Chips zurück.

## Punkte

1. **Rückfall im OP-Bericht:** Fehlt `UC_AUSWAHL` und ist `UC_EINGRIFFE` nicht leer, zeigt der UC-Block die bisherige Chip-Ansicht (Stand 80b2bdf: sechs Abschnitte „Distaler Radius“, „OSG / Fibula distal“, „Proximales Femur“, „Ellenbogen“, „Klavikula“, „Humerus“, darin je Schlüssel ein Chip mit `UC_EINGRIFFE[key].l`; Klick setzt `ucOp` wie bisher; Olekranon-Varianten nur, wenn der Eintrag `varianten` hat). Mit `UC_AUSWAHL` bleibt alles wie in c3e2ca3.
2. **Selbsttest (22d):** Fehlt `UC_AUSWAHL` und ist `UC_EINGRIFFE` nicht leer → Hinweis (kein Fehler) „Auswahlbaum nicht in den Daten (optexte.json ohne UC_AUSWAHL)“, nach dem Muster von (22b).
3. **Hinweiszeile unter der Auswahl** (Z. 10043 in c3e2ca3): „Verfügbar: Klavikula · Radius distal · Radius proximal · Olekranon · Fibula distal · Ellenbogen komplex — jeweils einfach/Mehrfragment × Schraube/Platte/winkelstab. Platte“ stimmt nicht mehr (Hüfte und Humerus fehlen, „Ellenbogen komplex“ gibt es nicht). Mit `UC_AUSWAHL`: „Verfügbar: “ + die Labels aller Frakturen ohne `konservativ` in der Reihenfolge der Regionen, mit „ · “ verbunden, aus den Daten. Ohne `UC_AUSWAHL`: Zeile weglassen.

Nicht ändern: Auswahlbaum, Matrixauflösung, Brief, Texte, Daten.

## Erwartete Ergebnisse (Prüfstand)

- 2027 mit den UC-D-Daten: alles zeichengleich mit c3e2ca3 (26 Kombinationen, 34 Briefe, Fuß-Matrizen); Hinweiszeile „Verfügbar: Außenknöchelfraktur · Distale Radiusfraktur · Olekranonfraktur · Radiusköpfchenfraktur · Klavikulafraktur · Proximale Humerusfraktur · Humerusschaftfraktur · Schenkelhalsfraktur · Pertrochantäre Femurfraktur“.
- 2026-Rückfall: UC-Block mit sechs Abschnitten und 21 Chips wie in 80b2bdf, die 21 UC-Berichte zeichengleich mit 80b2bdf (2026); Selbsttest (22d) „1 · Hinweis“.
- Selbsttest 2027 unverändert: 0 Fehler, (22d) 0.

Vollzugsmeldung bitte mit Commit und Diff-Umfang.
