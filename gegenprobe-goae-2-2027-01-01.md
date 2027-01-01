# Gegenprobe GOÄ 2 (Commit e91140c), 01.01.2027

Geprüft: Clinic `app.html` md5 4d8a72ca (Commit e91140c) gegen den Stand davor (22acfeeb, Commit 5df6ed5), jeweils mit dem Datenstand auf dem Mac (diagnosen 82ba87b3, opmethoden 4b70889e, opsteuerung e497435d, optexte f574edd1). Katalog `goae.json` db83caa1, Testfälle `goae_testfaelle.json` 3dfa6ab4 (62 Fälle). Nicht geprüft ist der spätere Commit fb8d67c („Alter im Kopf“).

## Ergebnis: bestanden

Code: Der Rechner in der App (Z. 1746 bis 2043) ist zeichengleich zur Referenz `goae_rechner.js` Version 2 (6f040e2c). Außerhalb von Rechner, Abschnitt, Einhängepunkt und Selbsttest ist ein Block geändert: Die Liste der Bildgebungs-Regionen (42 Zeilen im Brief) ist in die Funktion `bildRegionen` gewandert, damit der Abschnitt dieselben Bezeichnungen lesen kann. Die 42 Zeilen sind unverändert übernommen.

Unverändert-Garantie gegen den alten Code:

| Prüfung | (a) ohne goae.json | (b) Datei da, Schalter aus | (c) Schalter an |
|---|---|---|---|
| Fuß-Briefe mit Erlösteil 111 | gleich | gleich | gleich |
| UC-Briefe 53 | gleich | gleich | gleich |
| OP-Berichte Fuß 28 | gleich | gleich | gleich |
| UC-OP-Berichte 46 (426 Werte) | nicht gefahren | gleich | nicht gefahren |
| Metallentfernung 26 | nicht gefahren | gleich | gleich, nur Zeile „GOÄ (im Aufbau)“ |
| Erlöskarte Metallentfernung 108 | nicht gefahren | gleich | nicht gefahren |
| Verlaufskontrolle und ZNA 26 | nicht gefahren | gleich | gleich, nur Zeile „GOÄ (im Aufbau)“ |
| Endoprothetik 13 | nicht gefahren | gleich | gleich |
| Stand 2026: Briefe 111, OP-Berichte 28 | nicht gefahren | gleich | nicht gefahren |
| Seitentext und Bildschirmfotos, 7 Ansichten bei 375 und 1400 px | Text gleich, pixelgleich | Text gleich, pixelgleich | entfällt |
| Selbsttest | wie bisher | wie bisher, (24) 0, (25) 0 | entfällt |

Schalter an, alter Katalog f4eca9a8 (die Originaldatei): Der Abschnitt ist für einen gefüllten Fall zeichengleich zum alten Code. Kein Feld „Dauer in Minuten“, kein Teil 4, Begründung als Freitext. Selbsttest (24) und (25) 0.

Gegenprobe des Selbsttests auf einer Kopie: zwei Sollwerte und drei Katalogeinträge verstellt, (24) meldet 4 Treffer, (25) meldet 6.

Funktion mit Schalter an und Katalog db83caa1, alle Erwartungen aus `auftrag-goae-2.md` erfüllt:

- Grundzustand: „Die Beratungsdauer ist nicht eingetragen. …“.
- „Dauer in Minuten“ setzt den Chip (8, 12, 35 Minuten geprüft); ein Chip-Klick ändert das Feld nicht.
- Faktor der Nr. 1 auf 3,5: Chips Zeitaufwand, Fremdbefunde, Vorgeschichte, Verständigung, Eigener Text; „Trägt nicht:“; „In der Akte muss stehen:“; Feld Minuten mit 35 vorbelegt; „Nr. 1: Die Begründung ist unvollständig. Es fehlt: Anlass.“; nach dem Eintrag der fertige Satz in der Karte und im Kopiertext.
- Freitext „Sehr hoher Zeitaufwand“: „Die Begründung nennt keine Tatsache aus dem Fall.“
- Nr. 7: Beleg-Satz. Nr. 800: Lücke bei drei Bereichen im Brief; drei Bereiche vorgewählt mit „aus dem Brief“; Zusatz „Reflexe, Motorik, Sensibilität“; „0 von mindestens 3“ und „2 von mindestens 3“.
- Abgewählte Sonographie, Injektion ohne Ort, Maßnahme nicht im Brief: Sätze wie erwartet.
- Verlaufskontrolle mit Verband und Befund-Baustein: „Keine Auffälligkeit.“ Metallentfernung und ZNA: kein Satz zum Untersuchungsbefund.
- Faktorfeld der Nr. 401 gesperrt; Eingabe 9 bei Nr. 7 wird beim Verlassen auf 3,5 gesetzt.
- Alle Beträge aus Auftrag GOÄ 1 unverändert (99,30 €; 147,30 / 159,47 / 176,80 / 188,97 €; 12,74 €; 46,92 € und 136,82 €; 6,03 € und 21,44 €).
- „Neu“ setzt Minuten, Bereiche und Gründe zurück. 375 px ohne Überlauf. Der Brieftext bleibt bei allen GOÄ-Eingaben gleich.

## Zu den fünf Punkten der Code-Sitzung

1. `dok.neuroBereiche` aus `befState` und `befInputs`, Reihenfolge des Katalogs: richtig und nötig. Der Auftrag nannte nur `befState`; das war mein Fehler.
2. „Keine Auffälligkeit.“ nicht neben dem Grundsatz-Block: einverstanden.
3. Alter Katalog: mit der Originaldatei f4eca9a8 nachgeprüft, siehe oben.
4. `goae_rechner.js` im Root ist Version 1: für die App ohne Wirkung, die Gegenprobe vergleicht den Rechner in `app.html` mit der Referenz. Vorschlag: mit dem Commit zu GOÄ 3 und 4 durch die Fassung aus `auftrag-goae-4/` ersetzen.
5. Selbsttest (16a): Mit den Daten auf dem Mac (optexte f574edd1) steht (16a) am Prüfstand auf 0. Ein Ausblenden ist nicht nötig. Steht bei der Code-Sitzung 3, liest ihr Prüfstand ältere Daten.

## Befunde

1. Mein Wortlaut „Nr. 800: … steht nicht im Brief.“ ist bei mehreren Bereichen grammatisch falsch. Im Katalog zu GOÄ 4 korrigiert: „Nr. 800: Nicht im Brief belegt: …. In der Akte festhalten.“
2. Der Befund „Vegetative Störungen“ (`veg_diff`) belegt den Bereich Vegetativum, stand aber nicht in der Zuordnung. Im Katalog zu GOÄ 4 ergänzt.
3. Auftrag GOÄ 4 sagte, der neue Katalog könne vor dem Code geladen werden. Das stimmt für den Code aus GOÄ 2 nicht: Wegen zweier geänderter Wortlaute meldet der Selbsttest (25) dann Treffer. Die Reihenfolge im Auftrag ist berichtigt (erst Commit, dann Katalog). Der Katalog zu GOÄ 3 (d50899ff) ist davon nicht betroffen.
4. Die Eingabefelder der Begründung sind einzeilig; ein langer Anlass läuft aus dem Feld. Schönheitsfehler.

## Offen

- Gegenprobe des Commits fb8d67c („Alter im Kopf“).
- Bucket: `goae.json` db83caa1 und die vier Datendateien vom 31.12.

Prüfstand: `c5df6` (alt), `ce9114_a`, `ce9114_b`, `ce9114` (alter Katalog), `ce9114_26`; Ergebnisse in `pruefstand/gq/`; Skripte `gq/f1.js`, `gq/f2.js`, `gq/f3.js`, `gq/px.js`, `goae_erw.js`, `gq/erw2b.js`.
