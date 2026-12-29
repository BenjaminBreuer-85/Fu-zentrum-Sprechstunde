# Prüfbericht Einheitlichkeit: OP-Bericht und Sprechstundenbrief (Clinic)

Stand 26.12.2026. Geprüft wurde, wo sich die Module und Pfade der Clinic in Aufbau, Aussehen und Text unterscheiden, obwohl sie dasselbe tun. Es wurde nichts geändert; dies ist eine Befundliste zur Entscheidung.

## Grundlage und Grenzen

- **Geprüfter Stand:** Prüfstand `c2aa3`, Code 2aa3ecb (`app.html` md5 acc281c9), Daten wie am 24.12. live: `optexte.json` fecd73bb, `diagnosen.json` f4311daa, `opsteuerung.json` 2fe9e8a8, `opmethoden.json` c36a9dbc. Abrechnungsjahr 2027.
- **Nicht bestätigt:** ob live seit dem 24.12. etwas geändert wurde. Mac und Chrome waren heute nicht erreichbar.
- **Umfang der Tests:** 14 Modulzustände je in Bildschirmbreite (1280) und Handybreite (390) mit Bildschirmfoto, Text und Stilwerten; alle 59 Eingriffs-Chips des Fuß-Pfads im OP-Bericht einmal angeklickt (dazu 5 Metallentfernungs-Regionen und Cotton); 46 UC-Berichte; 111 Fuß-Briefe, 55 UC-Briefe, 13 Endo-Briefe; Zwischenablage nach „Kopieren“ in beiden Pfaden ausgelesen; 138 OP-Textbausteine, 101 OP-Methoden und 39 Diagnosen in den Daten ausgezählt.
- **Nicht geprüft:** die übrigen Module (OPS-Zuordnung, Klassifikationen, Implantatpreise, Röntgen, Aufklärungstexte, eigene Textbausteine), der Word-Export, der 2026-Rückfall, Zusatzschalter zweiter Ebene im Fuß-OP-Bericht, medizinische Richtigkeit der Texte.
- **Hinweis zu den Bildschirmfotos:** Die Kopfleiste erscheint in den Ganzseiten-Fotos mitten im Bild. Das ist eine Eigenheit der Aufnahme, kein Fehler der App. Symbole (Emoji) fehlen in meinen Aufnahmen, weil die Schrift im Prüfstand fehlt.

## Kurzfazit

Farben, Schrift, Kopfleiste und die großen Auswahl-Chips sind einheitlich, es gab keine Seitenfehler und keine Überbreite am Handy. Die Unterschiede liegen an drei Stellen:

1. **Der OP-Bericht hat zwei verschieden gebaute Pfade.** Fuß und UC unterscheiden sich in Seitenaufbau, Vorschau, Kopieren, Fallsteuerungskarte, Lagerung und Nachbehandlung.
2. **Brief und OP-Bericht führen den Fuß unterschiedlich.** Andere Gruppen, andere Eingriffsnamen, sechs Eingriffe nur im Brief.
3. **Feste Textteile und Schreibweisen laufen auseinander.** Die Rahmentexte des Fuß-Berichts stehen im Code, die des UC-Berichts in den Daten; dieselben Wörter sind verschieden geschrieben.

## A. Befunde mit Wirkung auf den Inhalt

### A1. „Kopieren“ im UC-OP-Bericht hängt eine Erlösübersicht an

Im Fuß-Pfad kopiert der Knopf nur den Bericht. Im UC-Pfad kopiert er den Bericht und danach einen Block „ERLÖSÜBERSICHT – …“ mit DRG, Eurobeträgen und Belegungstagen. In der Zwischenablage gemessen (Innenknöchel, Schrauben): 2.611 Zeichen, Ende mit „ERLÖSÜBERSICHT – Innenknöchel (Schrauben) … H-DRG I13O 1.658,25 € ohne / 3.100,71 € mit Übernachtung …“. Im Code: `obFallbackCopy(ucFullText+ucErloesText)` gegenüber `obFallbackCopy(fullText)`.

Das berührt die Regel „keine Erlösaussagen in Brief- und Berichtstexten“.

### A2. Außenknöchelfraktur gibt es zweimal, mit verschiedenen Kodes

Der Fuß-Pfad führt unter „Frakturen (Fuß)“ die Chips „Weber B einfach (WSP)“ und „Weber B/C Mehrfragment“. Dieselben Eingriffe stehen im UC-Pfad unter Außenknöchelfraktur. Der OP-Text ist gleich, der Rest nicht:

| | Fuß-Pfad „Weber B einfach (WSP)“ | UC-Pfad „einfach, winkelstabile Platte“ |
|---|---|---|
| Kodes | 5-793.3r + 5-793.kr | 5-793.kr |
| Einleitung | „… mit Beschwerden am rechten Fuß. … wünscht keine Durchführung weiterer konservativer Maßnahmen.“ | „… nach Unfall mit Fraktur des Außenknöchels rechts …“ |
| Lagerung | Vorfuß-Text mit „Abkleben der Zehen“ | eigener Text mit Unterpolsterung des Beckens und Durchleuchtung |
| Nachbehandlung | fehlt | vorhanden |
| Titel der Karte | „Weber B einfach“ | „Fibula distal einfach (winkelstab. Platte)“ |

### A3. Fuß-OP-Bericht: Lagerung und Abschluss sind immer Vorfuß-Texte

Bei allen 59 Eingriffen des Fuß-Pfads steht im Bericht „Abkleben der Zehen und der Teile des Vorfußes, die nicht zum OP-Gebiet gehören mit Inzisionsfolie“, auch bei OSG-Prothese, Achillessehnennaht, Calcaneoplastie und Unterschenkelamputation. Der Abschluss lautet fast immer „die Recapillarisierung ist an allen Zehen regelrecht“. Die Lagerung wählt man im Fuß-Pfad von Hand (nur Rückenlage oder Bauchlage). Im UC-Pfad kommt sie je Eingriff aus den Daten (Rückenlage, Bauchlage, Seitenlage, Beach-Chair, Armtisch).

### A4. „Nachbehandlung:“ steht nur im UC-Bericht

Alle 46 UC-Berichte enden mit dem Abschnitt „Nachbehandlung:“. Kein Fuß-Bericht hat ihn.

### A5. Brief zur Metallentfernung weicht vom Fußbrief ab

- Er endet mit „Nach gründlicher Abwägung bieten wir den oben genannten Eingriff an. Der Eingriff ist elektiv.“ ohne den Hinweis auf eine weitere Meinung, der im Fußbrief seit dem 24.12. in beiden Fällen steht.
- Grammatik: „Versorgung der Metatarsale“, „über der Metatarsale“, „an der Metatarsale“ (sächlich wäre „des Metatarsale“, „am Metatarsale“).
- „Bildgebung:“ steht hier in der Zeile, im Fuß- und UC-Brief als eigene Zeile.
- Risiken heißen hier „Nervenverletzung, Gefäßverletzung“ (siehe D1).

### A6. UC-Brief: Schalter unter „Abschluss & Empfehlung“ ohne Wirkung

Im UC-Brief stehen dieselben Schalter wie im Fußbrief („OP empfohlen“, „Konservativ empfohlen“, „Nur weitere Diagnostik“). Getestet am Innenknöchel mit OP-Kriterium: Der Brief ändert sich durch keinen der drei Schalter. Die Empfehlung folgt im UC-Brief allein den Kriterien. Die Chips „Weitere Diagnostik“ wirken dagegen, auch „Pedobarographie“.

### A7. Sechs Eingriffe gibt es nur im Brief, nicht im OP-Bericht

Im Sprechstundenbrief wählbar, im OP-Bericht (Fuß-Pfad) ohne Chip: Strayer-Verlängerung, PMGR (Baumann), offene plantare Fasziotomie, Youngswick-Osteotomie, OATS, Bandplastik autolog. Für Strayer, PMGR und Fasziotomie liegen OP-Texte in den Daten, im Code als „Datentext, zurzeit nicht eingefügt“ geführt.

Umgekehrt führt der OP-Bericht im UC-Pfad die Gruppen „Sehnen“ und „Metallentfernung“, die der UC-Brief nicht hat. Unter „Sehnen“ steht ein Verweis mit internem Schlüssel: „dort als as_naht verfügbar“.

Endoprothetik ist im Brief vollständig, im OP-Bericht „Endo (in Arbeit)“ und nicht wählbar.

### A8. Die Diagnosezeile ist in jedem Brief anders

| Brief | Zeile |
|---|---|
| Fuß | „Diagnosen: Hallux valgus rechts“ (Mehrzahl, ohne ICD, ohne Punkt) |
| UC | „Diagnosen: Innenknöchelfraktur rechts (S82.5R)“ (Mehrzahl, mit ICD) |
| Endo | „Diagnose: Coxarthrose rechts.“ (Einzahl, mit Punkt) |
| Metallentfernung | „Diagnosen: Störendes Implantat, Zustand nach …“ |
| Verlaufskontrolle, ZNA | keine Diagnosezeile; ZNA beginnt mit „Sehr geehrter Patient,“ |

### A9. Im Fuß-OP-Bericht fehlen bei einigen Eingriffen ganze Blöcke

Nach dem ersten Klick (ohne Zusatzschalter) zeigen 36 von 59 Eingriffen ICD, Fallsteuerung, Kodes und Material. Abweichend:

- ohne ICD-Block: FDL-Tenotomie, Strecksehnen-Tenotomie, Strecksehnen-Verlängerung, Beugesehnentransfer, dorsale Kapsulotomie, AS-Tendoskopie, AS-Débridement, Arthrorise
- ohne Kodezeile: AS-Tendoskopie, AS-Débridement, supramalleolare OT, Amputation proximale Tibia, dorsale Kapsulotomie, Arthrorise, Peronealsehnen
- ohne Fallsteuerungskarte: Arthrorise, Peronealsehnen
- Merkblatt-Link nur bei 23 Eingriffen

Bei Peronealsehnen, Arthrorise, supramalleolärer OT und Cotton kann eine Unterauswahl nötig sein; das habe ich nicht weiter verfolgt.

## B. Aufbau und Benennung

### B1. Gruppen des Fußes: Brief und OP-Bericht verschieden

| Sprechstundenbrief | OP-Bericht |
|---|---|
| Vorfuß | Vorfuß |
| Mittelfuß | Oberes Sprunggelenk |
| Rückfuß und Fußform | OSG-Totalendoprothese |
| Sprunggelenk | Rückfuß |
| Sehnen und Faszien | Coalitio |
| Diabetischer Fuß / Infekt | Mittelfuß |
| Unspezifisch | Frakturen (Fuß) |
| | Diabetischer Fuß / Infekt |
| | Metallentfernung |

Für die UC hattest du festgelegt, dass die Struktur in beiden Modulen gleich ist; dort ist sie es (fünf Regionen). Beim Fuß nicht.

### B2. Derselbe Eingriff heißt verschieden

| Brief | OP-Bericht |
|---|---|
| Chevron-Osteotomie | Chevron |
| Lapidus-Arthrodese | Lapidus |
| Scarf-Osteotomie | Scarf/Mehrdim. OT |
| Exostosenabtragung | Exostose-Abtragung |
| Cotton-OT | Cotton-Osteotomie |
| TMT-I-Arthrodese, TMT-II/III-Arthrodese, TMT-I-bis-III-Arthrodese | TMT 1, TMT 2–3, TMT 1–3 |
| MDO mini-invasiv | MDO minimalinvasiv |
| LCOT | LCOT (Verlängerung) |
| Coalitio CN, Coalitio TC | Calcaneo-Naviculare, Talocalcaneare |
| Subtalar-Arthrodese, OSG-Arthrodese | Arthrodese Subtalar, Arthrodese OSG |
| Resektion Os tibiale externum | Resektion Os Tib Ext |
| ASK OSG | ASK + Nanofrakturierung |
| AMIC | AMIC-Talus |
| Achillessehnen-Tendoskopie | AS-Tendoskopie |
| AS-Débridement bei Tendinose | AS-Débridement (Tendinose) |
| SMOT Valgus-/Varus-Korrektur | Supramalleolare OT |
| OSG-TEP Low Profile, Mobile Bearing, achsgeführt | Produktnamen der Prothesen |
| Debridement | Debridement bei Ulkus und Infekt |

„Brostrom“ steht in der Clinic durchgehend ohne ö, in der Patienten-App „Broström“.

### B3. Kopfbereich der beiden Module

| | Sprechstundenbrief | OP-Bericht |
|---|---|---|
| Untertitel | „Fußchirurgie · v2.15 · Dezember 2026“ | „Orthopädie · Entscheidungsbaum v12“ |
| Geschlecht | „♂ Herr“, „♀ Frau“ | „♂ M“, „♀ W“ |
| Seite | „SEITE“: Links, Rechts, Bds. | „OP-SEITE“: ← L, R →, Bds. |
| Fach | „FACHRICHTUNG“: Fuß / Sprunggelenk, Endoprothetik, Unfallchirurgie (mit Symbol) | „SEKTION“: Fuß / Sprunggelenk, UC, Endo (ohne Symbol, andere Reihenfolge) |
| Meldung nach „Neu“ | „🔄 Alle Felder zurückgesetzt!“ | „Zurückgesetzt“ |
| Meldung nach Kopieren | „📋 Brief mit QR-Code kopiert!“ (Fußbrief mit Code) | „📋 Kopiert!“ |
| Titel der Vorschau | „BRIEF-VORSCHAU“ | „VORSCHAU“ (Fuß), „📝 OP-Bericht“ (UC) |

### B4. Abschnittsnummern

- Brief: „PATIENT & DIAGNOSE“ ohne Nummer, danach ① Anamnese bis ⑥ Abschluss & Empfehlung, aufklappbar, Schrift 13,5 px. Endo hat keine Sonographie und endet mit ⑤.
- OP-Bericht Fuß: ① PRÄOP, ② VORBEREITUNG, ③ OP-DURCHFÜHRUNG, ④ VERBAND, nicht aufklappbar, Großbuchstaben 11 px.
- OP-Bericht UC: nur „② VORBEREITUNG“ und „④ VERBAND“ in einer Karte, ① und ③ fehlen. Darüber eine eigene Karte „UC – UNFALLCHIRURGIE / TRAUMA · Traumatologische H-DRGs 2027 – Erlössteuerung“.

### B5. Fallsteuerungskarte: Fuß und UC

| | Fuß-Pfad | UC-Pfad |
|---|---|---|
| Raster | eine Zeile, vier Spalten; „ohne/mit Kode“ in jeder Zelle | zwei Zeilen „OHNE Kontext“ und „MIT Kontext“ |
| Markierung | „2 NÄCHTE ✓“ im Spaltenkopf | „⭐ EMPF. amb.“ und „⭐ EMPF. stat.“ in der Zelle |
| Orange Karte | „Kodes des Falls und Auswertung“, Zeile „Kodes:“ | „Erlösrelevante Kodierhinweise“, Zeile „Codes:“ |
| Material | Tabelle „Standardversorgung“ | eine Zeile „Material: Materialsatz ohne Preise (…)“ |
| Zeitangabe | „Nächte“ | „ÜN“ im Hinweiskasten, „Nächte“ im Raster |
| Sonstiges | roter Balken „KEINE HYBRID-DRG“ über der Karte | „MDK-Risiko“ (heute Medizinischer Dienst), Fußzeile „Anlage 2a, 2027 · +30 € …“ |

Im Code stehen „Codes:“ und „Kodes:“ je sechsmal, „Codierziel“ einmal, „Kodierhinweis“ sechsmal, „Codierhinweis“ dreimal.

### B6. Vorschau und Kopieren

- **Fuß-Pfad, Bildschirm:** Vorschau als eigene Spalte rechts mit Kopierknopf oben; darunter ein grüner Kasten „Fallsteuerung“.
- **UC-Pfad, Bildschirm:** keine rechte Spalte. Der Bericht steht ganz unten auf der Seite als Fließtext ohne Karte, der Kopierknopf darunter.
- **Handy:** Brief und Fuß-Bericht zeigen unten „VORSCHAU & EXPORT“ zum Aufklappen. Im Brief stehen dort beschriftete Knöpfe „Kopieren“ und „QR-Code“, im Fuß-Bericht „Reset“ und ein Knopf nur mit Symbol. Der UC-Bericht ist am Handy immer ausgeklappt.

### B7. Hinweis auf weitere Meinung: Fuß und Endo

- Fuß: „… eingeholt werden (beispielsweise in einem anderen zertifizierten Fußzentrum, Sie finden …).“ Die Klammer umschließt alles. „Der Eingriff ist elektiv.“ steht danach.
- Endo: „… eingeholt werden, beispielsweise in einem anderen zertifizierten EndoProthetikZentrum (Sie finden …).“ Die Klammer umschließt nur den zweiten Teil. „Der Eingriff ist elektiv.“ steht einen Absatz davor.

## C. Schreibweisen in den OP-Texten

### C1. Rahmentexte: Fuß (im Code) gegen UC (in den Daten)

| Fuß-Bericht | UC-Bericht |
|---|---|
| „Recapillarisierung“ | „Rekapillarisierung“ |
| „circulärer Watte-Kompressionsverband“ | „zirkulärer Watte-Kompressionsverband“ |
| „…, Atraumatische Hautnaht, …“ (groß mitten in der Aufzählung) | „atraumatische Hautnaht“ |
| „Stellen an denen“ (ohne Komma) | „Stellen, an denen“ |
| „Redressionstellung“ (Tippfehler) | kommt nicht vor |
| Lagerung als ein Satz mit Kommas | Lagerung in mehreren Sätzen |
| Absatz „Narkoseuntersuchung … Einzeichnen der relevanten Anatomie …“ | fehlt |
| „Precleaning“, „wasserdichte Versiegelung“ | fehlt; dafür „Kontrolle der Durchleuchtbarkeit“ |

### C2. Gleiche Wörter, verschieden geschrieben (138 Bausteine)

| Begriff | Varianten (Stellen) |
|---|---|
| Hautschnitt | Inzision (141), Incision (11, in Chevron, Akin, Lapidus), „incidiert“ (3) |
| Durchleuchtung | „BV-Kontrolle“ (78), „BV Kontrolle“ (65), Röntgenkontrolle (5), Bildwandler (3), Durchleuchtung (2) |
| Unterhaut | Subcutan- (36), Subkutan-/Subkutis (9) |
| Draht | K-Draht (57), „K Draht“ (2), Kirschnerdraht (1) |
| Ebenen | „in zwei Ebenen“ (49, fast nur UC), „in 2 Ebenen“ (27), „in 2 E.“ (4) |
| ungefähr | ca. (26), etwa (9), circa (5) |
| Fersenbein | Calcaneus (17), Fersenbein (9), Kalkaneus (4) |
| Nerv | „Nervus“ (25, meist UC), „N.“ (24, meist Fuß) |
| Muskel | Musculus (6), Muskulus (4), „M./Mm.“ (15) |
| Gelenknamen | „MTP I Gelenk“ (14), „TMT I Gelenk“ (3), „TMT-I-Gelenk“ (4) |
| Gedankenstrich | „–“ (18), „—“ (6) |
| Millimeter | „4,0 mm“ (66), „4,0mm“ (4) |

### C3. Platzhalter und Form

- **Zum Ausfüllen sichtbar:** „[…]“ in 14 Bausteinen (36 Stellen), „__“ in 2 Bausteinen. Im Brief dagegen „___“ (Fuß, drei Striche) und „__“ (UC, zwei Striche).
- **Acht Bausteine** der Metallentfernungs-Zusätze beginnen mit „⚠ PLATZHALTER-TEXT – manuell an tatsächlichen Befund anpassen:“ und stehen in der Vergangenheit („zeigte“, „erfolgte“); alle anderen Texte stehen in der Gegenwart.
- **Leerzeichen am Ende:** `ahl_transfer`, `lapidus_spongiosa`, `ahl_transfer_ende`, `haglund_bursektomie`, `tep_brostrom`. **Leerzeilen am Anfang:** `me_zusatz_782_1u`, `me_zusatz_782_at`.
- **Doppelt:** `ask_vorher_amic` und `amic` sind wortgleich.

## D. Daten des Sprechstundenbriefs

### D1. Risiken (101 OP-Methoden, 136 verschiedene Begriffe)

| Gemeint | Schreibweisen (Häufigkeit) |
|---|---|
| Nerven und Gefäße | „Nerven- und Gefäßverletzung“ (19, UC), „Nervenverletzung“ (13), „Nerven-/Gefäßverletzung“ (8, Fuß), „Verletzung von Gefäßen“ (6), „Verletzung von Gefäßen oder Nerven“ (2) |
| Knochenheilung | „verzögerte Knochenheilung“ (31), „Pseudarthrose“ (25), „verzögerte Knochenheilung oder Pseudarthrose“ (7) |
| Beweglichkeit | „Bewegungseinschränkung“ (11), „Steifigkeit“ (9) |
| Material | „Materiallockerung“ (27), „spätere Metallentfernung“ (23), „Materialversagen“ (16), „störendes Implantat mit späterer Metallentfernung“ (8), „störendes Material mit Metallentfernung“ (3), „Implantatversagen“ (3) |
| Thrombose | „Thrombose“ (69), „Thrombose und Embolie“ (4) |

Die Brief-Bezeichnung der Eingriffe steht beim Fuß im Akkusativ („eine Abtragung …“), bei der UC im Dativ („einer Schraubenosteosynthese …“), passend zum jeweiligen Satz.

### D2. Weitere Punkte

- **Aufklärungssatz:** Fuß „wurde über die konservativen Optionen und den möglichen Eingriff aufgeklärt“; UC „Über den Eingriff, die Alternativen und die Risiken wurde aufgeklärt“; Endo „über Diagnose, Therapieoption, Risiken und Alternativen ausführlich aufgeklärt“.
- **Untersuchungsbefund:** Fuß und UC reihen mit Kommas, dabei Großschreibung mitten im Satz („…, Hallux-valgus-Fehlstellung, Kein Hallux interphalangeus, …“). Metallentfernung und Verlaufskontrolle schreiben ganze Sätze.
- **Zeile im Fußbrief:** „Vitamin D3 Substitution und Kalzium reiche Ernährung“ (Schreibweise).
- **Abkürzungen:** „o. g.“ mit Leerzeichen, „V.a.“ und „Z.n.“ ohne.
- **Literaturfeld:** 36 von 39 Diagnosen haben eines (ohne: Achillessehnenruptur, Diffuse Beschwerden, Plantarfasciitis). 24 mit DOI-Link, 11 mit dem Zusatz „nach Angaben aus PubMed“. Das Feld wird nicht angezeigt.
- **Nur im UC-Brief:** Abschnitt „Procedere:“ und „Arbeitsunfähigkeit voraussichtlich für __ Wochen.“ **Nur im Fußbrief:** „Elektive operative Option:“, „Weitere Informationen Online:“ mit Code.
- **Diagnose-Chips:** Fuß und UC groß (13,5 px), Endo klein (11 px).

## E. Layout in Zahlen

| Messgröße | Sprechstundenbrief | OP-Bericht |
|---|---|---|
| linker Rand des Inhalts bei 1280 px | 95 px (zentriert) | 31 px (linksbündig, rechts bleibt Platz) |
| Standard-Chip | 11 px, Innenabstand 6×11 | 11,5 px, Innenabstand 6×12 |
| Chips der Metallentfernungs-Region | wie Auswahl-Chips | 10 px, eigene Form |
| Kopierknopf | 11 px, 26 px hoch | 10 px, 22 px hoch |
| Eingabefelder | drei bis vier verschiedene Formen | zwei |

- **Tippziele am Handy:** Standard-Chips sind 28 px hoch, die Knöpfe der Kopfleiste 26 px. Unter 32 px Höhe liegen im Fußbrief 88 und im Fuß-OP-Bericht 143 anklickbare Elemente.
- **Abgeschnitten am Handy:** die Platzhalter „z.B. Bürokauffrau...“ und „z.B. Hockey, Fußball...“ im Brief (Feld 83 px, Text 145 bzw. 167 px).
- **Am Handy im OP-Bericht:** Die Kodezeile bricht innerhalb des markierten Kodes um („5-854.2c ·“ / „erlösrelevant“).

## F. Nebenbefund außerhalb der Fragestellung

Im Sprechstundenbrief gibt es unter „Scores“ ein Eingabefeld „FAOS /100“. Deine Regel lautet „FAOS nie in die App“. Ob sie nur den Fragebogen meint oder auch dieses Feld, weiß ich nicht.

## G. Vorschlag für die Reihenfolge

1. **Entscheidungen mit Wirkung nach außen:** A1 (Erlösübersicht in der Kopie), A2 (doppelte Außenknöchelfraktur mit verschiedenen Kodes), A5 (Brief Metallentfernung).
2. **Fuß-OP-Bericht inhaltlich:** A3 (Lagerung und Abschluss je Eingriff), A4 (Nachbehandlung), A9 (fehlende Blöcke).
3. **Ein Aufbau für beide Pfade des OP-Berichts:** B4 bis B6.
4. **Gleiche Namen und Gruppen in Brief und OP-Bericht:** B1, B2, A7.
5. **Schreibweisen:** C1, C2, D1 als reine Datenänderung mit Vorschlagsliste; die Rahmentexte des Fuß-Berichts dazu aus dem Code in die Daten.

Punkte 1 bis 4 brauchen Aufträge an die Code-Sitzung; Punkt 5 ist überwiegend Datenarbeit.

## H. Entscheidungen des Autors (wird fortgeschrieben)

| Punkt | Befund | Entscheidung | Auftrag |
|---|---|---|---|
| 1 | A1 Erlösübersicht in der UC-Kopie | 26.12.2026: Kopieren gibt nur den Bericht aus | `auftrag-uc-f.md` |
| 1 | A1 Erlösübersicht in der UC-Kopie | umgesetzt und live (dfe1092), Gegenprobe Abschnitt 30 | |
| 2 | A2 doppelte Außenknöchelfraktur | 26.12.2026: Gruppe „Frakturen (Fuß)“ im Fuß-Pfad entfällt, Verweis auf die Sektion UC; umgesetzt und live (b94ccc9), Gegenprobe Abschnitt 30 | `auftrag-ob-fuss-a.md` |
| 3 | A3 Lagerung und Abschluss im Fuß-Bericht | 26.12.2026: zurückgestellt | |
| 4 | A4 Nachbehandlung | 26.12.2026: im OP-Bericht steht keine Nachbehandlung; sie wird an anderer Stelle festgelegt. Der Abschnitt entfällt im UC-Bericht; umgesetzt (45714f9), Gegenprobe Abschnitt 31 | `auftrag-uc-g.md` |
| 5 | A5 Brief zur Metallentfernung | 26.12.2026 freigegeben: Schluss mit Hinweis auf weitere Meinung, Region in drei grammatischen Formen, „Beidseits“, „(winkelstabile Platte)“, „Bildgebung:“ als eigene Zeile, „Nerven-/Gefäßverletzung“ | `auftrag-fuss-me-brief.md` |
| 5 | A5 Brief zur Metallentfernung | umgesetzt und live (2c26ce8), Gegenprobe Abschnitt 32. Offen aus der Rückmeldung der Code-Sitzung: Zusatzeingriff im Satz kleingeschrieben; „bds“ statt „beidseits“ in den Kopfzeilen | |
| 5 | A5 Brief zur Metallentfernung, Nachtrag | 26.12.2026 freigegeben: „beidseits“ statt „bds“ in den Kopfzeilen; je Zusatzeingriff ein eigener Wortlaut für Kopfzeile und Satz (acht Formulierungen), „können“ bei zwei Eingriffen | `auftrag-fuss-me-brief-2.md` |
| 6 | A6 UC-Brief: Schalter ohne Wirkung | 26.12.2026: Weg A. Der Block „Empfehlung“ wird im UC-Brief ausgeblendet, ohne Ersatztext („der Brief muss immer klar sein in der Aussage“) | `auftrag-uc-h.md` |
| 6 | A6 UC-Brief: Schalter ohne Wirkung | umgesetzt und live (424e2ea), Gegenprobe Abschnitt 33 | |

Nachtrag zu A2 (26.12.2026): Die zwei Kodes je Chip im Fuß-Pfad sind Alternativen (Platte oder winkelstabile Platte), werden aber zusammen angezeigt (`app.html` Z. 7959). Der Fuß-Pfad zeigt bei der Mehrfragmentfraktur immer I13N; die UC zeigt für die winkelstabile Platte I13M. Im Fuß-Eintrag der einfachen Fraktur nennt die Karte I13O, der Hinweistext I13N.

## I. Neue Befunde aus den Gegenproben (26.12.2026)

**I1. Erlöskarte der Metallentfernung nennt 2027 fest I20O.** Brief (`app.html` Z. 5412) und OP-Bericht (Z. 7356 ff.) zeigen mit Zusatzeingriff „H-DRG I20O · 685,80 €“ und „führt ambulant nach I20O“. Der Wert ist der Rückfall im Code (Z. 1758); das Datenfeld `zusatzHdrg` ist nicht belegt. Nach dem Regelwerk 2027 richtet sich die Stufe nach dem Zusatzeingriff: I20R (696,17 €), bei Calcaneus mit 5-782.at I20Q (1.241,18 €), bei Tibia oder Fibula mit 5-859.2a I20S (441,80 €). Einzelheiten in der Gegenprobe, Abschnitt 32. Nachtrag 26.12.2026: Die Regelauswertung der App selbst (`window._zweigeBewerten`, Kette I20, Stand 2c26ce8) liefert für alle 26 Kombinationen dasselbe wie `zweige_eval`: 20-mal I20R, 2-mal I20Q, 4-mal I20S; die Metallentfernung allein ergibt keine Hybrid-DRG („kein Kode aus I20-V13“). Die Karte nutzt diese Auswertung nicht. Nicht belegt: ob die Entfernungskodes an Tibia und Fibula (5-787.1n, .kn, .1r, .kr) im Grouper über eine andere Basis-DRG laufen; das gehört in die Webgrouper-Stichproben. Entscheidung 26.12.2026: Die Karte rechnet 2027 mit der Regelauswertung; Überschrift „Zusatzeingriff (optional)“; die Wörter „Empfehlung“ und „Empfohlen“ entfallen (`auftrag-fuss-me-karte.md`). Umgesetzt und live (a9ca5d5), Gegenprobe Abschnitt 35. Nebenbefund dazu: Der Hinweistext der Metallentfernung (vierter Hinweis in `opsteuerung.json`) nennt für alle aufgezählten Zusatzeingriffe I20R; für 5-852.2a (partielle Exzision der Sehnenscheide) ergibt die Auswertung mit 5-787.1v I20Q. Offen.

**I2. Endo-Brief: drei der vier Schalter ohne Wirkung.** Im Abschnitt „⑤ Abschluss & Empfehlung“ ändert „🔍 Nur weitere Diagnostik“ den Brief; „✓ OP empfohlen“, „Konservativ empfohlen“ und „⚠ Therapieversuch“ ändern ihn nicht (Beispiel Coxarthrose, Kellgren-Lawrence 3). Gleiches Muster wie A6, vom Auftrag UC-H ausdrücklich ausgenommen. Entscheidung offen. Nachtrag 27.12.2026 (Stand e99b832): auch bei Revision H-TEP und K-TEP, aseptisch und septisch, ändern „Konservativ empfohlen“ und „Therapieversuch“ den Brief nicht, „Nur weitere Diagnostik“ ändert ihn. Bei der aseptischen Revision empfiehlt der Brief immer die Wechseloperation; eine Eingabe für eine konservative Empfehlung gibt es dort nicht. Bei Coxarthrose, Gonarthrose und unikompartimenteller Arthrose entscheidet die Indikationsprüfung (Kriterien erfüllt: Endoprothese; nicht erfüllt: Fortführung der konservativen Therapie). Gonarthrose und unikompartimentelle Arthrose sind für die Schalter noch nicht einzeln geprüft.

**I3. Fuß-OP-Bericht bei „Bds.“: der OP-Text steht nur einmal (Hinweis des Autors, 26.12.2026).** Mit „Bds.“ ändert sich im Berichtstext nur die Einleitung („… mit Beschwerden an beiden Füßen.“); Lagerung, OP-Schritte und Verband stehen einmal, wie bei einer Seite. Geprüft an zehn Fällen (Stand 2c26ce8, Vergleich rechts gegen Bds.): Chevron 3.416 Zeichen, Unterschied nur der Einleitungssatz; ebenso Lapidus, Chevron mit DMMO, Morton, Cheilektomie, Calcaneoplastie, Peronealsehnen. Bei Texten mit Seitenplatzhalter steht „___“ (Arthrodese OSG Z. 8517, Sehnentexte Z. 8704, diabetischer Fuß Z. 8795). Die Auswahl der Eingriffe gibt es nur einmal, nicht je Seite. Vorgabe des Autors: Beidseitige Eingriffe gibt es praktisch nur am Vorfuß; der Bericht soll „Rechts: …“ und „Links: …“ jeweils mit vollständigem Text enthalten. Entscheidung 26.12.2026: Weg B. Einleitung und gemeinsamer Vorspann einmal, für beide Seiten formuliert; je Seite Aufblasen der Blutsperre, OP-Texte, Wundverschluss und Verband; „Entlagerung.“ einmal am Schluss. Gilt nur bei „Bds.“ mit reinen Vorfuß-Eingriffen; beide Seiten bekommen denselben Text. Wortlaut freigegeben (`vorschlag-ob-fuss-beidseits.md`), Auftrag `auftrag-ob-fuss-b.md`. „Bds.“ außerhalb des Vorfußes: Entscheidung 26.12.2026 „so lassen wie bisher“, keine Änderung. Umgesetzt (e99b832), Gegenprobe Abschnitt 34 bestanden; live seit 27.12.2026 (Abschnitt 35).

**I4. UC-H: Block hängt am Pfad, der Brieftext an `istUcBrief` (Befund der Code-Sitzung, 27.12.2026).** Beide Bedingungen decken sich mit den heutigen Daten. Angebot der Code-Sitzung: Bedingung auf `istUcBrief` umstellen oder eine Selbsttest-Prüfung ergänzen, die Nicht-UC-Diagnosen in den UC-Gruppen meldet. Entscheidung offen.

**I5. UC-Brief: Die Entscheidung konservativ oder operativ fällt über die „Entscheidungskriterien“, ohne Hinweis auf der Eingabeseite (Frage des Autors, 27.12.2026).** `app.html` Z. 4738–4772: kein Kriterium gewählt → konservativer Schluss („Es besteht eine stabile Fraktur … Wir empfehlen [konservativer Pfad der Diagnose]“); Kriterium und Verfahren gewählt → operativer Schluss („… Wir empfehlen die operative Versorgung mittels …“); Kriterium ohne Verfahren → „Eine operative Versorgung ist zu erwägen. Die Entscheidung über das weitere Vorgehen erfolgt in der Wiedervorstellung.“ Die Überschrift über den Chips lautet nur „Entscheidungskriterien“ (Z. 3770).

**I6. Entscheidungskriterien des UC-Briefs sind Lehrbuchwerte, nicht recherchiert (Frage des Autors, 27.12.2026).** Geprüft gegen Leitlinien und PubMed in `pruefung-uc-entscheidungskriterien-teil1.md` und `-teil2.md`: 18 Diagnosen, 69 Kriterien; 20 gedeckt, 13 teilweise, 12 abweichend, 24 nicht geprüft. Acht Diagnosen tragen im Literaturfeld nur einen Platzhalter. Erste Entscheidung 27.12.2026, Hüftfrakturen: Weg A. Der Brief empfiehlt bei pertrochantärer Fraktur und Schenkelhalsfraktur immer die Operation; es gibt dort keine konservative Empfehlung mehr, die Chips benennen nur die aktuell fehlende Operationsfähigkeit, den Wunsch des Patienten oder den gewünschten konservativen Therapieversuch (`vorschlag-uc-hueftfrakturen.md`, Fassung 2, freigegeben). Auftrag `auftrag-uc-i.md`; Daten vorbereitet (`diagnosen.json` 954da4a4 unter `Änderungen 2027/06_UC/data_uc_hueft/`, noch nicht in `data/` und nicht im Bucket). Zweite Entscheidung 27.12.2026, Paket 1 (`vorschlag-uc-kriterien-1.md`, freigegeben): proximaler Humerus ohne Chip „Dislokation > 1 cm oder > 45°“, Chip „Disloziert bei hohem funktionellem Anspruch“, eigene Sätze mit und ohne Chip; Metacarpale V ohne Chip „Palmarkippung > 30°“, eigener Satz ohne Chip; Klavikula ohne Chip „Verkürzung > 2 cm“. Reine Datenänderung, vorbereitet als `diagnosen.json` dd5ef881 (`06_UC/data_uc_p1/`, ohne Hüfte) und fec338a7 (`06_UC/data_uc_gesamt/`, mit Hüfte); auf dem Prüfstand mit dem Live-Code a9ca5d5 geprüft: 7 von 55 UC-Briefen geändert, alle in den drei Diagnosen, Selbsttest ohne neue Meldung. Paket 1 ausgeliefert: dd5ef881 in `data/` und im Bucket (bestätigt 28.12.2026, Gegenprobe Abschnitt 36). Code für die Hüftfrakturen (UC-I) umgesetzt und live (70e8e9c), Gegenprobe Abschnitt 37 mit alten und neuen Daten bestanden; die Gesamtdaten fec338a7 sind seit 29.12.2026 in `data/` und im Bucket (bestätigt, Gegenprobe Abschnitt 38). Die Hüftfrakturen sind damit live. Offen: die übrigen sieben abweichenden Kriterien; Verschraubung und Totalendoprothese als Verfahren bei Schenkelhalsfraktur; Ersatz der Platzhalter im Literaturfeld.

