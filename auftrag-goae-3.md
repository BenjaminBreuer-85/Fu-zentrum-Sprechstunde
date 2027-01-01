# Auftrag GOÄ 3: Sonographie im Abschnitt als Zahl der Organe, Faktor als Auswahl

Stand: 31.12.2026, zweite Fassung. Sie ersetzt die erste Fassung vom selben Tag (Auswahl einzelner Strukturen), die nicht gebaut wurde.

Vorgaben des Autors 31.12.2026: „Ich finde es irritierend, dass Sono nicht unten unter GOÄ steht. Unter Umständen wird das Feld im Tool weiter oben nicht genutzt. Baue es unten ein. Bei den Ziffern unten Drop-down mit 3,5, default bei 2,3.“ Und: „Mache hier nur Sono 1 bis 3 Organe. Es geht ja nur um die Abrechnung.“

Ergänzt `auftrag-goae-1.md` und `auftrag-goae-2.md` · Betrifft `app.html` (Zeilenangaben auf md5 22acfeeb, Commit 5df6ed5) und `goae_testfaelle.json` im Repository-Root.

Beilagen der Cowork-Sitzung, im Ordner `auftrag-goae-3/`:

- `goae_rechner.js` (md5 1686930e): Rechner Version 3. Er enthält Version 2 vollständig und ersetzt sie. Neu ist nur die Eingabe `sonoAnzahl`. Für alle 62 Fälle aus Auftrag GOÄ 2 ist das gesamte Ergebnis zeichengleich zu Version 2.
- `goae_testfaelle.json` (md5 ae00bc12): 70 Fälle. Die ersten 62 sind die aus Auftrag GOÄ 2, dazu S01 bis S08.
- `data/goae.json` (md5 d50899ff): wie db83caa1, dazu `RAHMEN[].stufen`, `REGELN.sonoAuswahlMax` und drei Prüftexte. Nicht Teil des Commits.

Wer Auftrag GOÄ 2 noch nicht abgeschlossen hat, nimmt gleich Rechner und Testfälle aus diesem Auftrag.

## Ausgangslage (22acfeeb)

- Der Block „Sonographie“ im Abschnitt (Z. 2046 bis 2053) erscheint nur, wenn im Abschnitt ⑤ des Briefes Strukturen gesetzt sind. Wer ⑤ nicht ausfüllt, kann im Abschnitt keine Sonographie ansetzen.
- Der Faktor je Zeile ist ein Zahlenfeld (Z. 2113 bis 2116).

## Grundsatz

- Die Unverändert-Garantie aus Auftrag GOÄ 1 gilt weiter. Der GOÄ-Abschnitt schreibt nichts in den Brief. `sonoState`, `sonoExtra`, der Abschnitt ⑤ und der Brieftext bleiben unberührt.
- Die App setzt nie selbst einen Faktor über den Schwellenwert.

## Änderungen

### 1. Rechner ersetzen

Wie in Auftrag GOÄ 2, Punkt 1, mit `goae_rechner.js` aus `auftrag-goae-3/`. Neue Eingabe `sonoAnzahl`: Zahl der berechneten Organe. Ist sie gesetzt, zählt sie; die Namen in `sono` benennen die Organe nur noch für die Rechnung. Ohne `sonoAnzahl` gilt wie bisher die Zahl der Namen.

### 2. Sonographie im Abschnitt, Teil 1 (ersetzt Z. 2046 bis 2053)

Der Block „Sonographie“ steht immer.

- **Chips:** „keine“, „1 Organ“, „2 Organe“ und so weiter bis `REGELN.sonoAuswahlMax` (im Katalog 3). Fehlt der Wert im Katalog, bleibt der Block wie heute.
- **Voreinstellung aus dem Brief:** die Zahl der in ⑤ gesetzten Strukturen, gezählt wie bisher (ohne Strukturen mit dem Merkmal `immer`, bei „Bds.“ je Seite eine), höchstens 1 + `REGELN.sonoWeitereMax`. Solange der Nutzer nichts gewählt hat, läuft die Zahl mit dem Brief mit und die Überschrift trägt „aus dem Brief“. Liegt die Zahl aus dem Brief über `sonoAuswahlMax`, kommt ein Chip mit dieser Zahl dazu („4 Organe“).
- **Wahl von Hand:** Ein Klick auf einen Chip gilt bis „Neu“.
- **Namen:** Sind im Brief Strukturen gesetzt, steht klein darunter „Im Brief: “ und die Liste (Bezeichnung mit Seite, wie bisher). Ist die gewählte Zahl größer als die Zahl dieser Namen, erscheint ein Textfeld „Organe für die Rechnung“ mit dem Platzhalter „z. B. Achillessehne rechts, Plantarfaszie rechts“. Einträge sind durch Komma getrennt.
- **Eingabe an den Rechner:** `sonoAnzahl` ist die gewählte oder abgeleitete Zahl. `sono` sind die Namen aus dem Brief, danach die aus dem Textfeld.
- Die einzelnen Struktur-Chips zum Abwählen aus Auftrag GOÄ 1 entfallen.
- Der Schalter „Duplex-Zuschlag (401)“ bleibt darunter.

`dok.sono` (Auftrag GOÄ 2, Punkt 3) bleibt die Liste der Strukturen aus dem Brief. Der Rechner vergleicht dann Zahlen: mehr im Brief als berechnet steht unter „Im Brief, nicht berechnet“, mehr berechnet als im Brief unter „Berechnet, Beleg prüfen“. Fehlen Namen, erinnert er daran, dass die Rechnung die Organe nennen muss.

### 3. Faktor als Auswahl, Teil 3 (Z. 2113 bis 2116)

Nur wenn der Rahmen der Ziffer (`GOAE.RAHMEN[GOAE.ZIFFERN[z.nr].rahmen]`) eine Liste `stufen` hat. Sonst bleibt das Zahlenfeld wie heute.

- Statt des Zahlenfelds eine Auswahlliste mit den Werten aus `stufen`, angezeigt mit Komma und einer Nachkommastelle („2,3“). Voreinstellung ist der Schwellenwert.
- Die Wahl geht wie bisher als `faktoren[nr]` in die Eingabe.
- Hat `stufen` nur einen Wert (Zuschläge), steht dort der Wert als Text ohne Auswahl.
- Damit entfällt Punkt 6 aus Auftrag GOÄ 2 (gesperrtes Feld, Zurückholen beim Verlassen), soweit die Auswahl greift. Für das Zahlenfeld ohne `stufen` bleibt er.
- Bei 375 px passen „Faktor“, die Auswahl und der Betrag ohne Überlauf in die Zeile.

### 4. Selbsttest

**(24) erweitern**, nur wenn `stufen` vorhanden ist: Die Liste ist aufsteigend ohne Doppelte, beginnt bei mindestens 1, enthält `schwelle` und endet mit `max`. `REGELN.sonoAuswahlMax` ist, wenn vorhanden, eine ganze Zahl von 1 bis 1 + `sonoWeitereMax`.

(25) wie in Auftrag GOÄ 2, mit den 70 Fällen.

## Nicht ändern

- Abschnitt ⑤ „Sonographie“ des Briefes, Brieftext, Kopieren, QR-Code, Erlössimulation, OP-Bericht.
- Alle anderen Datendateien.
- Die übrigen Teile des GOÄ-Abschnitts.

## Erwartung

**Unverändert wie in Auftrag GOÄ 1 und 2:** ohne `goae.json`, mit Schalter aus und mit Schalter an sind Brieftext, Kopiertext des Briefes und alle bestehenden Abschnitte zeichengleich zum Stand 22acfeeb; alle Matrizen zeichengleich.

**Schalter an, Katalog ohne die neuen Werte (f4eca9a8 oder db83caa1):** Sonographie-Block und Zahlenfeld wie heute.

**Schalter an, Katalog d50899ff:**

- Hallux valgus rechts, in ⑤ nichts gesetzt: Block „Sonographie“ mit „keine“ (gewählt), „1 Organ“, „2 Organe“, „3 Organe“. Keine Sonographie-Zeile in der Karte.
- „3 Organe“: Zeile 410 mit 26,81 € und Zeile 420 zweimal mit 21,44 €. Das Textfeld „Organe für die Rechnung“ erscheint. Brieftext und Abschnitt ⑤ sind unverändert. Teil 4 zeigt „Sonographie: berechnete Organe 3, Strukturen im Brief 0. Den übrigen Befund in der Akte festhalten.“ und „Sonographie: Die Rechnung muss die untersuchten Organe nennen. Benannt sind 0 von 3.“
- Textfeld „Großzehengrundgelenk rechts, Sesambeine rechts, Plantarfaszie rechts“: Zusatz der Zeile 410 „Großzehengrundgelenk rechts“, Zusatz der Zeile 420 „Sesambeine rechts, Plantarfaszie rechts“; der Satz „Benannt sind …“ verschwindet.
- Neuer Fall, in ⑤ zwei Strukturen gesetzt, im Abschnitt nichts gewählt: „2 Organe“ ist gewählt, Überschrift mit „aus dem Brief“, darunter „Im Brief: …“. Zeilen 410 und 420 einmal. Kein Eintrag zur Sonographie in Teil 4.
- Danach „1 Organ“ von Hand: nur Zeile 410; Teil 4 zeigt „Sonographie: Strukturen im Brief 2, berechnete Organe 1.“ Eine dritte Struktur in ⑤ ändert die Wahl nicht mehr.
- In ⑤ vier Strukturen gesetzt, nichts von Hand gewählt: zusätzlicher Chip „4 Organe“, gewählt; Zeile 420 dreimal.
- Zweitmeinung aus Auftrag GOÄ 1 über die Chips statt über ⑤ („3 Organe“, Duplex-Zuschlag an): dieselben Beträge 147,30 / 159,47 / 176,80 / 188,97 €.
- Faktor der Nr. 1: Auswahl zeigt „2,3“, Werte 1,0 · 1,8 · 2,3 · 2,6 · 2,8 · 3,0 · 3,3 · 3,5. Wahl „3,5“: Betrag 16,32 €, die Begründung erscheint.
- Nr. 857: Auswahl zeigt „1,8“, Werte 1,0 · 1,8 · 2,0 · 2,3 · 2,5.
- Nr. 401: Text „1,0“ ohne Auswahl.
- Alle übrigen Beträge aus Auftrag GOÄ 1 bleiben: 99,30 €; 12,74 €; 46,92 € und 136,82 €; 6,03 € und 21,44 €.
- „Neu“ setzt Zahl, Textfeld und Faktoren zurück. Selbsttest (15) bleibt 0, (24) und (25) 0 Treffer mit allen 70 Fällen.
- Handy, 375 px: Abschnitt ohne Überlauf.

## Reihenfolge

1. Der Katalog d50899ff kann vor dem Code nach `data/` und in den Bucket: Der Code aus Auftrag GOÄ 1 (22acfeeb) und der aus Auftrag GOÄ 2 (4d8a72ca) laufen damit unverändert (am Prüfstand belegt: Selbsttest ohne Unterschied, (24) und (25) 0 Treffer, Beträge gleich).
2. `app.html` und `goae_testfaelle.json` zusammen committen und pushen.
3. Danach fährt die Cowork-Sitzung die Gegenprobe.
