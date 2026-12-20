# Auftrag UC-A an die Code-Sitzung: Sprechstundenbrief Unfallchirurgie (20.12.2026)

Grundlage: `konzept-uc-sprechstundenbrief.md`, `vorschlag-uc-sprechstundenbrief-texte.md` (neun Diagnosen, vom Autor am 20.12.2026 mit „Baue UC-Diagnosen auch“ freigegeben), app.html Commit 940445f (nach C.7, falls C.7 zuerst läuft; Zeilenangaben beziehen sich auf 940445f). Ein Commit, eine Vollzugsmeldung. Der UC-Brief nutzt den Fuß-Brief; es gibt keinen neuen Brieftyp, keine neuen Farben, keine neuen Karten.

## Daten (liegen bereit, nicht Teil des Auftrags)

`data/diagnosen.json` (ffbb3d32) und `data/opmethoden.json` (65a774d3), erzeugt aus `06_UC/entwurf/`, bestehende Einträge byte-gleich. Neu darin:

- `DIAG` um neun Einträge (`fx_radius_distal`, `fx_aussenknoechel`, `osg_aussenband_akut`, `fx_klavikula`, `fx_humerus_proximal`, `fx_metatarsale5`, `fx_metacarpale5`, `fx_olekranon`, `fx_radiuskoepfchen`), je mit den Fuß-Feldern (`label`, `diagnoseText`, `lokBeschwerden`, `konservativ`, `befunde`, `opMethoden`, `sono`, `bildBefunde`, `literatur`) und neu `fachrichtung: "uc"`, `icd` (Seitenkennzeichen hängt der Code an), `unfall` (Liste), `klassifikation` (Liste `{id,label,satz}`, genau ein Chip), `entscheidung` (Liste `{id,label,satz}`, Mehrfachauswahl, Sätze im Dativ nach „mit“), `konservativPfad` (Satzteil nach „Wir empfehlen“), optional `ueberweisung` (Diagnosen ohne `opMethoden`).
- `DIAG_GRUPPEN` um `{titel: "Frakturen", fachrichtung: "uc", diagnosen: [...]}`; die Fuß-Gruppen haben kein Feld `fachrichtung` (gilt als „fuss“).
- `BRIEF_UC` (Satzschablonen `anamnese`, `arbeitsunfall`, `therapieKonservativ`, `therapieOperativ`, `therapieUeberweisung`, `procedereKonservativ`, `procedereOperativ`, `procedereUeberweisung`, `au`; Platzhalter `{UNFALL}`, `{ZEIT}`, `{LOK}`, `{PFAD}`, `{KRITERIEN}`, `{EINGRIFF}`, `{UEBERWEISUNG}`) und `UNFALL_ZEIT` (Zeitchips, „__“ bleibt Lücke).
- `OPS` um 18 Einträge mit den Schlüsseln aus `UC_EINGRIFFE` (`k`, `b`, `r`, `t`, `uc: true`); `AUFKLAERUNG_MAP` um dieselben 18.
- `PATIENT_DIAGNOSE_MAP` bekommt keine UC-Einträge: kein Patienten-QR, kein Fußtrack-Link (Vorgabe des Autors).

Reihenfolge beim Deployment: zuerst app.html pushen (der neue Code blendet UC-Gruppen im Fuß-Pfad aus und zeigt im UC-Pfad bis zum Upload „keine Diagnosen geladen“), dann die beiden Dateien in den Bucket. Mit altem Code würde die Gruppe „Frakturen“ im Fuß-Pfad erscheinen; deshalb nicht umgekehrt.

## 1. Fachrichtung „Unfallchirurgie“

Dritter Chip „🩹 Unfallchirurgie“ in der Fachrichtungszeile (nach C.7 neben Fuß und Endoprothetik; ohne C.7 an derselben Stelle, Z. 4482–4491), `GB(pfad === "uc")`. Klick: `setPfad("uc")`, Diagnosen, OP-Methoden, Leidensdruck, konservative Vorbehandlung und die Sonder-Flows zurücksetzen (wie der Endo-Chip, Z. 4490). Der Fuß-Chip führt aus „uc“ zurück wie aus den Sonder-Flows. Kopfzeile Z. 4463: `pfad === "uc" ? "Unfallchirurgie" : …`. `resetAll` setzt den neuen Zustand (Abschnitt 3) zurück.

## 2. Diagnosegruppen nach Fachrichtung

`DIAG_GRUPPEN` (Z. 1500–1510) übernimmt `fachrichtung` aus den Daten (Standard „fuss“). Das Akkordeon Z. 4570–4597 zeigt nur Gruppen mit `fachrichtung === (pfad === "uc" ? "uc" : "fuss")`; die „Weitere“-Logik bleibt (UC-Schlüssel stehen in ihrer Gruppe). Der UC-Pfad nutzt dasselbe Akkordeon, dieselben `diagnosen`, `togDiag`, `opMethodenKarte` und die Befundchips (`availBef`, Z. 3756 ff., liest `DIAG[d].befunde` unverändert). Max. 2 Diagnosen wie beim Fuß. Ist im UC-Pfad keine Gruppe vorhanden (alter Bucket-Stand), steht an der Stelle des Akkordeons der gelbe Hinweis „UC-Diagnosen nicht geladen (diagnosen.json ohne Gruppe Frakturen)“.

## 3. Vier neue Chipblöcke (nur bei gewählter UC-Diagnose)

Zustand: `ucUnfall` (String), `ucZeit` (String), `ucKlass` (Objekt Diagnose → id), `ucKrit` (Objekt Diagnose → Liste), `ucBG` (bool). Stil: Chips `C(...)` wie im Endo-Zweig, Beschriftungen `cat`.

- ① Anamnese: statt Dauer/Einheit/Häufigkeit/Auftreten (Sektion „① Anamnese“ Z. 5370–5377, die Fuß-Blöcke bleiben für Fuß) die Zeile „Unfallhergang“ (Chips aus `DIAG[d].unfall`, einer wählbar, Freitext „__“ erlaubt) und „Zeitpunkt“ (Chips aus `UNFALL_ZEIT`), dazu ein Toggle „Arbeitsunfall“. Belastung, Leidensdruck und konservative Vorbehandlung bleiben wie beim Fuß.
- ③ Bildgebung: zusätzlich „Klassifikation“ (Chips aus `DIAG[d].klassifikation`, genau einer). Die vorhandenen Bildgebungs-Chips (Röntgen, CT, MRT, Stressaufnahme) bleiben.
- ⑥ Therapie: über der OP-Methoden-Karte die Zeile „Entscheidungskriterien“ (Chips aus `DIAG[d].entscheidung`, mehrere). Die OP-Methoden kommen wie beim Fuß aus `DIAG[d].opMethoden` mit `OPS[k].k` als Beschriftung; bei `olekranon_einf`/`olekranon_mehr` darunter die Variantenchips aus `UC_EINGRIFFE[k].varianten` (wie im OP-Bericht, Zustand `olekOSE`-analog `ucVar`).

## 4. Brieftext im UC-Pfad

Im Briefaufbau (Z. 4080 ff., Fuß-Zweig) für Diagnosen mit `fachrichtung === "uc"`:

1. Diagnosezeile wie Fuß: `DIAG[d].diagnoseText` + Seite + ` (ICD+Seite)`; ICD = `DIAG[d].icd` + `R`/`L`/`B`.
2. Anamnese: `BRIEF_UC.anamnese` mit `{UNFALL}` (Chip oder Freitext, bei leer „einem Unfall“), `{ZEIT}` (Chip, bei leer „“), `{LOK}` = `lokBeschwerden`; bei `ucBG` dahinter `BRIEF_UC.arbeitsunfall`. Dann Belastung, Leidensdruck, konservative Vorbehandlung, Risiken wie beim Fuß.
3. Befund: wie Fuß (Chips positiv/negativ, Freitext).
4. Bildgebung: wie Fuß; `bildBefunde` mit `{KLASSIFIKATION}` = Satz des gewählten Klassifikationschips (ohne Chip bleibt „{KLASSIFIKATION}“ als „__“).
5. Sonographie, Diagnostik wie Fuß.
6. Therapie: Kriterien = Sätze der gewählten `entscheidung`-Chips, verbunden mit Komma und „und“. Fälle: (a) keine Kriterien → `therapieKonservativ` mit `{PFAD}` = `konservativPfad`; (b) Kriterien und OP-Methode gewählt → `therapieOperativ` mit `{KRITERIEN}` und `{EINGRIFF}` = `OPS[k].b`, danach der Risikosatz wie beim Fuß aus `OPS[k].r` und die konservativen Alternativen aus den gewählten `konservativ`-Chips; (c) Kriterien, aber Diagnose ohne `opMethoden` oder keine Methode gewählt → `therapieUeberweisung` mit `{UEBERWEISUNG}` = `DIAG[d].ueberweisung` (fehlt das Feld: „Die Entscheidung über eine operative Versorgung erfolgt in der Wiedervorstellung.“).
7. Procedere: (a) `procedereKonservativ`, (b) `procedereOperativ`, (c) `procedereKonservativ` + `procedereUeberweisung`; immer `au` als letzte Zeile.
8. Keine Zeile „Elektive operative Option“ mit Vitamin-D-Satz (Z. 4091–4095, Fuß), keine QR-Zeile, kein Hinweis „ohne Patientenartikel“ (Z. 4839: `diagOhneZiel` für UC-Diagnosen leer lassen).

Zwei Diagnosen: Abschnitte je Diagnose nacheinander wie beim Fuß. Word-Export und Kopieren unverändert.

## 5. Erlöskarte im UC-Pfad

`opMethodenKarte` (Z. 3342) und die Erlössimulation lesen heute `OP_STEUERUNG[key]`. Für Schlüssel in `UC_EINGRIFFE` stattdessen die UC-Rechnung des OP-Berichts: die Berechnung aus `ucErloesData` (Z. 7596–7632: Kette, `_zweigeBewerten`, `_H`/`_E`, Kontextkodes, Merkblatt) in eine Funktion `ucErloesFuer(key, variante, ausschluss)` auslagern, die beide Module nutzen; der OP-Bericht bleibt dabei zeichengleich (Gegenprobe). Darstellung in der vorhandenen Karte des Sprechstundenbriefs (ambulant/mit Übernachtung/stationär, Konstellationen mit und ohne Kontextprozedur, Merkblatt-Link, Hinweise `hint`/`kodier`), Materialkosten entfallen, bis die Implantatzuordnung UC kennt (Stufe B). Ausschlüsse wie im OP-Bericht nur PCCL und Beidseits (Seite „Bds.“ → beidseits).

## 6. Selbsttest

- (2) „OPS-Schlüssel ohne Eintrag in OP_STEUERUNG“: Schlüssel mit `OPS[k].uc` oder in `UC_EINGRIFFE` ausnehmen (sonst 18 Hinweise).
- Neu (22) „UC-Diagnosen: Felder und Verweise“, Art Fehler: jede Diagnose mit `fachrichtung uc` hat `icd`, `unfall`, `klassifikation` (≥ 2), `entscheidung` (≥ 1), `konservativPfad`, `befunde`; jeder `opMethoden`-Schlüssel steht in `UC_EINGRIFFE` und in `OPS`; jede Diagnose ohne `opMethoden` hat `ueberweisung`; `BRIEF_UC` hat alle neun Schablonen; `sono`-Strukturen existieren. Erwartet am heutigen Stand: 0.

## 7. Gegenprobe (Cowork)

Prüfstand mit dem Commit und den beiden Datendateien: 111 Fuß-Briefe und Erlöskarten gegen c940445f zeichengleich (Fuß darf sich nicht ändern), 30 OP-Berichte gleich, 21 UC-OP-Berichte gleich; UC-Briefe: je Diagnose konservativ und operativ (18 Briefe) gegen `06_UC/entwurf/musterbriefe.txt` dem Sinn nach, Erlöskarten der UC-Methoden gegen `probe_uc.js`; Rückfall 2026 unverändert; Selbsttest (2) 0, (22) 0.

Vollzugsmeldung bitte mit Commit-Hash und Fundstellen; Deployment app.html, danach Bucket `diagnosen.json` und `opmethoden.json`.
