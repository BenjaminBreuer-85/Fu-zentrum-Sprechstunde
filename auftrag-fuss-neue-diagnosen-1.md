# Auftrag Fuß: Morbus Köhler II (Gauthier-Osteotomie) und Os trigonum (hintere Arthroskopie)

Stand: 30.12.2026 · Freigabe des Autors 30.12.2026 (Wortlaute in `vorschlag-diagnosen-koehler-trigonum.md`, OP-Texte der hinteren Arthroskopie in `vorschlag-neue-eingriffe-1.md` Abschnitt 4, Bauchlage in `vorschlag-neue-eingriffe-2.md`) · Betrifft `app.html` (Stand md5 29c622ef, 1.014.029 Bytes) und `kurzlinks.json`.

Die Diagnosekodes im OP-Bericht (Punkte 3 und 4) hat der Autor am 30.12.2026 bestätigt („Beide so nehmen“).

## Was die Daten bringen (Cowork-Sitzung, nach dem Code, über die Baukette)

- `diagnosen.json`: `morbus_koehler2` (Gruppe Vorfuß) und `os_trigonum` (Gruppe Sprunggelenk).
- `opmethoden.json`: `OPS.gauthier`, `OPS.ask_hinten`; `PATIENT_DIAGNOSE_MAP.morbus_koehler2` = `freiberg_kb`; `OPS_LABELS["5-782.bs"]`.
- `opsteuerung.json`: `OP_STEUERUNG.gauthier` (inhaltsgleich mit `weil`), `OP_STEUERUNG.ask_hinten` (I20N, stationär I20E, Kette I20, `opsStandard` 5-782.bs, implantatfrei).
- `optexte.json`: `T.gauthier`, `T.ask_hinten_trigonum` (mit `{ZUSATZ:ask_hinten_fhl}`), `T.ask_hinten_fhl`, jeweils mit `T_STAND`.

## Befund auf dem Prüfstand (29c622ef mit Prüfdaten)

Der Sprechstundenbrief arbeitet für beide Diagnosen schon heute richtig: Diagnosezeile, Beschwerdesatz, konservative Alternativen, Empfehlungszeile, Risiken, Redressionssatz (nur Gauthier), Fuss-Track-Abschnitt (nur Morbus Köhler II), Erlösteil I20Q bzw. I20N. Es fehlt Folgendes.

## Änderungen

### 1. Brief: Strahlwahl für `gauthier`

- Z. 2583 (Zusatzauswahl): `gauthier` wie `weil` (Titel „Strahl“, mehrfach, MT II bis MT V).
- Z. 2606 und Z. 2610 (leere Listen): `gauthier: []`, `ask_hinten: []`.
- Z. 2746 und Z. 2773: `gauthier` wie `dmmo` und `weil` behandeln. Erwartung mit MT II: „Gauthier-Osteotomie MT II (dorsalextendierende Keilosteotomie des Metatarsaleköpfchens) mit Gelenkdébridement, Fixierung mit Twist-Off-Schraube rechts, befundbezogenes Vorgehen“.
- Überall, wo die Fallsteuerung des Briefes `weil` nach Strahlzahl behandelt (Mengenkode, 5-93b.0 je Strahl), gilt dasselbe für `gauthier`.

### 2. `kurzlinks.json`: neue ID `freiberg`

`"freiberg": {"url": "https://patienten.fuss-track.de/fusstrack.html?op=freiberg_kb&modus=aufklaerung", "titel": "Morbus Köhler-Freiberg (Mittelfußkopf-Osteonekrose)", "art": "diagnose"}`. Nur ergänzen, keine vorhandene ID ändern. Ohne den Eintrag meldet der Selbsttest (6) „PATIENT_DIAGNOSE_MAP.morbus_koehler2 → freiberg_kb“.

### 3. OP-Bericht, Abschnitt Vorfuß: „Gauthier-Osteotomie (Morbus Köhler II)“

- Neue Zeile nach „Weil-Osteotomie (Metatarsale)“ (Z. 9164 bis 9167) mit den Chips MT 2 bis MT 5, eigener Zustand `gauthier` (Liste), in `resetAll()`, in `anzahl` des Abschnitts und in `hasVF` (Z. 7730).
- Sichtbar nur, wenn `T.gauthier` in den Daten vorhanden ist. So kann der Code vor den Daten live gehen.
- Kodes wie Weil: `mtStrahlen` (Z. 7610) zählt `gauthier` mit, daraus der Mengenkode 5-788.52 bis 5-788.55 (Z. 8014); je Gauthier-Strahl ein 5-93b.0 (wie Z. 8017); `strahlenSet` (Z. 8024) ebenso.
- Material wie Weil: `PZ("kleinzehen_weil", "je Osteotomie", n)` auch für die Gauthier-Strahlen (Z. 7836).
- Text wie Z. 8655: „Zuwendung zum Vorfuß, Gauthier-Osteotomie MT 2 und 3.“, neue Zeile, dann `T.gauthier`.
- Übergabe an die Fallsteuerung (Z. 2630): `add("gauthier")` wie `add("weil")`.
- Beidseitiger Vorfußbericht: wie Weil („Rechts:“, „Links:“).
- Bausteinliste (Z. 6524): `{ key: "gauthier", titel: "Gauthier-Osteotomie (Morbus Köhler II)" }`.
- Diagnosekode: Ist nur Gauthier gewählt, Hauptdiagnose M92.7 „Juvenile Osteochondrose des Metatarsus (Morbus Köhler II)“ statt M77.4 (Z. 7910), mit Seitenzusatz wie dort. Sind daneben DMMO oder Weil gewählt, bleibt M77.4 als weitere Diagnose nach der heutigen Regel (Z. 7911).

### 4. OP-Bericht, Abschnitt Oberes Sprunggelenk: „Hintere ASK (Os trigonum)“

- Neuer Chip, Wert `ask_hinten`, in `OSG_FOLGE` (Z. 7024) nach `ask_nano`. Sichtbar nur, wenn `T.ask_hinten_trigonum` vorhanden ist.
- Schalter „+ FHL-Tenolyse“ (eigener Zustand, in `resetAll()`). Er schaltet den Baustein `{ZUSATZ:ask_hinten_fhl}` im Text, über den vorhandenen Mechanismus (Z. 1319 ff., Z. 8967).
- Text: neue Zeile, dann `T.ask_hinten_trigonum`.
- Kode: 5-782.bs. Die Tenolyse hat noch keinen Kode; der Schalter ändert die Kodeliste nicht.
- Lagerung: Beim Wählen des Chips `setLage("bauch")`. Der Lagerungsschalter bleibt bedienbar, Abwählen stellt nichts zurück, „Neu“ setzt wie bisher auf Rückenlage.
- Übergabe an die Fallsteuerung (Z. 2651): `add("ask_hinten")`.
- Bausteinliste: `ask_hinten_trigonum` „Hintere Arthroskopie, Resektion Os trigonum“ und `ask_hinten_fhl` „Hintere Arthroskopie, FHL-Tenolyse“.
- Diagnosekode: M24.87 mit Seitenzusatz, wie bei der ASK OSG (Z. 7914), Bezeichnung „Sonstige Gelenkveränderung OSG (hinteres Impingement, Os trigonum)“.

## Nicht ändern

- Alle vorhandenen Texte, Kodes und Erlöswege, auch Weil und ASK OSG.
- UC-Pfad, Endoprothetik, Metallentfernung, Verlaufskontrolle, ZNA.
- Startseite und übriges Layout.

## Erwartung

Mit den heutigen Daten (ohne die neuen Einträge):

- Keine neuen Chips im OP-Bericht. Alle Matrizen zeichengleich zum Stand 29c622ef: Fuß-Briefe 111, UC-Briefe 53, OP-Berichte Fuß 28, UC-OP-Berichte 46, Metallentfernung 26, Erlöskarte Metallentfernung 108, Verlaufskontrolle und ZNA 26, Endoprothetik 13.
- Selbsttest ohne Fehler und ohne neue Meldung. Stand 2026 ebenso.

Mit den Prüfdaten der Cowork-Sitzung:

- Brief Morbus Köhler II mit Gauthier-Osteotomie und MT II: Empfehlungszeile wie in Punkt 1, Redressionssatz, Code `fuss-track.de/i/freiberg`, Erlösteil I20Q 1.241,18 €; mit „Patient unter 16 Jahre“ I20N.
- Brief Os trigonum mit hinterer ASK: Erlösteil I20N 1.864,72 €, kein QR-Code.
- OP-Bericht Gauthier MT 2: Hauptdiagnose M92.7, Kodes 5-788.52 und 5-93b.0, I20Q; MT 2 und 3: 5-788.53 und zweimal 5-93b.0. Zusammen mit Weil MT 4: Mengenkode aus drei Strahlen.
- OP-Bericht hintere ASK: Lagerung „Bauchlage“, Hauptdiagnose M24.87, Kode 5-782.bs, I20N. Mit „+ FHL-Tenolyse“ erscheint der Baustein vor „Dynamische Kontrolle“.
- Selbsttest: 0 Fehler; die Hinweise (4a) bleiben bei 14; keine Meldung zu `T_STAND` oder Bausteinliste.

## Reihenfolge

Erst `app.html` und `kurzlinks.json` committen und pushen. Danach liefert die Cowork-Sitzung die vier Datendateien über die Baukette, fährt die Gegenprobe und der Autor lädt sie in den Bucket.
