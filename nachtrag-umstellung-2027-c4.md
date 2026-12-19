# Nachtrag C.4 zur Umstellung 2027: Sprechstundenbrief-Karte entschlacken, keine Empfehlung zur Kontextprozedur

Stand 19.12.2026, Vorgaben des Autors nach Handy-Prüfung von 58c78b9. Zeilen auf app.html 58c78b9. Grundsatz: Die App stellt Konstellationen und Zuordnungen dar; sie empfiehlt nie, eine Kontextprozedur durchzuführen oder einen Fall ihretwegen stationär zu führen. Sätze dieser Art sind zu streichen, auch wenn sie die Hauspraxis beschreiben.

## 1. Patient & Diagnose: Alter und Begleitung in einer Zeile

Z. 4394–4396: Das Feld „BEGLEITUNG (optional)“ aus der eigenen Zeile in die Flex-Zeile neben „ALTER (JAHRE)“ ziehen (Alter schmal wie bisher, Begleitung mit `flex:1`, `minWidth` so, dass es am Handy bei Bedarf umbricht). Bedingung `!kontrolleMode` bleibt. Gleiches Layout im OP-Bericht nur, wenn dort ein Begleitungsfeld existiert (Z. 8087 hat nur Alter; nichts ändern).

## 2. Absatz „Hybrid nur bei: …“ entfernen

Z. 5121–5122 (`HDRG_RAHMEN.join`) aus der Sprechstundenbrief-Erlöskarte streichen. `HDRG_RAHMEN` bleibt in den Daten und für den Selbsttest/die Einstellungen; die Karte zeigt die Bedingungen über die Konstellationen und den Grund-Satz bei Ausschluss.

## 3. Keine Empfehlung zur Kontextprozedur

- Z. 5201: den roten Satz „Ambulant bleibt der Fall nur ohne diese Prozedur in der Hybrid-DRG; ist sie klinisch notwendig, stationäre Führung.“ ersatzlos streichen.
- Z. 5202 (grüner Satz) bleibt als Tatsache, mit der DRG aus C.3: „Wird sie durchgeführt, wird sie beschrieben und kodiert; der Fall gruppiert dann nach I20E.“ Das Wort „Stationär:“ am Anfang entfällt.
- UC-Karte Z. 9077: Überschrift „Kontextprozedur → volle DRG ab 2 Nächten (empfohlen):“ wird „Zuordnung mit Kontextprozedur:“. Der Text darunter bleibt. Die Markierungen „⭐ EMPF. amb.“ / „⭐ EMPF. stat.“ bleiben (Vergleich der Settings, Entscheidung des Autors zu Befund E).
- Bitte einmal über alle drei Karten und die Hinweistexte in `opsteuerung.json`/`optexte.json` nach gleichartigen Formulierungen schauen („stationäre Führung“, „empfohlen“ in Verbindung mit Kontextprozedur oder Spongiosa) und sie in der Vollzugsmeldung nennen; Datentexte ändert Cowork.

## 4. Kürzel „I205“ bleibt

Das Kürzel hinter dem Same-Day-Betrag ist amtlich (Anlage 2b der Vergütungsvereinbarung 2027: I205 = Fallpauschale der I20Q ohne Übernachtung) und bleibt stehen.

Erwartung Prüfstand 2027 (Sprechstundenbrief Chevron + Akin): Zeile Geschlecht/Seite/Alter/Begleitung; Karte ohne „Hybrid nur bei“; Kontextkasten mit 5-854.2c und nur dem Satz „Wird sie durchgeführt … gruppiert dann nach I20E.“; UC Radius distal Überschrift „Zuordnung mit Kontextprozedur:“. Selbsttest 0 Fehler, (21) 299/299; Rückfall 2026: Briefe zeichengleich, Erlöskarten weichen nur um die gestrichenen Sätze ab. Vollzugsmeldung mit Commit und Fundstellenliste aus Punkt 3.

## 5. Ergänzung nach der Gegenprobe von C.3 (066c9a0)

- **Kurzzeile und Spalten im OP-Bericht, wenn die Kontextprozedur schon kodiert ist.** Beim Chevron-Standard (AHL-Transfer 5-854.2c angewählt) und beim Lapidus-Standard (Spongiosa angewählt) lautet die Kurzzeile „… | ohne Kontext: Hybrid — bis 2 Nächte, volle DRG I20F ab 3 Nächten“. Das „—“ entsteht, weil der kodierte Fall selbst keine Hybrid mehr hat. Richtig wäre die Rechnung ohne die kodierte Kontextprozedur: Kodes des Falls minus die Kodes, die `_zweigeBewerten` als Grund nennt (hier 5-854.2c bzw. 5-784.0u), erneut bewerten → „ohne 5-854.2c: Hybrid I20Q 1.531,80 € bis 2 Nächte, volle DRG I20F ab 3 Nächten“ (Lapidus: „ohne 5-784.0u: Hybrid I20N 2.434,22 €, volle DRG I20E“). Beschriftung dann „mit 5-854.2c:“ statt „mit Kontext:“. Bei AKF08-Grund (Spongiosa) ebenso. Gleiches für die Spaltenköpfe der Karte.
- **`erloesText` (Befund 1 der Vollzugsmeldung):** toten Code löschen; `erloesKurzZeile` bleibt die eine Quelle für die Desktop-Vorschau.
- **UC-Kopiertext `ucErloesText` (Befund 3):** dieselben Konstellationen wie die UC-Karte: „mit Kontextprozedur (<kontextOps>): DRG <basis> ab 2 Nächten, 1 Nacht gekürzt | ohne: H-DRG <hdrg> <HO:> ohne / <H:> mit Übernachtung bis 2 Nächte, volle DRG <basis> ab 3 Nächten“, ohne Empfehlungswort.
