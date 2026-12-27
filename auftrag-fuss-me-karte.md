# Auftrag Fuß-ME-Karte – Erlöskarte der Metallentfernung rechnet 2027 mit der Regelauswertung

Stand: 26.12.2026 · Freigabe des Autors 26.12.2026 („ok“ zum Vorschlag: Regelauswertung statt festem Wert, Überschrift „Zusatzeingriff (optional)“, neutrale Zeile statt „Empfehlung“) · Grundlage: `pruefbericht-einheitlichkeit-2026-12-26.md`, Befund I1; Gegenprobe Abschnitt 32 · Betrifft nur `app.html` (Stand 2c26ce8): Karte der Metallentfernung im Sprechstundenbrief und im OP-Bericht.

## Ausgangslage (2c26ce8)

Beide Karten nennen mit Zusatzeingriff fest die Hybrid-DRG aus `meZusatzHdrg()` (Z. 1766). Das Datenfeld `OP_STEUERUNG.metallentfernung.zusatzHdrg` ist nicht belegt, also greift der Rückfall `DRG_RUECKFALL.meZusatz = "I20O"` (Z. 1758). Mit den Daten 2027 zeigt die Karte deshalb „H-DRG I20O · 685,80 €“. I20O ist 2027 die Hybrid-DRG 2 des I20E-Zweigs.

Die Regelauswertung der App (`window._zweigeBewerten`, Kette „I20“) liefert für Metallentfernung plus Zusatzeingriff je nach Zusatzkode I20R, I20Q oder I20S (Tabelle unten); die Metallentfernung allein ergibt keine Hybrid-DRG. Die Karte nutzt diese Auswertung nicht. Der Hinweistext in `opsteuerung.json` beschreibt die Abhängigkeit vom Zusatzeingriff bereits richtig.

Stellen mit dem festen Wert:

- Brief: Z. 5373 (Überschrift), Z. 5410–5412 (Zeile „⭐ EMPFEHLUNG“), Z. 5425–5427 (Zeile „möglich bei medizinischer Indikation“)
- OP-Bericht: Z. 7356 (Überschrift), Z. 7373–7374 („AMBULANT ✓ EMPFOHLEN“), Z. 7383 („⚠ Mit Positivlisten-Zusatzcode wäre H-DRG … möglich.“), Z. 7393 („(führt nach …)“), Kommentar Z. 7947

## Änderung

### a) Hybrid-DRG und Betrag aus der Regelauswertung (nur Format 2027)

Sind `HDRG_ZWEIGE` vorhanden und ein Zusatzeingriff gewählt, bestimmt die Karte die Hybrid-DRG über dieselbe Auswertung wie die übrigen Fuß-Eingriffe (`hdrgAuswertung` beziehungsweise `window._zweigeBewerten`) mit den Kodes [ME-Kode der Region und des Implantat-Typs, Zusatzkode], dem Alter und der Seite des Falls. Kette: `OP_STEUERUNG.metallentfernung.kette`, falls belegt, sonst „I20“ als Rückfall im Code neben `DRG_RUECKFALL`. Der Betrag bleibt `hdrgBetrag(<Ergebnis>, "ohne")`.

Liefert die Auswertung keine Hybrid-DRG (zum Beispiel beidseits mit 5-788.00), zeigt die Karte den bestehenden Zweig „nur EBM“. Die bisherige Beidseits-Anzeige (`beidseitsSperre`, „Hybrid bleibt nach Definitionshandbuch möglich …“) bleibt; sie darf der Auswertung nicht widersprechen.

Ohne `HDRG_ZWEIGE` (Daten 2026) bleibt alles wie heute, einschließlich `meZusatzHdrg()`.

### b) Wortlaut der Karte (2026 und 2027)

| Stelle | heute | neu |
|---|---|---|
| Brief Z. 5373 | ZUSATZEINGRIFF (optional, führt ambulant nach I20O) | ZUSATZEINGRIFF (optional) |
| Brief Z. 5410 | ⭐ EMPFEHLUNG · Ambulant mit Zusatzeingriff 5-859.2a | Ambulant mit Zusatzeingriff 5-859.2a |
| Brief Z. 5412 | H-DRG I20O · 685,80 € | H-DRG [Ergebnis] · [Betrag ohne Übernachtung] |
| Brief Z. 5425–5427 (kein Zusatz gewählt) | möglich bei medizinischer Indikation: · Zusatzeingriff aus der Positivliste oben — H-DRG I20O · 685,80 € | möglich bei medizinischer Indikation: · Zusatzeingriff aus der Positivliste oben — Hybrid-DRG je nach Zusatzeingriff |
| OP-Bericht Z. 7356 | Zusatzeingriff (führt ambulant nach I20O) | Zusatzeingriff (optional) |
| OP-Bericht Z. 7373 | AMBULANT ✓ EMPFOHLEN | AMBULANT · Hybrid-DRG |
| OP-Bericht Z. 7374 | I20O 685,80 € | [Ergebnis] [Betrag ohne Übernachtung] |
| OP-Bericht Z. 7383 (kein Zusatz gewählt) | ⚠ Mit Positivlisten-Zusatzcode wäre H-DRG I20O möglich. | Mit einem Zusatzeingriff aus der Liste oben ist bei medizinischer Indikation eine Hybrid-DRG möglich. |
| OP-Bericht Z. 7393 | (führt nach I20O) | (führt nach [Ergebnis]) |

Im Format 2026 darf an den Stellen ohne gewählten Zusatzeingriff weiter „I20O“ mit Betrag stehen; die Wörter „EMPFEHLUNG“ und „EMPFOHLEN“ entfallen in beiden Formaten. Der Rahmen der Zeile bleibt grün; der Stern entfällt. Die Zeile „Alternative · isolierte ME ohne Zusatzeingriff — nur EBM · geringer Erlös“ bleibt.

Hintergrund zum Wortlaut: Die App empfiehlt keine Prozedur wegen der Abrechnung.

## Nicht ändern

- Daten (`opsteuerung.json`, `erloes2027.json`), Hinweistexte, Merkblätter.
- Brieftext und OP-Berichtstext der Metallentfernung, Kodezeilen („Zu kodierende OPS-Codes“), Auswahlliste der Zusatzeingriffe.
- Alle übrigen Karten und Module.

## Erwartung 2027 (einseitig, Alter 40)

| Region | Implantat | ME-Kode | Zusatz | Hybrid-DRG | ohne Übernachtung | bei Bds. |
|---|---|---|---|---|---|---|
| metatarsale | schraube | 5-787.1v | 5-788.00 | I20R | 696,17 € | keine (beidseitiger Eingriff (I20-V17)) |
| metatarsale | schraube | 5-787.1v | 5-788.06 | I20R | 696,17 € | keine (beidseitiger Eingriff (I20-V17)) |
| metatarsale | schraube | 5-787.1v | 5-859.2a | I20R | 696,17 € | I20R |
| metatarsale | platte | 5-787.kv | 5-788.00 | I20R | 696,17 € | keine (beidseitiger Eingriff (I20-V17)) |
| metatarsale | platte | 5-787.kv | 5-788.06 | I20R | 696,17 € | keine (beidseitiger Eingriff (I20-V17)) |
| metatarsale | platte | 5-787.kv | 5-859.2a | I20R | 696,17 € | I20R |
| tarsale | schraube | 5-787.1u | 5-800.9n | I20R | 696,17 € | I20R |
| tarsale | schraube | 5-787.1u | 5-800.9p | I20R | 696,17 € | I20R |
| tarsale | schraube | 5-787.1u | 5-782.1u | I20R | 696,17 € | I20R |
| tarsale | schraube | 5-787.1u | 5-859.2a | I20R | 696,17 € | I20R |
| tarsale | platte | 5-787.ku | 5-800.9n | I20R | 696,17 € | I20R |
| tarsale | platte | 5-787.ku | 5-800.9p | I20R | 696,17 € | I20R |
| tarsale | platte | 5-787.ku | 5-782.1u | I20R | 696,17 € | I20R |
| tarsale | platte | 5-787.ku | 5-859.2a | I20R | 696,17 € | I20R |
| calcaneus | schraube | 5-787.1t | 5-782.at | I20Q | 1.241,18 € | I20Q |
| calcaneus | schraube | 5-787.1t | 5-859.2a | I20R | 696,17 € | I20R |
| calcaneus | platte | 5-787.kt | 5-782.at | I20Q | 1.241,18 € | I20Q |
| calcaneus | platte | 5-787.kt | 5-859.2a | I20R | 696,17 € | I20R |
| tibia | schraube | 5-787.1n | 5-859.2a | I20S | 441,80 € | I20S |
| tibia | schraube | 5-787.1n | 5-859.1a | I20R | 696,17 € | I20R |
| tibia | platte | 5-787.kn | 5-859.2a | I20S | 441,80 € | I20S |
| tibia | platte | 5-787.kn | 5-859.1a | I20R | 696,17 € | I20R |
| fibula | schraube | 5-787.1r | 5-859.2a | I20S | 441,80 € | I20S |
| fibula | schraube | 5-787.1r | 5-859.1a | I20R | 696,17 € | I20R |
| fibula | platte | 5-787.kr | 5-859.2a | I20S | 441,80 € | I20S |
| fibula | platte | 5-787.kr | 5-859.1a | I20R | 696,17 € | I20R |

Summe: 20-mal I20R, 2-mal I20Q, 4-mal I20S. In keiner Karte steht 2027 noch „I20O“ oder „685,80 €“ bei der Metallentfernung.

Weitere Erwartungen:

- Brief und OP-Bericht zeigen für dieselbe Kombination dieselbe Hybrid-DRG und denselben Betrag.
- Ohne Zusatzeingriff: „nur EBM“ wie heute; die Zeilen nennen keine feste Hybrid-DRG mehr.
- Beidseits: nach der Spalte „bei Bds.“; bei 5-788.00 und 5-788.06 „nur EBM“ mit dem bestehenden Beidseits-Text.
- Die Wörter „EMPFEHLUNG“ und „EMPFOHLEN“ kommen in den Karten der Metallentfernung nicht mehr vor.
- 2026-Rückfall: Hybrid-DRG und Betrag wie heute (I20O mit dem Betrag aus den Daten 2026), nur der Wortlaut nach Abschnitt b.
- Briefe (Fuß 111, UC 55, Endo 13, Metallentfernung 26), OP-Berichte (Fuß 28, UC 46), Erlöskarten der übrigen Eingriffe (111) zeichengleich. Selbsttest ohne Fehler.

## Bitte in der Rückmeldung nennen

- ob `meZusatzHdrg()` danach noch an einer Stelle im Format 2027 gelesen wird,
- woher die Kette genommen wird,
- ob die Kopie der Erlösübersicht oder ein Export den festen Wert ebenfalls enthält.
