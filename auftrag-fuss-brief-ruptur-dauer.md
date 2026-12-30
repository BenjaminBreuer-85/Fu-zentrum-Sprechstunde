# Auftrag Fuß-Brief – Dauer seit der Ruptur bei frischer Achillessehnenruptur

Stand: 29.12.2026 · Freigabe des Autors 29.12.2026 („bei der frischen Ruptur sollte die Dauer seit Ruptur angegeben werden, elektiv ist ja korrekt“) · Grundlage: `vorschlag-achilles-esska-1.md`, Abschnitt „Brief der Clinic bei frischer Ruptur“, und `abgleich-esska-afas-achilles-2026.md`, Befund W4 · Betrifft `app.html`, Sprechstundenbrief, Fuß-Pfad (Stand md5 b0a8734a, 1.011.314 Bytes).

## Ausgangslage (b0a8734a)

Der Sprechstundenbrief zur Diagnose `achillesruptur` („frische Achillessehnenruptur“) enthält den allgemeinen Beschwerdesatz aus Z. 4622:

> Es wurden Beschwerden im Bereich der Achillessehne seit ___ Monaten beklagt.

Die Einheit der Dauer (Z. 6050) lässt sich nur zwischen „Wochen“, „Monaten“ und „Jahren“ wählen, voreingestellt ist „Monaten“ (Z. 3129, Rücksetzen in Z. 5038). Bei einer frischen Ruptur zählt die Zeit seit dem Riss in Tagen; der europäische Konsensus von ESSKA und AFAS (2026) unterscheidet akut (bis 3 Tage), subakut (3 bis 28 Tage) und chronisch (über 28 Tage).

## Änderung

1. **Einheit „Tagen“.** Die Auswahl in Z. 6050 erhält als erste Möglichkeit „Tagen“: „Tagen“, „Wochen“, „Monaten“, „Jahren“. Sie steht bei allen Diagnosen des Fuß-Pfades zur Verfügung.
2. **Zwei neue, optionale Datenfelder je Diagnose in `diagnosen.json`** (die Daten liefert die Cowork-Sitzung nach dem Code, nicht Teil des Commits):
   - `dauerSatz`: vollständiger Satz mit dem Platzhalter `{DAUER}`. Für `achillesruptur`: „Die Ruptur besteht seit {DAUER}.“
   - `dauerEinheit`: voreingestellte Einheit. Für `achillesruptur`: „Tagen“.
3. **Satz im Brief.** Hat die Diagnose, für die Z. 4622 den Beschwerdesatz bildet (`i === 0`), ein Feld `dauerSatz`, steht an dieser Stelle der `dauerSatz` mit `{DAUER}` ersetzt durch Zahl und Einheit (ohne Zahl „___“, wie bisher). Der Satz „Es wurden Beschwerden … beklagt.“ entfällt dann. Ohne das Feld bleibt alles wie bisher.
4. **Voreinstellung.** Wird eine Diagnose mit dem Feld `dauerEinheit` als erste Diagnose gewählt, steht die Einheit auf diesem Wert, solange der Nutzer sie nicht selbst geändert hat. Beim Wechsel auf eine Diagnose ohne das Feld und beim Zurücksetzen gilt wieder „Monaten“.
5. **Umrechnung.** `ekitDauerMonate` (Z. 4044 ff.) rechnet „Tagen“ mit n / 30,4 in Monate um. Bitte in der Rückmeldung nennen, ob die Einheit noch an anderer Stelle gelesen wird als in Z. 4047, 4109, 4292, 4622 und 5335.

## Nicht ändern

- „Elektive operative Option: …“ und „Der Eingriff ist elektiv.“ bleiben bei der frischen Achillessehnenruptur unverändert.
- Alle übrigen Sätze des Fuß-Briefes, der Satz zum Leidensdruck, die konservativen Alternativen, Risiken und der Abschnitt zur Fuss-Track-App.
- UC-Pfad (dort gibt es das Unfalldatum), Endoprothetik-Brief (Z. 4292 nutzt dieselbe Einheit, Wortlaut unverändert), Metallentfernung, Verlaufskontrolle, ZNA, OP-Bericht.
- Startseite und übriges Layout.

## Erwartung

Mit den bisherigen Daten (ohne die neuen Felder):

- Alle 111 Fuß-Briefe der Matrix zeichengleich (Referenz `sb_c70e8.json`); einziger sichtbarer Unterschied ist die vierte Einheit „Tagen“ auf der Eingabeseite.
- Diagnose Hallux valgus, Dauer 5, Einheit „Tagen“: „Es wurden Beschwerden im Bereich der Großzehe und des Vorfußes seit 5 Tagen beklagt.“

Mit den neuen Feldern bei `achillesruptur` (Prüfdatei der Cowork-Sitzung):

- Ohne Dauer: „Die Ruptur besteht seit ___ Tagen.“ Der Satz „Es wurden Beschwerden im Bereich der Achillessehne seit … beklagt.“ erscheint nicht.
- Dauer 2: „Die Ruptur besteht seit 2 Tagen.“ Nach Wechsel der Einheit auf „Wochen“: „Die Ruptur besteht seit 2 Wochen.“
- Erst Achillessehnenruptur gewählt (Einheit „Tagen“), dann zurückgesetzt und Hallux valgus gewählt: Einheit „Monaten“.
- Die beiden Briefe zur Achillessehnenruptur (ohne Eingriff und mit Achillessehnennaht) unterscheiden sich von der Referenz nur in diesem einen Satz; „Elektive operative Option“ und „Der Eingriff ist elektiv.“ sind enthalten.
- Die übrigen 109 Fuß-Briefe zeichengleich.

In beiden Fällen:

- UC-Briefe (55), Endo-Briefe (13), Briefe zur Metallentfernung (26), Verlaufskontrolle und ZNA (26 Zustände) zeichengleich.
- OP-Berichte Fuß (28) und UC (46) zeichengleich.
- Selbsttest ohne Fehler, keine neue Meldung.
- Stand 2026 (Rückfall) ebenso.

## Reihenfolge

Erst `app.html` committen und pushen, dann legt die Cowork-Sitzung die Felder in `data/diagnosen.json` an und der Autor lädt die Datei in den Bucket. Deployment: nur `app.html` pushen.
