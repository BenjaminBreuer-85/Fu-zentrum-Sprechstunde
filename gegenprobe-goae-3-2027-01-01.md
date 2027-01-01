# Gegenprobe GOÄ 3 (Commit cd59459)

Stand 01.01.2027. Geprüft ist `app.html` md5 c96e3443 (1.091.656 B, Inhalt von HEAD 3de0556) mit `goae_testfaelle.json` ae00bc12. Vergleichsstand ist der Vorgänger fb8d67c (md5 8f6d5608) und für die Matrizen der geprüfte Stand zu GOÄ 2 (e91140c, md5 4d8a72ca). Daten wie auf dem Mac: diagnosen 82ba87b3, opmethoden 4b70889e, opsteuerung e497435d, optexte f574edd1. Katalog: der echte d50899ff aus `auftrag-goae-3`.

Ergebnis: bestanden.

## 1. Was geändert ist

- 17 Änderungsblöcke gegen fb8d67c. Alle liegen in den Zeilen 1745 bis 2455 und 14572 bis 14589. Außerhalb ist keine Zeile berührt.
- Der Rechner in der App (Zeilen 1750 bis 2061) ist zeichengleich zur Referenz Version 3 (md5 1686930e).

## 2. Bleibt die App ohne GOÄ gleich?

| Lage | Prüfung | Ergebnis |
|---|---|---|
| (a) `goae.json` fehlt | Fuß-Briefe 111 mit Erlösteil (112 Werte), UC-Briefe (56), OP-Berichte (28) | 0 Unterschiede |
| (a) | Selbsttest | gleich wie bisher |
| (a) | 14 Ansichten bei 375 und 1400 px gegen fb8d67c | Text gleich, pixelgleich |
| (b) Katalog d50899ff, Schalter aus | Fuß-Briefe (112), UC-Briefe (56), OP-Berichte (28), UC-OP-Berichte (426), Metallentfernung (27), Erlöskarte (108), Verlauf und ZNA (50), Endoprothetik (13) | je 0 Unterschiede |
| (b) | Stand 2026: Fuß-Briefe (112), OP-Berichte (28) | 0 Unterschiede |
| (b) | Selbsttest | gleich; (15) 0, (16a) 0, (24) 0, (25) 0 mit 70 Fällen |
| (b) | 14 Ansichten gegen fb8d67c | Text gleich, pixelgleich |
| (c) Schalter an | Fuß-Briefe (112), UC-Briefe (56), OP-Berichte (28), Metallentfernung (27), Endoprothetik (13) | je 0 Unterschiede |
| (c) | Verlauf und ZNA (54 Werte) | 2 Unterschiede, beide nur im aufgeklappten GOÄ-Abschnitt: neuer Block „Sonographie“ und die Faktorlisten |

Die Matrizen sind gegen den Stand zu GOÄ 2 verglichen. Damit ist für diese Matrizen auch der Commit fb8d67c („Alter im Kopf“) ohne Unterschied. Die eigene Gegenprobe zu fb8d67c steht noch aus.

Negativprobe auf einer Wegwerfkopie: Faktorlisten und `sonoAuswahlMax` verfälscht, ein Testfall verfälscht. (24) meldet 5 Treffer, (25) meldet 4. Die Kopie ist gelöscht.

## 3. Funktion mit Katalog d50899ff, Schalter an

Sonographie:

- ⑤ leer: „keine“ ist gewählt, Chips bis „3 Organe“, keine Zeile 410.
- „3 Organe“ von Hand: 410 mit 26,81 €, 420 zweimal mit 21,44 €, Gesamt 76,40 €. Das Feld „Organe für die Rechnung“ erscheint. Teil 4 meldet „berechnete Organe 3, Strukturen im Brief 0“ und „Benannt sind 0 von 3“. Der Brieftext bleibt zeichengleich.
- Drei Namen eingetragen: erstes Organ steht bei 410, die beiden anderen bei 420. Der Satz „Benannt sind …“ verschwindet.
- ⑤ mit zwei Strukturen: „2 Organe“ ist vorgewählt, Überschrift „Sonographie · aus dem Brief“, Zeile „Im Brief: …“, kein Eintrag in Teil 4.
- Danach „1 Organ“ von Hand: nur 410. Teil 4 meldet „Strukturen im Brief 2, berechnete Organe 1“. Eine dritte Struktur in ⑤ ändert die Wahl nicht.
- ⑤ mit vier Strukturen: Chip „4 Organe“ erscheint und ist gewählt, 420 dreimal mit 32,16 €.
- Beidseits mit einer Struktur: der Brief liefert rechts und links, also zwei Organe. Das war schon in GOÄ 1 so.

Faktor:

- Nr. 1: Auswahlliste 1,0 · 1,8 · 2,3 · 2,6 · 2,8 · 3,0 · 3,3 · 3,5, voreingestellt 2,3. Bei 3,5 stehen 16,32 € und die Gründe.
- Nr. 857: 1,0 · 1,8 · 2,0 · 2,3 · 2,5, voreingestellt 1,8.
- Nr. 401: „1,0“ als Text, keine Auswahl. Im Abschnitt gibt es kein Zahlenfeld mehr.
- „Neu“ setzt Sonographie und Faktoren zurück.

Beträge aus den früheren Aufträgen, alle getroffen:

| Fall | Soll | Ist |
|---|---|---|
| Zweitmeinung (siehe unten), ohne Nr. 34 | 147,30 € | 147,30 € |
| mit Nr. 34 | 176,80 € | 176,80 € |
| mit Nr. 34 und Score | 188,97 € | 188,97 € |
| ohne Nr. 34, mit Score | 159,47 € | 159,47 € |
| Hallux valgus, zwei Strukturen aus ⑤, Score, „ab 10 Min.“, Nr. 7 | 99,30 € | 99,30 € |
| OSG-Arthrose, zwei Injektionen, Hyaluron 89,90 € | 46,92 € und 136,82 € | getroffen |
| Verlaufskontrolle mit Injektion | 12,74 € | 12,74 € |
| Wundkontrolle, Verband aus dem Brief | 6,03 € | 6,03 € |
| danach „Stattdessen Nr. 1 und 5“ | 21,44 € | 21,44 € |

Einstellungen des Zweitmeinungs-Falls, für die Code-Sitzung: Herr, rechts, „Haglund / Achillodynie“, im GOÄ-Abschnitt „ab 20 Min.“, „vollständig (7)“, „Neurologische Untersuchung (800)“, „3 Organe“, „Duplex-Zuschlag (401)“. Für 176,80 € zusätzlich „Voraussetzungen der Nr. 34“. Für 188,97 € zusätzlich ein Score im Brief. Für 159,47 € Nr. 34 wieder abwählen.

375 px: Seitenbreite 375, kein Element über den Rand, sechs Auswahllisten. Bild „GOAE 3 echt 375.png“.

## 4. Neuer Code mit altem Katalog db83caa1

- Oberfläche wie bisher: Sonographie mit den Struktur-Chips „aus dem Brief“, keine Auswahlliste, Zahlenfelder wie vorher.
- Selbsttest: (24) 3 Treffer (drei fehlende Prüftexte), (25) 7 Treffer (Fälle S01 bis S08 ohne S02). Sonst gleich.
- Das ist der Zustand, solange `app.html` aus cd59459 ausgeliefert ist und im Bucket noch db83caa1 liegt. Er endet mit dem Katalog d50899ff.

## 5. Zu den Punkten der Code-Sitzung

1. Katalog: Mit dem echten d50899ff geprüft, nicht mit dem Nachbau 81e1bf78. (24) und (25) stehen auf 0.
2. `goaeStufe` neben `goaeZahl`: einverstanden. Die Kopierliste zeigt weiter „Faktor 1“ beim Zuschlag 401, wie bisher.
3. `goae_rechner.js` im Hauptordner ist noch Version 1 (32eb7f17). Ohne Wirkung auf die App. Vorschlag bleibt: mit dem Commit zu GOÄ 4 durch die Fassung aus `auftrag-goae-4` (a09c83a5) ersetzen.
4. Beilage zu GOÄ 4: `auftrag-goae-4/goae_testfaelle.json` ist jetzt c7a64ae6 (nicht mehr dc682375). Der Auftrag `auftrag-goae-4.md` (633e7fa4) liegt im Hauptordner.
5. (16a): Am Prüfstand mit den Daten vom Mac steht (16a) auf 0. Nicht ausblenden. Zeigt die Code-Sitzung 3, liest ihr Prüfstand andere Daten als `data/` auf dem Mac. Welche, habe ich nicht geprüft.

## 6. Eigene Anmerkungen

- Das Feld „Organe für die Rechnung“ ist einzeilig. Lange Eingaben laufen seitlich weiter. Schönheitsfehler, kein Fehler.
- Im Arbeitsordner auf dem Mac sind `app.html` und `kurzlinks.json` zurzeit ungespeichert geändert (Eintrag „mica“ in `kurzlinks.json`). Das ist nicht Teil dieser Gegenprobe.

## 7. Offen

- Katalog d50899ff nach `data/` und in den Bucket.
- Gegenprobe zu fb8d67c („Alter im Kopf“).
