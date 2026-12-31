# Gegenprobe GOÄ 1 (Commit 971955c), 31.12.2026

Geprüft: Clinic `app.html` md5 27d5760d (Commit 971955c) gegen den Stand davor (6ded1a43, Commit d62a31f), jeweils mit dem aktuellen Datenstand (diagnosen 82ba87b3, opmethoden 4b70889e, opsteuerung e497435d, optexte f574edd1). Katalog `goae.json` f4eca9a8, Testfälle `goae_testfaelle.json` 7f0b8d47.

## Ergebnis: bestanden

Code: 3 bestehende Zeilen geändert (alle im Ladeweg), 587 neue Zeilen. Der Rechner in der App ist zeichengleich zur Referenz `goae_rechner.js`.

Unverändert-Garantie, drei Lagen gegen den alten Code:

| Prüfung | (a) ohne goae.json | (b) Datei da, Schalter aus | (c) Schalter an |
|---|---|---|---|
| Fuß-Briefe 111 | gleich | gleich | gleich |
| Fuß-Briefe mit Erlösteil 111 | nicht gefahren | gleich | gleich |
| UC-Briefe 53 | gleich | gleich | gleich |
| OP-Berichte Fuß 28 | gleich | gleich | gleich |
| UC-OP-Berichte 46 (426 Werte) | nicht gefahren | gleich | nicht gefahren |
| Metallentfernung 26 | nicht gefahren | gleich | gleich, nur Zeile „GOÄ (im Aufbau)“ in der Eingabeseite |
| Erlöskarte Metallentfernung 108 | nicht gefahren | gleich | nicht gefahren |
| Verlaufskontrolle und ZNA 26 | nicht gefahren | gleich | gleich, nur Zeile „GOÄ (im Aufbau)“ |
| Endoprothetik 13 | nicht gefahren | gleich | gleich |
| Stand 2026: Briefe 111, OP-Berichte 28 | nicht gefahren | gleich | nicht gefahren |
| Seitentext und Bildschirmfotos (Start, Einstellungen, Brief leer, Brief Hallux, Abschluss, Verlauf, OP-Bericht; 375 und 1400 px) | Text gleich, pixelgleich | Text gleich, pixelgleich; Einstellungen nur Kasten „Abrechnung“ dazu, Rest um die Kastenhöhe verschoben | entfällt |
| Selbsttest | wie bisher, goae.json „fehlt, optional“ | wie bisher, (24) 0, (25) 0 | entfällt |

Gegenprobe des Selbsttests: ein Sollwert um 1 Cent verstellt, (25) meldet 1 Treffer. Datei danach zurückgesetzt.

Funktion mit Schalter an, alle Erwartungen aus `auftrag-goae-1.md` erfüllt: 99,30 €; Zweitmeinung 147,30 / 159,47 / 176,80 / 188,97 €; Verlaufskontrolle mit Injektion 12,74 €; zwei Injektionen mit Hyaluron 46,92 € Gebühren, 136,82 € gesamt; Verband aus dem Brief 6,03 €, nach Wahl 21,44 €; Faktor 3,5 mit Begründungsfeld und Hinweis; Kopiertext; „Neu“ setzt zurück; 375 px ohne Überlauf; Schalter speichert „an“/„aus“ und bleibt nach Neuladen. Brieftext bleibt bei allen GOÄ-Eingaben gleich.

## Befunde

1. Ohne `goae.json` entsteht bei jedem Start ein fehlgeschlagener Abruf der Datei (lokal 404). Sichtbar nur in der Entwicklerkonsole, in der App nicht. Verschwindet, sobald die Datei im Bucket liegt. Der Bucket-Weg ist nur am Code gelesen (Fehler wird abgefangen), nicht am Prüfstand gefahren.
2. Das Faktorfeld beim Zuschlag 401 lässt eine Eingabe zu. Gerechnet wird weiter mit 1,0, mit Hinweis „Faktor auf den Höchstsatz 1 begrenzt“. Ebenso bei Eingaben über 3,5. Der Auftrag sagte „nicht änderbar“. Schönheitsfehler.
3. Auf dem Mac ist `app.html` gegenüber dem Commit um ein Wort geändert und nicht committet (Platzhalter „Betrag (€)“ zu „Betrag“, md5 22acfeeb). Geprüft ist der committete Stand.

## Offen

- `data/goae.json` liegt noch nicht auf dem Mac und nicht im Bucket. Erst danach erscheint der Schalter.
- Auftrag GOÄ 2 (drei Prüfungen, Begründungskatalog), Sätze im Brief für gewählte Maßnahmen, Honorarvereinbarung § 2: noch nicht entschieden.

Prüfstand: `c9719` (ohne Datei), `c9719_g` (mit Datei), `c9719_26` (Stand 2026); Ergebnisse in `pruefstand/gp/`; Skripte `goae_fkt.js`, `goae_fkt2.js`, `goae_erw.js`, `goae_erw2.js`, `gp/px.js`.
