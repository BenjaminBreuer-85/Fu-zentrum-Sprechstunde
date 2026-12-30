# Auftrag Alter – Zahlenfeld im Kopf durch Schalter „Patient unter 16 Jahre“ ersetzen

Stand: 30.12.2026 · Entscheidung des Autors 30.12.2026 („Informationen, die nicht genutzt werden, möchte ich löschen“; Schalter statt Zahlenfeld: „ok“) · Betrifft `app.html`, Sprechstundenbrief und OP-Bericht (Stand md5 b0a8734a, 1.011.314 Bytes).

## Ausgangslage (b0a8734a)

Im Kopf des Sprechstundenbriefs (Z. 5118) und des OP-Berichts (Z. 9031) steht das Zahlenfeld „ALTER (JAHRE)“, voreingestellt 40 (Z. 3036 und Z. 7480).

Geprüft, wofür der Wert gebraucht wird:

- **Brief- und Berichtstext:** nirgends. Der Sprechstundenbrief ist mit Alter 12, 15, 40 und 80 zeichengleich (Hallux valgus mit Chevron, Juvenil PPV mit Arthrorise, Achillessehnenruptur mit Naht).
- **Regelwerk 2027:** genau eine Bedingung, `["alterUnter", 16]` in `HDRG_ZWEIGE.ketten.I20.zweige[1].route` (Zweig I20E). In `katalog2027.json` und `erloes2027.json` kommt das Alter nicht vor. Beispiel Chevron im Brief: Alter 40 ergibt I20Q, Alter 15 ergibt I20N 1.864,72 € (I202). Ab 16 Jahren ändert das Alter nichts.
- **Weitergabe im Code:** Brief Z. 3588 und 3592 (UC), Z. 5457 und 5469 (Karte Metallentfernung), Z. 5688, 5733, 5949 (Erlössimulation Fuß); OP-Bericht Z. 8131, 8168, 8192, 8367 bis 8393, 9444 und 9948 (`MEPicker`).
- **Format 2026:** Der Brief gibt `alter: null` weiter. Im OP-Bericht stehen noch Vergleiche `alter === "kind"` und `alter === "erw"` (Z. 8130, 8167, 8191, 8383, 9681, 9702 bis 9706). Seit das Feld eine Zahl liefert, können sie nicht mehr zutreffen; die Zeile „Alter < 18 Jahre“ in „H-DRG-Fähigkeit prüfen“ zeigt deshalb immer „Bestimmt durch das Alters-Feld oben · nicht angegeben“.

Gebraucht wird also nur die Antwort auf eine Ja-Nein-Frage, und nur bei Fällen der Kette I20.

## Änderung

1. **Zahlenfeld entfernen.** „ALTER (JAHRE)“ entfällt im Kopf des Sprechstundenbriefs und im Kopf des OP-Berichts. Der Kopf behält Geschlecht, Seite und im Brief die Begleitung, ohne Lücke; das Raster `.sb-kopf` (Z. 116 bis 129) wird dafür angepasst. `KOPF_FELD_ALTER` (Z. 2879) und `.sb-kopf-alter` entfallen, wenn sie sonst nicht gebraucht werden.
2. **Neuer Zustand je Werkzeug** (zum Beispiel `unter16`, Voreinstellung aus) anstelle von `alter`. „↺ Neu“ und das Zurücksetzen im OP-Bericht (Z. 5061, Z. 8959) stellen ihn auf aus.
3. **Weitergabe.** An allen oben genannten Stellen geht statt der eingegebenen Zahl ein fester Wert in die Auswertung: Schalter aus 40, Schalter an 15. Die Schnittstellen von `hdrgAuswertung`, `window._zweigeBewerten`, `meKarteDrg`, `ucZweigFuer` und `ucErloesFuer` bleiben, wie sie sind.
4. **Schalter „Patient unter 16 Jahre“.** Ein Chip im Stil der übrigen Schalter, an oder aus. Er steht im Erlösteil des angezeigten Falls:
   - Sprechstundenbrief: im aufgeklappten Block „Erlössimulation“ (Z. 5555 ff.), in der Karte „Fallsteuerung – …“ des UC-Briefs (Z. 3611) und in der Karte „Fallsteuerung – Metallentfernung“ (Z. 5452).
   - OP-Bericht: in den Karten „Fallsteuerung – …“ (Z. 9483 Fuß, Z. 10006 UC) und in der Karte „Fallsteuerung“ der Metallentfernung (`MEPicker`, Z. 7434).
   Es ist je Werkzeug ein einziger Zustand; steht der Schalter in mehreren Karten, zeigen alle dasselbe.
5. **Sichtbarkeit.** Der Schalter erscheint nur im Format 2027 und nur, wenn die Kette des angezeigten Falls im Regelwerk eine Altersbedingung enthält (irgendwo unter `HDRG_ZWEIGE.ketten[kette]` ein Ausdruck `["alterUnter", n]`). Das wird aus den Daten gelesen, nicht fest auf I20 verdrahtet. Bei allen anderen Fällen gibt es keinen Schalter, und die Auswertung rechnet mit 40.
6. **Format 2026.** Kein Schalter. Die nicht mehr erreichbaren Vergleiche `alter === "kind"` und `alter === "erw"` im OP-Bericht und die Zeile „Alter < 18 Jahre“ in „H-DRG-Fähigkeit prüfen“ (Z. 9701 bis 9708) entfallen. Bitte in der Rückmeldung nennen, falls eine dieser Stellen doch noch erreichbar war.

## Nicht ändern

- Brieftexte und OP-Berichtstexte in allen Pfaden.
- Regelwerk und Daten (`opsteuerung.json`, `katalog2027.json`, `erloes2027.json`), Selbsttest (rechnet fest mit 40, Z. 13064 und 13078).
- Der Zusatz „Alter unter 12 Jahren“ bei der Coalitio (`coalU12`) ist ein eigener Schalter und bleibt.
- Endoprothetik, Wirbelsäule, Preiswerkzeug, Startseite und übriges Layout.

## Erwartung

Schalter aus (Voreinstellung):

- Kopf von Sprechstundenbrief und OP-Bericht ohne „ALTER (JAHRE)“, ohne Lücke, am Handy und am Desktop.
- Fuß-Briefe (111) und ihre Erlöskarten (111), UC-Briefe (55), Endo-Briefe (13), Briefe zur Metallentfernung (26) mit Karten (78), Verlaufskontrolle und ZNA (26 Zustände) zeichengleich zu den Referenzen des Stands 70e8e9c, abgesehen vom fehlenden Feld und dem neuen Schalter auf der Eingabeseite.
- OP-Berichte Fuß (28) und UC (46) zeichengleich.
- Selbsttest ohne Fehler, keine neue Meldung.

Schalter an:

- Sprechstundenbrief, Hallux valgus, Chevron-Osteotomie: Erlössimulation zeigt „I20N 1.864,72 € (I202)“ und „mit einer Übernachtung: 2.434,22 €“, stationär I20E. Der Brieftext bleibt zeichengleich.
- Sprechstundenbrief, Juvenil PPV, Arthrorise: ebenso I20N.
- OP-Bericht mit denselben Eingriffen: dieselbe Hybrid-DRG wie im Brief.
- „↺ Neu“ stellt den Schalter auf aus.

Sichtbarkeit:

- Fall der Kette I20: Schalter sichtbar. Fall einer Kette ohne Altersbedingung und Fall ohne Erlösteil: kein Schalter.

Stand 2026 (Rückfall):

- Kein Schalter, kein Altersfeld. UC-OP-Bericht, „H-DRG-Fähigkeit prüfen“: keine Zeile „Alter < 18 Jahre“. Alles Übrige zeichengleich.

Deployment: nur `app.html` pushen.
