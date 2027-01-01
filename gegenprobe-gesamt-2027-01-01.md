# Gesamt-Gegenprobe: MICA, Alter im Kopf, GOÄ 1 bis 4 (Commit 09eeeeb)

Stand 01.01.2027. Geprüft ist `app.html` md5 780ee269 (1.101.863 B, HEAD 09eeeeb) mit `goae_testfaelle.json` c7a64ae6 und `kurzlinks.json` ea10fe15.

Fachdaten wie jetzt auf dem Mac: diagnosen 655ac166, opmethoden b45d04af, opsteuerung 30ae25a0, optexte 71806b10, aufklaerung d8aac837.
GOÄ-Katalog: Zielstand 08d52ad0 (GOÄ 4). Zusätzlich geprüft mit d50899ff (liegt heute in `data`), db83caa1 (GOÄ 2), f4eca9a8 (GOÄ 1) und ohne Datei.

Vergleichsstand für die Matrizen ist die Gegenprobe MICA (1980ac6, md5 91f3aad2). Die Kette der Gegenproben reicht damit lückenlos zurück bis vor GOÄ 1.

Ergebnis: bestanden. Offen bleiben der Befund zum „RESET“ der Sektion Vorfuß (unverändert) und ein Hinweis zu den Organnamen (Abschnitt 6).

## 1. Was der Commit 09eeeeb ändert

- 14 Änderungsblöcke gegen 1980ac6. Sie liegen im GOÄ-Rechner und im GOÄ-Abschnitt (Z. 1749 bis 2591), am Einhängepunkt im Brief (Z. 7448 bis 7462: Diagnosezeile für den Rechnungstext, neues prop `diagnose`) und im Selbsttest (Z. 14707 bis 14760).
- Der Rechner in der App (Z. 1750 bis 2095) ist zeichengleich zur Referenz Version 4 (md5 a09c83a5).
- MICA-Stellen, Altersauswahl, Brieftext und OP-Bericht sind nicht berührt.

## 2. Bleibt die App ohne GOÄ gleich?

| Lage | Prüfung | Ergebnis |
|---|---|---|
| (a) `goae.json` fehlt | Fuß-Briefe 111 mit Erlösteil (112 Werte), UC-Briefe (56), OP-Berichte (28) | 0 Unterschiede |
| (a) | Selbsttest | wie beim Vorgänger ohne Datei; (16a) jetzt 0, weil die MICA-Texte geladen sind |
| (a) | 14 Ansichten bei 375 und 1400 px gegen den Vorgänger ohne Datei | einziger Unterschied ist der Knopf „MICA“ bei Hallux valgus, er kommt aus den neuen Fachdaten |
| (b) Katalog 08d52ad0, Schalter aus | Fuß-Briefe (112), UC-Briefe (56), OP-Berichte (28), UC-OP-Berichte (426), Metallentfernung (27), Erlöskarte (108), Verlauf und ZNA (50), Endoprothetik (13) | je 0 Unterschiede |
| (b) | Stand 2026: Fuß-Briefe (112), OP-Berichte (28) | 0 Unterschiede |
| (b) | mit den Fachdaten vor MICA: Fuß-Briefe (112) | 0 Unterschiede |
| (b) | 14 Ansichten | Text gleich, pixelgleich |
| (c) Schalter an | Fuß-Briefe (112), UC-Briefe (56), OP-Berichte (28), Metallentfernung (27), Endoprothetik (13) | je 0 Unterschiede |
| (c) | Verlauf und ZNA (54 Werte) | 2 Unterschiede, beide nur im aufgeklappten GOÄ-Abschnitt: „Leistungsdatum“ und „Rechnungstext kopieren“ |

## 3. Selbsttest je Katalog

| Katalog | (24) | (25) | sonst |
|---|---|---|---|
| 08d52ad0 (Ziel) | 0 | 0, mit 70 Fällen und 5 Rechnungstexten | zeichengleich zur Gegenprobe MICA; (6), (13), (14), (15), (16), (16a), (23) je 0 |
| d50899ff (heute in `data`) | 0 | 2: P10 und P23 (die zwei geänderten Wortlaute) | gleich |
| db83caa1 (GOÄ 2) | 3 | 9 | gleich |
| f4eca9a8 (GOÄ 1) | 0 | 0 | gleich |

Negativprobe auf einer Wegwerfkopie (Titel geleert, `belegAb` als Text, ein Hinweis entfernt, ein erwarteter Rechnungstext verfälscht): (24) meldet 3, (25) meldet 7. Die Kopie ist gelöscht.

## 4. GOÄ, Funktion mit Katalog 08d52ad0, Schalter an

GOÄ 4:

- „Leistungsdatum“ steht am Anfang von Teil 1, voreingestellt auf heute (01.01.2027).
- Fall aus dem Auftrag (Haglund, 40 Minuten, Nr. 7, Nr. 800 mit drei Bereichen, Score, 3 Organe, Duplex, Nr. 1 auf 3,5 mit Grund „Zeitaufwand“, Datum 04.01.2027): „Rechnungstext kopieren“ liefert den Text des Auftrags Zeichen für Zeichen, Summe 165,07 €. Einzige Abweichung von meinem Auftragstext: die Organnamen, siehe Abschnitt 6.
- Grund ohne Anlass: unter den Schaltflächen „Begründung fehlt bei Nr. 1.“, im Text „  Begründung: ___“.
- „Text bearbeiten“: Das Freitextfeld zeigt den fertigen Satz, die Chips der Gründe bleiben. Der geänderte Wortlaut steht im Rechnungstext und im Kopiertext. Wird wieder ein Grund gewählt, gilt das Satzgerüst mit leeren Feldern.
- Kopiertext: „GOÄ, Termin vom 04.01.2027“.
- Injektion, Hyaluronsäure mit Auslage 44,95 €, radiale Stoßwelle: Zeile „Nr. 302 analog, Radiale Stoßwellentherapie, je Sitzung, entsprechend Nr. 302 (Punktion eines Schulter- oder Hüftgelenks), 2,3fach: 33,52 €“, Zeile „Auslagen nach § 10 GOÄ, Hyaluronsäure, 1 Fertigspritze: 44,95 €“, Hinweis zum Beleg über 25,56 €.
- Verlaufskontrolle: Rechnungstext ohne Zeile „Diagnose:“.
- „Neu“ setzt das Datum auf heute.
- Brieftext in allen Schritten zeichengleich.
- 375 px: Seitenbreite 375, kein Element über den Rand. Bild „GOAE 4 echt 375.png“.
- Katalog ohne `RECHNUNG` (d50899ff): keine zweite Schaltfläche, kein Datumsfeld, Kopiertext mit dem heutigen Datum wie bisher.

GOÄ 3, erneut gefahren: Sonographie „keine“ bis „3 Organe“, Vorwahl aus dem Brief, „4 Organe“ bei vier Strukturen, Wahl von Hand bleibt, Namen verteilt auf 410 und 420, Faktorlisten (2,3 voreingestellt bis 3,5; Score 1,8 bis 2,5; Duplex „1,0“ ohne Auswahl), „Neu“ setzt zurück. Alles wie in der Gegenprobe GOÄ 3.

GOÄ 2, erneut gefahren: „Dauer in Minuten“ setzt den Chip (8, 12, 35), Chip-Klick ändert das Feld nicht. Gründe-Chips über 2,3, „Es fehlt: Anlass“, fertiger Satz. „nennt keine Tatsache“ bei leerem Freitext. Beleg-Hinweis zu Nr. 7. Nr. 800: Hinweis bei Befunden im Brief, Vorwahl der drei Bereiche, „2 von mindestens 3“, neuer Wortlaut „Nr. 800: Nicht im Brief belegt: Reflexe, Sensibilität, Koordination. In der Akte festhalten.“ Injektion ohne Ort, Maßnahme nicht im Brief, Verlaufskontrolle „Keine Auffälligkeit.“, Metallentfernung und ZNA ohne Befundsatz.

GOÄ 1, erneut gefahren, alle Beträge getroffen: 147,30 €, 176,80 €, 188,97 €, 159,47 €, 99,30 €, 46,92 € und 136,82 €, 12,74 €, 6,03 €, 21,44 €. Mit dem Katalog f4eca9a8 ist der Text des Abschnitts zeichengleich zum Stand nach GOÄ 1 (1.993 Zeichen).

## 5. MICA und Alter im Kopf auf dem heutigen Stand

Alle Prüfungen aus `gegenprobe-mica-alter-2027-01-01.md` erneut gefahren, Ergebnisse unverändert:

- MICA im Brief: fünf Zeilen Unterschied zu „Chevron + Akin“, I20Q 1.241,18 €, mit DMMO oder „unter 16 Jahre“ I20N 1.864,72 €, Kurzadresse `fuss-track.de/i/mica`.
- MICA im OP-Bericht: Akin an, Release aus, Blutsperre aus. Absätze wörtlich und in der richtigen Reihenfolge, Kodes in allen vier Fassungen, „Bds.“, „Neu“, Wechsel der Blutsperre.
- Alter im Kopf: Feld nach Wahl der OP-Methode, Voreinstellung „16 Jahre oder älter“, derselbe Zustand wie der Schalter im Erlösteil, Brieftext unverändert, kein Feld bei Verlaufskontrolle, ZNA und im Stand 2026.

Neu nachgestellt (in der letzten Gegenprobe offen):

- Brief der Metallentfernung (Metatarsale und Tibia distal, Schraube): Das Feld erscheint zusammen mit dem Erlösteil, also nach der Wahl „kein Zusatzeingriff“. „unter 16 Jahre“ setzt den Schalter im Erlösteil.
- UC-Brief, Außenknöchelfraktur mit Platte (Kette I13): kein Feld und kein Schalter im Erlösteil. Beides stimmt überein.

## 6. Befunde und Hinweise

1. **Organnamen mit Komma.** Das Feld „Organe für die Rechnung“ trennt die Namen am Komma. Mein Beispiel im Auftrag GOÄ 4 („Achillessehne, Ansatz rechts, …“) enthält Kommas im Namen und lässt sich so nicht eingeben: Aus drei Namen werden fünf. Ohne Komma im Namen („Achillessehne Ansatz rechts, Achillessehne Mittelteil rechts, Plantarfaszie rechts“) stimmt der Text genau. Fehler in meinem Auftragsbeispiel, kein Fehler im Code.
2. **„RESET“ der Sektion Vorfuß nach MICA** lässt die Blutsperre aus. Unverändert, der Nachauftrag steht aus.
3. **Leistungsdatum** ist ein freies Textfeld ohne Prüfung. Was dort steht, geht so in den Rechnungstext.
4. **`goae_rechner.js` im Hauptordner** ist weiter Version 1 (32eb7f17). Ohne Wirkung auf die App.
5. **Heutiger Stand auf dem Mac:** In `data` liegt der Katalog d50899ff. Damit gibt es die neue Schaltfläche noch nicht, und der Selbsttest meldet (25) 2 Treffer. Beides endet mit dem Katalog 08d52ad0.

## 7. Offen

- Katalog 08d52ad0 nach `data/` und in den Bucket.
- Nachauftrag zur Blutsperre beim „RESET“.
- Prüfung des Katalogs durch eine Abrechnungsstelle. Ich bin kein Jurist.
