# Nachtrag 3 zum Katalog 2027: Band-2-Tabellen vollständig gelesen (19.12.2026)

## Anlass

Grouper-Lauf eines Kollegen am 19.12.2026 (Hybrid-Grouper 2027, Screenshot): 5-808.a4 + 5-93b.e, ohne Übernachtung, Hauptdiagnose M21.63 → **I20D**. Unsere Lesung seit dem 17.12. sagte I20E (Lapidus 2027 in I20N, „größter Verlust der Fußreihe“).

## Befund

Der Tabellenparser für Band 2 (`parse_tabs.py`/`parse_tabs2.py`, 17./18.12.) erfasste nur Kodes nach dem Muster Ziffer-drei Ziffern. Kodes mit Buchstabe an dritter Stelle fehlten in allen Tabellen: **5-93b.x (Osteosyntheseverfahren)**, 5-79a.x und 5-79b.x (Reposition von Luxationen), 5-78a.x (Revision mit Reosteosynthese); außerdem Kodes ohne Seitenkennzeichen ↔ und Kodes, auf die nur ein Leerzeichen folgt. Dazu zwei Tabellenfehler: V10 enthielt irrtümlich die Kodes von V11, V40 war leer (am 18.12. von Hand nachgetragen). Derselbe Fehler steckte im AKF08-Parser (Nachtrag 2 vom 18.12.).

Neu gelesen mit `band2_tabs3.py` (zellenbasiert, alle Kennzeichen): I20 89 Tabellen (27 verändert, 147 Kodes mehr, kein Kode verloren), UC 111 Tabellen (I13 62, I21 11, I29 13, I31 25; vorher 52, darunter die bisher „nicht modellierten“ Diagnosetabellen I13-V5, V7–V10 und I13-V34/V35). Katalog `katalog2027.json` md5 c1aae9d4 (`_HTAB` 219 Tabellen; Flags 1/2/4 unverändert, Flag 8 Positivliste +5 Kodes 5-79a.x), Master `OPS_Katalogdaten_2027_MASTER.xlsx` 201ceda2.

## Was sich an der Zuordnung ändert (Fuß; UC-Ketten unverändert)

Tabelle **I20-V29 „Bestimmte Osteosynthese“** (98 Kodes) enthält alle Osteosynthesekodes 5-93b.0 bis 5-93b.j. Sie steht an zwei Stellen:

1. **I20D-Route „V29 ∧ V30“** (V30 = 5-808.a4): Die TMT-I-Arthrodese mit Osteosynthesekode läuft in den I20D-Zweig. Lapidus mit Positivlistenkode (5-788.40 oder Akin) ist damit **I20M (3.656,26 € mit / 2.541,69 € ohne Übernachtung)**, wie 2026 und wie im Grouper. Sehnentransfer 5-854.2c, Sehnenverkürzung 5-854.1c und Arthroplastik 5-788.60 sind im I20D-Zweig kein Kontext (Kontexttabelle dort ist V19); sie nehmen die Hybrid nicht, wie die Grouper-Prüfung des Autors 2026. Kontext V19: 5-808.a5, 5-788.54/55, 5-855.19, 5-854.0b; Spongiosa bleibt AKF08. Ohne Osteosynthesekode (nur 5-808.a4 + 5-788.40) bliebe I20N über V45.
2. **Stufe I20Q des I20F-Zweigs** („Pr V29“): Jeder Osteosynthesekode hebt einen I20F-Fall auf I20Q (1.531,80 / 1.241,18 €). Weil 1 Os verschraubt, PIP-Arthrodese mit K-Draht, Hohmann mit Draht → I20Q statt I20R (771,21 / 696,17 €). Cheilektomie, Exostose, Weichteilkorrektur ohne Osteosynthese bleiben I20R.

Außerdem **I20-V43 „Andere bestimmte Knocheneingriffe“** (156 Kodes, enthält 5-93b.x) ∧ **V44** (5-808.b0): MTP-I-Arthrodese mit Schrauben ist **I20N** wie mit Platte (vorher I20R).

Folgen in Zahlen: B4-Zuordnung 3 Einträge (lapidus I20N→I20M/I20D, weil I20R→I20Q, mtp1 ohne Platte I20R→I20N); Steuerung 2027 neu gebaut (`opsteuerung.json` 60bbb650, `optexte.json` 1f6a9c41); Hinweistexte Lapidus und MTP I neu (Fassung 3); Merkblätter Lapidus und MTP I Fassung 2 (neu aufgebaut), DMMO, Kleinzehen, ME-Zusatz, Cheilektomie Fassung 2 (je eine Zeile „Osteosynthesekode → I20Q“), die übrigen neun unverändert; Testfälle jetzt 312 (`hybrid_testfaelle_2027.json` ab471d0f), Stichprobenliste 312 Fälle. Simulator `i20sim.py` und Auswerter `zweige_eval.py` nach der Neulesung erneut gegeneinander geprüft: 6.000 Zufallsfälle, 0 Abweichungen. Prüfstand mit a934277-Code: Selbsttest 0 Fehler, (20) 0, (20a) 2 Hinweise, (21) 312/312; Lapidus-Karte I20M 2.541,69 / 3.656,26 €, mit Spongiosa I20D.

## Berichtigte Aussagen in früheren Dokumenten

- `analyse-hybrid-2027-fuss.md`, `regelwerk-hybrid-2027-fuss.md`, `vorschlag-merkblaetter-reihe-2027.md` (F2), `b4-freigabeliste-2027.md`: Lapidus ist 2027 **I20M**, nicht I20N; „I20D-Route ist zu“ war falsch (V29 ∧ V30 war durch die fehlenden 5-93b-Kodes unsichtbar).
- Alle Aussagen „Schrauben → I20R“ (MTP I) und „Weil 1 Os → I20R“ gelten nur ohne kodierte Osteosynthese.
- `uc-hybrid-2027.md`: I13-V5, V7–V10 (Diagnosen), V34, V35 sind jetzt extrahiert; die UC-Ergebnisse ändern sich nicht.

## Deployment

Bucket `toolbox-data`: `katalog2027.json` (c1aae9d4), `opsteuerung.json` (60bbb650), `optexte.json` (1f6a9c41), `merkblaetter/` (6 PDFs Fassung 2 + `merkblaetter.json` 1ffe9f5c). GitHub: `hybrid_testfaelle_2027.json` (ab471d0f, Selbsttest 21 liest die Repo-Datei). Kein Codeänderungsbedarf.

## Nachtrag 3a (19.12.2026): Tabelle I13-V6, veraltete Steuerungsdatei, neue Kontrollen

**Anlass.** Frage des Autors, ob Nachtrag 3 auch die UC-Merkblätter betrifft. Beim Nachsehen zeigte sich, dass der Selbsttest-Hinweis „Tabelle I13-V6 wird in HDRG_ZWEIGE genannt, steht aber nicht in _HTAB“ kein fehlendes Kleintabellchen war, sondern ein zweiter Leserfehler.

**Befund 1 (Leser).** `band2_tabs3.py` schloss jede Kopfzeile aus, die mit „Nicht“ beginnt, weil so die Flussdiagramm-Zeilen „Nicht [...]“ aussehen. Damit verschwand die Tabelle „Nichtvereinigung der Frakturenden (Pseudarthrose) (I13-V6)“ (Band 2 S. 988), und ihre zehn Kodes M84.10–M84.19 hingen an der vorangehenden Tabelle I13-V5 (Schwere Weichteilschäden). Auf das Ergebnis wirkte sich das nicht aus: V5 und V6 sind in der Weber-Kette beide Diagnoserouten in den I13E-Zweig (I13M). Sonst war keine genutzte Tabelle betroffen (einziger weiterer Treffer: I76-V3, nicht genutzt). Behoben: nur echte Flussdiagramm-Zeilen (`Nicht [`, `Mind. n Pr`, `1 Pr`, …) werden ausgeschlossen; `band2_tabs3.json` 757 Tabellen (+I13-V6, +I76-V3), I13-V5 43 → 33 Kodes.

**Befund 2 (Steuerungsdatei).** Die in Nachtrag 3 ausgelieferte `opsteuerung.json` (60bbb650) war gebaut, bevor die Merkblatt-Definitionen für MTP I, Weil/DMMO und Kleinzehen ihren Endstand hatten; der Generator übernimmt die „Hebt … an“-Auslöser aus den grünen Ampelzeilen der Definitionen. Folge in der App (Aufklapper der Erlöskarte, „Wertet Eingriff auf“): bei der MTP-I-Arthrodese stand noch „Hebt I20R an: Winkelstabile Platte statt Schrauben (5-93b.e) → I20N“, obwohl die Karte darüber bereits I20N zeigt und das Merkblatt Fassung 2 „Schrauben wie Platte“ sagt; bei Weil, DMMO und Kleinzehen fehlte der neue Auslöser „Osteosynthesekode → I20Q“. Beträge, Stufen, Testfälle und Briefe waren nicht betroffen (111 Erlöskarten und 30 OP-Berichte zeichengleich bis auf diesen Aufklapper). Behoben durch Neubau in der richtigen Reihenfolge: `opsteuerung.json` **614af03f**.

**Was neu ist (Kontrollen).**

1. `03_Analysen/_text/pruefe_tabellen.py`: neun Kontrollen über die gelesenen Tabellen, harte Fehler brechen ab. A lückenlose Nummernfolge je DRG (V1…Vmax; eine Lücke heißt: Überschrift nicht erkannt), B jede im Band-2-Text genannte Tabelle unserer fünf DRGs ist gelesen, C je Tabelle nur eine Kodeart (OPS oder ICD), D Tabellenname gegen die Definitionen, E jede Kodezelle hat eine Beschreibung, F Kodeform, G Vergleich mit der vorigen Fassung (jeder Kodeverlust wird genannt), H dieselben Kontrollen für AKF08 (Band 4), I zweite, unabhängige Lesung aus dem PDF stimmt Tabelle für Tabelle überein.
2. `03_Analysen/_text/band2_pdf_lesen.py`: die zweite Lesung. Sie nutzt nicht den Zeilentext, sondern Schrift und Position im PDF (Überschriften 10 pt, Kodes 8 pt am linken Rand der beiden Spalten). Ergebnis 19.12.2026: alle 201 Band-2-Tabellen der DRGs I13/I20/I21/I29/I31 und alle 19 AKF08-Tabellen mit identischer Kodemenge. Gegenprobe rückwärts: gegen die Fassung vor Nachtrag 3 hätte diese Kontrolle 61 fehlende und 47 abweichende Tabellen gemeldet, gegen die Fassung vor 3a eine fehlende (I13-V6) und eine abweichende (I13-V5).
3. `bauen.py` (Ordner Änderungen 2027): Baukette in der einzig zulässigen Reihenfolge Tabellen → Kontrollen → Tabellendateien → Master/Katalog → B4 → Merkblätter → Steuerung → 312 Testfälle → md5-Vergleich mit `data/`. Der Fehler aus Befund 2 (Steuerung vor Merkblättern gebaut) ist damit nicht mehr möglich; der Lauf meldet am Ende, welche Dateien hochzuladen sind. Geschrieben für die Arbeitskopie der Cowork-Sitzung (Ordner q/b1/b2/b4/uc/merkblatt); auf dem Mac entsprechen 03_Analysen (q, uc, b4), 04_Daten_2027_Entwurf (b1, b2) und 05_Merkblaetter (merkblatt).

**Prüfung.** Baukette komplett gelaufen: Kontrollen A–I 0 harte Fehler; 15 Merkblätter neu gebaut, Simulator 0 Abweichungen, HTML-Quelle und PDF-Text aller 15 Blätter zeichengleich mit dem Stand von Nachtrag 3 (die PDFs selbst unterscheiden sich nur im Zeitstempel und bleiben unverändert); Testfälle 312/312; Prüfstand b8edc1a mit Katalog 381e1580 und Steuerung 614af03f: Selbsttest 0 Fehler, (20a) ohne Hinweis I13-V6, (21) 312/312, 30 OP-Berichte und 111 Erlöskarten ohne Abweichung außer dem berichtigten Aufklapper. Zweiter Lauf der Baukette: alle Ergebnisse md5-gleich (deterministisch; nur die Master-Excel trägt bei jedem Bau einen neuen Zeitstempel).

**Deployment 3a.** Bucket `toolbox-data`: `katalog2027.json` **381e1580** (`_HTAB` 220), `opsteuerung.json` **614af03f**, `merkblaetter/merkblaetter.json` **b6fdcd6d** (nur `katalogStand`); `optexte.json` 1f6a9c41 und `erloes2027.json` ea217615 unverändert; keine neuen PDFs. GitHub: dieser Nachtrag und der Gegenprobe-Bericht (Abschnitt 11). Kein Codeänderungsbedarf.

## Nachtrag 3b (19.12.2026): drei Beobachtungen aus der Sichtprüfung

Nur Steuerungstexte, kein Katalog, keine Merkblätter. (a) Die App-Karten Weil, DMMO und Kleinzehen/PIP haben mit ihrer Standardkodierung (5-93b.0 bzw. 5-808.bd) die Ausgangsstufe I20Q; ihr Aufklapper „Wertet Eingriff auf“ trug aber den Block des Merkblatts, das von der Weil ohne Osteosynthese bzw. vom Hohmann (I20R) ausgeht („Hebt I20R in I20Q“). Neu: die Definitionen `merkblatt_dmmo.json` und `merkblatt_kleinzehen.json` tragen unter `ampel.gruen.appStufe["I20Q"]` einen eigenen Block für die App („Hebt I20Q in I20N“: Chevron/Scarf/Youngswick oder MTP-I-Arthrodese im selben Fall, winkelstabile Platte 5-93b.e, Patient unter 16, Diabetes/Rheuma; bei PIP nur MTP I, Alter, Diagnose, mit dem Satz, dass Chevron/Akin dort nichts ändern). `build_steuerung2027.py` wählt den Block nach der Ausgangsstufe des Eintrags und lässt jede `pruef`-Zeile (Zusatz zur App-Standardkodierung) vom Auswerter bestätigen, sonst Abbruch; die Blätter selbst bleiben unverändert. (b) Hinweissatz „Implantatkosten sind noch nicht hinterlegt“ (Weil) gestrichen (`hinweise_2027.json`, Eintrag `weil`). (c) Die Pfeile „→ I20E“ hinter den Kontextkodes im Aufklapper sind Code, nicht Daten: Auftrag `nachtrag-umstellung-2027-c6.md` (Ziel-DRG je Kode aus dem Auswerter).

Prüfung: Baukette komplett (Kontrollen A–I, 15 Blätter 0 Änderungen, 312/312); Prüfstand b8edc1a mit `opsteuerung.json` **437b52b1**: Selbsttest wie 3a (0 Fehler), 111 Erlöskarten gleich bis auf den gestrichenen Satz auf den vier Weil-Karten, 30 OP-Berichte gleich; Aufklapper Weil „Hebt I20Q in I20N“ mit fünf Auslösern, PIP mit vier. Deployment 3b: Bucket nur `opsteuerung.json` (437b52b1); GitHub dieser Nachtrag, `nachtrag-umstellung-2027-c6.md` (neu), Gegenprobe-Bericht.
