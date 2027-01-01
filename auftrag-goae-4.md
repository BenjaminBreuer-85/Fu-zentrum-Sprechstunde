# Auftrag GOÄ 4: Rechnungstext zum Kopieren, Begründung frei anpassbar

Stand: 01.01.2027 · Freigabe des Autors 01.01.2027 („Ok“ auf den Vorschlag `vorschlag-goae-4-rechnungstext.md`: Aufbau mit Diagnosezeile und einer Zeile je Posten) · Ergänzt `auftrag-goae-1.md` bis `auftrag-goae-3.md` · Betrifft `app.html` (Zeilenangaben auf md5 22acfeeb, Commit 5df6ed5) und `goae_testfaelle.json` im Repository-Root.

Beilagen der Cowork-Sitzung, im Ordner `auftrag-goae-4/`:

- `goae_rechner.js` (md5 a09c83a5): Rechner Version 4. Er enthält Version 3 vollständig. Neu ist nur die Funktion `goaeRechnungText`; `goaeBerechne` ist unverändert.
- `goae_testfaelle.json` (md5 c7a64ae6): die 70 Fälle aus Auftrag GOÄ 3 und neu die Liste `rechnungen` mit 5 Fällen.
- `data/goae.json` (md5 08d52ad0): wie d50899ff, dazu der Teil `RECHNUNG`, zwei geänderte Wortlaute (Begründung bei Nr. 255 und verwandten: „Zugang erschwert durch {befund}, Ort: {ort}“; Prüftext zu Nr. 800: „Nr. 800: Nicht im Brief belegt: {liste}. In der Akte festhalten.“), der Befund `veg_diff` als Beleg für den Bereich Vegetativum und die Bezeichnung der Nr. 1800 bei der fokussierten Stoßwelle. Nicht Teil des Commits.

Wer die Aufträge GOÄ 2 und 3 noch nicht abgeschlossen hat, nimmt Rechner und Testfälle gleich aus diesem Ordner.

## Vorgabe des Autors

Neben dem Sprechstundenbrief soll ein Rechnungstext entstehen, der kopiert und in eine Briefvorlage eingefügt wird: die Posten, der Steigerungsfaktor, der Betrag je Posten und die Gesamtsumme. Die Begründung für einen höheren Faktor soll vorgeschlagen und dann frei angepasst werden können.

## Grundsatz

- Die Unverändert-Garantie aus Auftrag GOÄ 1 gilt weiter. Der Brieftext ändert sich nie.
- Der Rechnungstext ist nur der Leistungsteil. Anschrift, Rechnungsnummer, Steuerhinweis und Zahlungsziel stehen in der Vorlage des Nutzers.
- Im Code steht kein Wortlaut der Rechnung. Er kommt aus `GOAE.RECHNUNG`. Fehlt dieser Teil im Katalog, gibt es die neue Schaltfläche und das Datumsfeld nicht.
- Der Text enthält keinen Namen und kein Geburtsdatum. Er enthält die Diagnosezeile des Briefes.

## Änderungen

### 1. Rechner

`goaeRechnungText(erg, angaben, G)` aus `goae_rechner.js` unverändert übernehmen, zusammen mit dem übrigen Rechner.

- `erg`: das Ergebnis von `goaeBerechne`.
- `angaben`: `{datum, diagnose}`. `datum` im Format TT.MM.JJJJ.
- Ergebnis: `{text, fehlt, beleg, hinweise}`. `text` ist der Rechnungstext, `hinweise` sind Sätze für die Anzeige neben der Schaltfläche.

### 2. Leistungsdatum, Teil 1 des Abschnitts

Nur wenn `GOAE.RECHNUNG` vorhanden ist. Am Anfang von „1 · Angaben zum Termin“ ein Datumsfeld „Leistungsdatum“, voreingestellt das heutige Datum, Zustand im Abschnitt (fällt bei „Neu“ auf heute zurück).

- Der Wert geht als `angaben.datum` in den Rechnungstext.
- Der vorhandene Kopiertext („GOÄ, Termin vom …“, Z. 1991) nimmt dasselbe Datum statt des heutigen.

### 3. Diagnose aus dem Brief (Einhängepunkt Z. 6903 ff.)

Neues prop `diagnose`: aus dem Brieftext (`fullText`, Z. 4670) die erste Zeile, die mit „Diagnosen: “ oder „Diagnose: “ beginnt, ohne dieses Wort und ohne Punkt am Ende. Gibt es keine solche Zeile (zum Beispiel in der Verlaufskontrolle), ist der Wert leer, und die Zeile „Diagnose:“ entfällt im Rechnungstext. Berechnet hinter dem Riegel `goaeAktiv()`.

### 4. Schaltfläche „Rechnungstext kopieren“, Teil 3 (neben „Kopieren“, Z. 2144 bis 2145)

Nur wenn `GOAE.RECHNUNG` vorhanden ist.

- Zweite Schaltfläche rechts neben „Kopieren“, im selben Stil, Beschriftung „Rechnungstext kopieren“, nach dem Kopieren zwei Sekunden „Kopiert“.
- Sie kopiert `goaeRechnungText(erg, {datum, diagnose}, GOAE).text` auf demselben Weg wie „Kopieren“ (Z. 2002 bis 2010).
- Unter den Schaltflächen stehen, solange vorhanden, die Sätze aus `hinweise` in der Darstellung der Hinweise der Karte („Begründung fehlt bei Nr. …“, der Satz zum Beleg, „Noch keine berechenbare Ziffer.“). Die Schaltfläche kopiert trotzdem.
- Bei 375 px stehen beide Schaltflächen nebeneinander oder untereinander, ohne Überlauf.

### 5. Begründung frei anpassen (ergänzt Auftrag GOÄ 2, Punkt 4)

Ist bei einer Zeile ein Grund aus dem Katalog gewählt und der fertige Satz vorhanden (`z.begruendung` nicht leer), steht neben dem hellen Kasten mit dem Satz ein kleiner Chip „Text bearbeiten“.

- Antippen setzt `begruendungen[nr]` auf den fertigen Satz als Text und wählt damit „Eigener Text“. Das Freitextfeld zeigt den Satz, der Nutzer ändert ihn beliebig.
- Die Chips der Gründe bleiben sichtbar. Wählt der Nutzer wieder einen Grund, gilt wieder das Satzgerüst mit leeren Feldern.

### 6. Selbsttest

- **(24) erweitern**, nur wenn `RECHNUNG` vorhanden ist: Alle Wortlaute, die `goaeRechnungText` liest (`titel`, `datum`, `diagnose`, `zeile`, `zusatz`, `analog`, `analogBezeichnung`, `anzahl`, `begruendung`, `begruendungLeer`, `summe`, `auslage`, `gesamt`, `hinweisFehlt`, `hinweisBeleg`, `hinweisLeer`) sind nicht leere Texte, `belegAb` ist eine Zahl.
- **(25) erweitern:** Hat die Testdatei die Liste `rechnungen` und der Katalog den Teil `RECHNUNG`, rechnet die Prüfung je Eintrag `goaeRechnungText(goaeBerechne(eingabe, G), angaben, G)` und vergleicht `text`, `fehlt` und `hinweise` mit `erwartet`. Ohne `RECHNUNG` im Katalog werden diese Einträge übersprungen.

## Nicht ändern

- Brieftext, Kopieren des Briefes, QR-Code, Erlössimulation, OP-Bericht, alle anderen Datendateien.
- `goaeBerechne` und die bestehende Schaltfläche „Kopieren“ bis auf das Datum.
- Die übrigen Teile des GOÄ-Abschnitts.

## Erwartung

**Unverändert wie in den Aufträgen GOÄ 1 bis 3:** ohne `goae.json`, mit Schalter aus und mit Schalter an sind Brieftext, Kopiertext des Briefes und alle bestehenden Abschnitte zeichengleich zum Stand 22acfeeb; alle Matrizen zeichengleich.

**Schalter an, Katalog ohne `RECHNUNG`:** keine zweite Schaltfläche, kein Datumsfeld, Kopiertext mit dem heutigen Datum wie bisher.

**Schalter an, Katalog 08d52ad0:**

- Haglund / Achillodynie rechts, „Dauer in Minuten“ 40, Untersuchung „vollständig (7)“, Nr. 800 mit Reflexe, Motorik und Sensibilität, ein Score, „3 Organe“ mit den Namen „Achillessehne, Ansatz rechts, Achillessehne, Mittelteil rechts, Plantarfaszie rechts“, Duplex-Zuschlag, Faktor der Nr. 1 auf 3,5 mit Grund „Zeitaufwand“ und Anlass „Zweitmeinung mit Abwägung von Operation und konservativer Behandlung“, Leistungsdatum 04.01.2027. „Rechnungstext kopieren“ ergibt genau:

```
Ärztliche Leistungen nach der Gebührenordnung für Ärzte (GOÄ)
Leistungsdatum: 04.01.2027
Diagnose: Haglund-Exostose mit insertionaler Achillodynie rechts

Nr. 1, Beratung, 3,5fach: 16,32 €
  Begründung: Beratung von 40 Minuten wegen Zweitmeinung mit Abwägung von Operation und konservativer Behandlung
Nr. 7, Vollständige körperliche Untersuchung der Stütz- und Bewegungsorgane, 2,3fach: 21,45 €
Nr. 800, Eingehende neurologische Untersuchung (Reflexe, Motorik, Sensibilität), 2,3fach: 26,14 €
Nr. 75, Ausführlicher schriftlicher Krankheits- und Befundbericht, 2,3fach: 17,43 €
Nr. 857, Orientierende Testuntersuchung (Fragebogen), 1,8fach: 12,17 €
Nr. 410, Ultraschalluntersuchung eines Organs (Achillessehne, Ansatz rechts), 2,3fach: 26,81 €
Nr. 420, Ultraschalluntersuchung weiterer Organe, je Organ (Achillessehne, Mittelteil rechts, Plantarfaszie rechts), 2 x 2,3fach: 21,44 €
Nr. 401, Zuschlag zur Ultraschalluntersuchung bei zusätzlicher Anwendung des Duplex-Verfahrens, 1,0fach: 23,31 €

Summe Gebühren: 165,07 €
Rechnungsbetrag: 165,07 €
```

- Derselbe Fall, Grund der Nr. 1 noch ohne Anlass: Unter den Schaltflächen steht „Begründung fehlt bei Nr. 1.“, im Text steht „  Begründung: ___“.
- „Text bearbeiten“ bei Nr. 1: Das Freitextfeld zeigt den Satz. Nach der Änderung in „… wegen Zweitmeinung nach auswärtiger OP-Empfehlung“ steht dieser Wortlaut im Rechnungstext und im Kopiertext.
- Injektion ins Gelenk mit Ort „oberes Sprunggelenk rechts“, Hyaluronsäure mit Auslage „Hyaluronsäure, 1 Fertigspritze“ 44,95 €, Stoßwelle radial: Zeile „Nr. 302 analog, Radiale Stoßwellentherapie, je Sitzung, entsprechend Nr. 302 (Punktion eines Schulter- oder Hüftgelenks), 2,3fach: 33,52 €“, Zeile „Auslagen nach § 10 GOÄ, Hyaluronsäure, 1 Fertigspritze: 44,95 €“, und unter den Schaltflächen „Eine Auslage liegt über 25,56 €. Der Rechnung einen Beleg beifügen.“
- Verlaufskontrolle: Rechnungstext ohne Zeile „Diagnose:“.
- Leistungsdatum geändert: neues Datum im Rechnungstext und im Kopiertext. „Neu“ setzt es auf heute.
- Der Brieftext ist in allen Schritten zeichengleich.
- Selbsttest (15) bleibt 0, (24) und (25) 0 Treffer mit 70 Fällen und 5 Rechnungstexten.
- Handy, 375 px: Abschnitt ohne Überlauf.

## Reihenfolge

1. `app.html` und `goae_testfaelle.json` zusammen committen und pushen.
2. Der Katalog 08d52ad0 kommt erst danach nach `data/` und in den Bucket. Er gehört zu diesem Commit: Mit dem Code aus Auftrag GOÄ 2 und den Testfällen 3dfa6ab4 meldet der Selbsttest (25) sonst Treffer, weil zwei Wortlaute geändert sind (am Prüfstand belegt mit dem Vorgänger 525ae0b0: ein Treffer bei P23). Umgekehrt meldet (25) nach dem Push Treffer bei P10 und P23, bis der neue Katalog geladen ist.
3. Danach fährt die Cowork-Sitzung die Gegenprobe.
