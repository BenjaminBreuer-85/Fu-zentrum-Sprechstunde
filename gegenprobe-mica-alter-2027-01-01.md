# Gegenprobe MICA 1 (Commit 1980ac6) und Alter im Kopf (Commit fb8d67c)

Stand 01.01.2027. Geprüft ist `app.html` md5 91f3aad2 (1.094.296 B, HEAD 1980ac6) mit `kurzlinks.json` ea10fe15. Vergleichsstand ist der geprüfte Stand zu GOÄ 3 (cd59459, md5 c96e3443).

Daten „alt“ wie auf dem Mac: diagnosen 82ba87b3, opmethoden 4b70889e, opsteuerung e497435d, optexte f574edd1, aufklaerung d55ff029, goae d50899ff.
Daten „neu“ sind die echten Dateien aus der Baukette: diagnosen 655ac166, opmethoden b45d04af, opsteuerung 30ae25a0, optexte 71806b10, aufklaerung d8aac837.

Ergebnis: beide Commits bestanden. Ein Befund zum Zurücksetzen der Sektion (Abschnitt 5) und ein Textvorschlag (Abschnitt 6).

## 1. Was geändert ist (1980ac6 gegen cd59459)

- `app.html`: 19 Änderungsblöcke, alle an den Stellen des Auftrags. `OB_SCHLUESSEL` und `obEintraege` (Z. 3511 bis 3521), `KNOECHERNE_KORREKTUR` (Z. 5552), `isChevGroup` (Z. 6582), `BAUSTEIN_INDEX` (Z. 7464 bis 7467), Zustand `micaRelease` (Z. 8548), Material (Z. 8796), ICD (Z. 8864), OPS (Z. 8962), Strahlenzahl (Z. 9000), `_candidates` (Z. 9095), Text (Z. 9627), `resetAll` (Z. 10048), Zurücksetzen der Sektion (Z. 10149), Knopf und Schalter (Z. 10152 bis 10170), zwei Abhängigkeitslisten.
- `kurzlinks.json`: 78 auf 79 Ziele. Neu ist nur `mica`. Keine vorhandene ID geändert, Reihenfolge erhalten, `_STAND` 2027-01-01.
- GOÄ-Abschnitt und Altersauswahl sind nicht berührt.

## 2. Mit den alten Daten: bleibt alles gleich?

| Prüfung | Werte | Ergebnis |
|---|---|---|
| Fuß-Briefe 111 mit Erlösteil | 112 | 0 Unterschiede |
| UC-Briefe | 56 | 0 |
| OP-Berichte Fuß | 28 | 0 |
| UC-OP-Berichte | 426 | 0 |
| Metallentfernung | 27 | 0 |
| Erlöskarte Metallentfernung | 108 | 0 |
| Verlaufskontrolle und ZNA | 50 | 0 |
| Endoprothetik | 13 | 0 |
| Stand 2026: Fuß-Briefe und OP-Berichte | 112 und 28 | 0 |
| ohne `goae.json`: Fuß-Briefe | 112 | 0 |
| GOÄ-Schalter an: Fuß-Briefe und OP-Berichte | 112 und 28 | 0 |
| 14 Ansichten bei 375 und 1400 px, mit und ohne `goae.json` | 28 Bilder | Text gleich, pixelgleich |

- Kein Knopf „MICA“, weder im Brief noch im OP-Bericht.
- Selbsttest: gleich bis auf (16a) mit 4 Hinweisen (`mica`, `mica_akin`, `mica_ende`, `mica_release` stehen im `BAUSTEIN_INDEX`, der Text fehlt noch). Das ist der vorgesehene Hinweis, solange der Code den Daten voraus ist.

## 3. Mit den neuen Daten

Bisherige Fälle: dieselben Matrizen wie oben, alle mit 0 Unterschieden (Erlöskarte Metallentfernung 108 Werte eingeschlossen). In den 14 Ansichten kommt nur der Knopf „MICA“ bei Hallux valgus dazu.

Selbsttest: zeichengleich zum Stand GOÄ 3 mit alten Daten. (4a) 14, (6) 0, (13) 0, (14) 0, (15) 0, (16) 0, (16a) 0, (23) 0, (24) 0, (25) 0. Die Datei `optexte.json` 71806b10 enthält die vier Einträge in `T_STAND`.

Sprechstundenbrief, Hallux valgus rechts:

- Knöpfe: Chevron-Osteotomie, Chevron + Akin, MICA, Scarf-Osteotomie, …
- Empfehlungszeile wörtlich wie im Auftrag.
- Gegen den Brief „Chevron + Akin“ unterscheiden sich genau fünf Zeilen: Empfehlungszeile, Risikosatz (elf Risiken, mit „Umstieg auf ein offenes Verfahren“), Titel und Kurzadresse der Online-Information (`fuss-track.de/i/mica`), Titel „Hallux valgus — MICA“. Der Absatz zu Vitamin D3 und der Satz zu den redressierenden Verbänden stehen in beiden.
- Nachbehandlungsschema „einfach“ mit „MICA ohne Zusatzeingriff“.
- Erlössimulation „Fallsteuerung – MICA“: I20Q 1.241,18 € (I205), mit Übernachtung 1.531,80 €. Kein Sehnentransfer, „keine Materialkosten hinterlegt“.
- Mit DMMO: I20N 1.864,72 € (I202). „unter 16 Jahre“: I20N 1.864,72 €.
- 375 px ohne Überlauf.

OP-Bericht, Sektion Vorfuß:

- Knöpfe: Chevron, MICA, Lapidus, …
- „MICA“ wählen: „+ Akin“ an, „+ laterales Release“ aus, Blutsperre aus. Lagerungstext ohne die beiden Blutsperre-Sätze. Kein Schalter „AHL-Transfer“, kein „Rebalancing auto“.
- Zeile: „OPS: 5-788.5c, 5-93b.0, 5-788.56 · ohne Blutsperre“.
- Bericht: `mica`, `mica_akin`, `mica_ende` in dieser Reihenfolge, jeder Absatz wörtlich wie in den Daten. Kein Rebalancing, kein AHL-Transfer, kein Platzhalter `{IMPL…}`.
- Kodes 5-788.5c, 5-93b.0, 5-788.56. ICD M20.1R als Hauptdiagnose, mit Akin zusätzlich M20.5R.
- „+ laterales Release“: Absatz vor dem Abschluss, zusätzlich 5-788.40.
- „+ Akin“ aus: kein Akin-Absatz, kein 5-788.56, kein M20.5R.
- Alle vier Fassungen: ambulant I20Q 1.241,18 €, stationär I20F.
- Mit DMMO an MT 2: I20N 1.864,72 €. „unter 16 Jahre“: I20N.
- Blutsperre: von Hand wieder anschaltbar (Sätze erscheinen, „· ohne Blutsperre“ verschwindet). Wechsel auf Chevron: an. Zurück auf MICA: aus. MICA abgewählt: an. Eine von Hand abgeschaltete Blutsperre bleibt bei Chevron und Lapidus aus.
- „Neu“ setzt alles zurück.
- „Bds.“: „Rechts:“ und „Links:“ je einmal, je Seite die drei MICA-Absätze, „Entlagerung“ einmal, ICD M20.1B.
- 375 px: Seitenbreite 375, kein Element über den Rand. Bild „MICA OP-Bericht 375.png“.

## 4. Zu den Punkten der Code-Sitzung

1. Material: Die Liste zeigt „Schrauben MICA … kein Preis“ und „1 von 1 Positionen ohne Preis“. Der Auftrag nannte „Datensatz ausstehend“; das war meine falsche Annahme über die Anzeige. So lassen, keine Änderung an der Tabelle.
2. `T_STAND`: in der Lieferung enthalten, (16) steht auf 0.
3. Nachbau der Daten: Die Gegenprobe lief mit den echten Dateien.
4. Blutsperre nur anfassen, wenn MICA beteiligt ist: richtig, am Prüfstand belegt.
5. Selbsttest (23) hängt an `T.chevron` und `T.rebalancing`: zur Kenntnis, kein Handlungsbedarf.
6. (24) mit 3 Treffern: erledigt, in `data` liegt jetzt der Katalog d50899ff.

## 5. Befund: Zurücksetzen der Sektion lässt die Blutsperre aus

Ablauf: „MICA“ wählen (Blutsperre geht aus), dann „RESET“ an der Sektion Vorfuß. Die Blutsperre bleibt aus. Wird danach „Chevron“ gewählt, fehlen im Bericht die Sätze zur Oberschenkelblutsperre.

Ursache: Der Auftrag nannte für das Zurücksetzen der Sektion nur den neuen Zustand, nicht die Blutsperre. Das ist eine Lücke im Auftrag, kein Fehler der Umsetzung.

Vorschlag: Beim Zurücksetzen der Sektion Vorfuß (Z. 10149) die Blutsperre wieder anstellen, wenn „MICA“ gewählt war.

## 6. Textvorschlag: doppelter Satz im Abschluss

Der Absatz `mica_ende` enthält „Spülung aller Zugänge.“ Der folgende Verbandsabsatz beginnt bei jedem Bericht mit „Spülung aller Zugänge, Abschlussdesinfektion, …“. Der Satz steht im MICA-Bericht also zweimal.

Vorschlag für `mica_ende`: „Abschlusskontrolle unter BV in zwei Ebenen: regelrechte Korrektur, korrekte Lage der Implantate, kein Überstand der Schrauben im Gelenk. Freie Beweglichkeit der Großzehe im Grundgelenk.“

## 7. Alter im Kopf (Commit fb8d67c)

Änderungen gegen e91140c: neues Feld `AlterAuswahl` im Kopf von Brief und OP-Bericht, die Ermittlung der Kette in die Funktion `ketteFuerEintrag` ausgelagert (Regel unverändert), Raster des Kopfs ohne feste Zeilennummern.

- Alle Matrizen zum Stand GOÄ 2 zeichengleich (in der Gegenprobe GOÄ 3 gelaufen). 14 Ansichten gegen e91140c pixelgleich, mit und ohne `goae.json`.
- Brief, Hallux valgus: ohne OP-Methode kein Feld. Nach „Chevron-Osteotomie“ steht „ALTER“ mit „16 Jahre oder älter“ gewählt, die Erlössimulation ist zugeklappt.
- „unter 16 Jahre“: Simulation zeigt I20N 1.864,72 € (I202), der Schalter dort zeigt „✓ Patient unter 16 Jahre“. Schalter dort wieder aus: Kopf zeigt „16 Jahre oder älter“, I20Q 1.241,18 €.
- Brieftext in allen drei Schritten zeichengleich.
- „Neu“: Feld weg, nach erneuter Wahl wieder „16 Jahre oder älter“.
- Feld vorhanden bei Weil-Osteotomie und Juvenil PPV mit Arthrorise (beide I20N bei „unter 16 Jahre“). Kein Feld bei Verlaufskontrolle und ZNA.
- OP-Bericht: leer kein Feld. Chevron und Weil MT 2: Feld da, „unter 16 Jahre“ ergibt I20N 1.864,72 €, Berichtstext unverändert. Brostrom-Gould: kein Feld.
- Stand 2026: kein Feld.
- Raster: bei 375 px „ALTER“ in eigener Zeile nach „SEITE“ und vor „BEGLEITUNG“, kein Überlauf. Bei 1280 px unter „GESCHLECHT“. Bild „Alter im Kopf 375.png“.

Nicht einzeln nachgestellt: Feld im Brief der Metallentfernung und im UC-Brief, Sektion Endoprothetik im OP-Bericht. Die Matrizen dieser Pfade sind zeichengleich.

## 8. Anmerkungen

- Im Erlösteil zu MICA steht der Verweis „Merkblatt Fallsteuerung: Chevron-Osteotomie“. MICA liegt in derselben Kette, ein eigenes Merkblatt gibt es nicht.
- Die Karte im Brief zeigt auch für MICA die Zeile „Stationär mit einer Kontextprozedur des Zweigs“. Das ist die allgemeine Darstellung der Kette, wie bei den anderen Eingriffen.

## 9. Offen

- Entscheidung zum Textvorschlag (Abschnitt 6), danach die fünf Datendateien nach `data/` und in den Bucket.
- Kurzer Nachauftrag zur Blutsperre beim Zurücksetzen der Sektion (Abschnitt 5).
