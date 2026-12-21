# Auftrag UC-E – Stufe C: Hauptdiagnose aus den Daten, Baustein-Index, entfallende Textstelle beim Stellschrauben-Zusatz

Stand: 21.12.2026 · Freigabe des Autors 21.12.2026 (`vorschlag-uc-op-texte-stufe-c.md` „Texte so nehmen“, `vorschlag-uc-stufe-c-brief-aufklaerung.md` „Freigabe“) · Bezug: Commit 1f2cbfe · Betrifft nur `app.html`; alle Texte, Kodes und der Auswahlbaum kommen aus den Daten

## Datenstand (liegt auf dem Mac in `data/` bzw. `zuordnung/`; Prüfsummen vor dem Start vergleichen)

| Datei | md5 | Neu |
|---|---|---|
| `data/optexte.json` | 60cb134f | 20 Bausteine in `T` (+`T_STAND`), 20 Einträge `UC_EINGRIFFE` mit neuem Feld `hd` {code, desc}, `UC_TEXT_MAP`, Zusätze `spongiosa_mt5`, `spongiosa_tibia`, neues Feld `UC_TOGGLES.syndesmose.ersetzt`, Lagerungen und Verbände `osg_bauch`, `fuss_seite`, `osg_fix`, `diagnoseDativ` für sechs Kodes, `UC_AUSWAHL`: Region „Sprunggelenk und Fuß“ mit neun Frakturen (sieben neu bzw. erweitert); sonst byte-gleich cb05c1bb |
| `data/diagnosen.json` | 06a5a261 | sechs UC-Diagnosen `fx_innenknoechel`, `fx_bimalleolaer`, `fx_trimalleolaer`, `fx_pilon`, `fx_talus`, `fx_calcaneus`; `fx_metatarsale5` mit drei OP-Methoden; Gruppe „Sprunggelenk und Fuß“ mit neun Diagnosen |
| `data/opmethoden.json` | c36a9dbc | 20 Zeilen in `OPS` (`uc: true`), `AUFKLAERUNG_MAP` dazu |
| `data/aufklaerung.json` | d55ff029 | Gruppen `uc_sprunggelenk_dorsal`, `uc_mt5`, `uc_pilon`, `uc_talus`, `uc_calcaneus`; 20 Eingriffe, Alternativen und Kontextnamen der sieben Diagnosen |
| `zuordnung/implantat_zuordnung.json` | 041f0efa | vier Katalogzeilen ohne Preis, sieben Eingriffe, `MAPPING_UC` für 20 Schlüssel |
| `data/opsteuerung.json` | 80d26c87 | unverändert |

Die 20 Schlüssel: `innenkn_schr`, `innenkn_zugg`, `bimall_einf_pl`, `bimall_einf_wsp`, `bimall_einf_zugg`, `bimall_mehr_pl`, `bimall_mehr_wsp`, `bimall_mehr_zugg`, `trimall_einf_vpl`, `trimall_einf_vschr`, `trimall_mehr_vpl`, `trimall_mehr_vschr`, `mt5_schr_perk`, `mt5_schr_offen`, `mt5_zugg`, `pilon_fix`, `pilon_wsp`, `talus_schr`, `calc_wsp`, `calc_schr_perk`.

## Befund mit dem heutigen Code (Prüfstand `c1f2_c`, Code 1f2cbfe, Daten wie oben)

Auswahlbaum, OP-Text, Lagerung, Verband, Nachbehandlung, Zusätze, Fallsteuerung (auch Kette I20 für `mt5_schr_perk`: H-DRG I20Q), Material, Brief (19 neue Briefe), Aufklärung: laufen ohne Codeänderung. Die 26 bisherigen UC-Kombinationen, 14 Zusatz-Fälle, 36 UC-Briefe, 111 Fuß-Briefe, 111 Erlöskarten und 30 Fuß-OP-Berichte sind zeichengleich. Drei Punkte braucht der Code:

- Die Hauptdiagnose der UC-Eingriffe steht im Code (Z. 7763 ff., Regeln nach Schlüsselanfang). Für die 20 neuen Schlüssel fehlt sie: der ICD-Block bleibt leer, und die Indikation lautet „… stellte sich nach Unfall mit rechts vor.“
- Selbsttest (16): 20 Fehler „… → kein Eintrag im BAUSTEIN_INDEX“.
- Schon heute widersprüchlich: Mit dem Zusatz „+ Stellschraube Syndesmose“ steht im Bericht erst „Hakenzugtest: Die Syndesmose ist stabil …“ und im Zusatzabsatz „Die Syndesmose ist instabil …“.

## Punkte

1. **Hauptdiagnose aus den Daten:** Hat `UC_EINGRIFFE[ucOp].hd` einen `code`, kommt die Hauptdiagnose von dort (`{hd:true, code: hd.code + Seitenkennzeichen, desc: hd.desc}`); die Regeln nach Schlüsselanfang bleiben als Rückfall für Einträge ohne das Feld. Zusätze mit `hd` ersetzen die Hauptdiagnose wie heute, `nd` kommt dazu. `{DIAGNOSE}` in der Indikation nimmt wie heute `diagnoseDativ[Kode]`, sonst `desc`.
2. **BAUSTEIN_INDEX:** Zeilen für die 20 Bausteine `ik_schr`, `ik_zugg`, `bimall_einf_pl`, `bimall_einf_wsp`, `bimall_einf_zugg`, `bimall_mehr_pl`, `bimall_mehr_wsp`, `bimall_mehr_zugg`, `trimall_einf_vpl`, `trimall_einf_vschr`, `trimall_mehr_vpl`, `trimall_mehr_vschr`, `mt5_schr_perk`, `mt5_schr_offen`, `mt5_zugg`, `pilon_fix`, `pilon_wsp`, `talus_schr`, `calc_wsp`, `calc_schr_perk` (Muster `klav_draht`; die Texte tragen keine §-Platzhalter).
3. **Feld `ersetzt` an Zusätzen** (Liste von Zeichenketten): Ist der Zusatz aktiv, wird jede dieser Zeichenketten einmal aus dem OP-Text des Eintrags entfernt, bevor die Zusatzabsätze angehängt werden. In den Daten steht das Feld nur bei `syndesmose`: `"Hakenzugtest: Die Syndesmose ist stabil, medial clear space regelrecht, "` (Fibula-Bausteine) und `" Hakenzugtest: Die Syndesmose ist stabil."` (bi- und trimalleolär). Kommt eine Zeichenkette im Text nicht vor, passiert nichts.
4. **Selbsttest:** (22b) zusätzlich als Fehler: Eintrag ohne Hauptdiagnose (weder `hd` noch eine Regel nach Schlüsselanfang greift); als Hinweis: Zusatz mit `ersetzt`, von dem bei einem Eintrag, der ihn führt, keine Zeichenkette im Text vorkommt.

Nicht ändern: Auswahlbaum, Matrixauflösung, Brief, Fuß-, Endo-, ME-, Kontroll-, ZNA-Pfade, alle Texte und Daten.

## Erwartete Ergebnisse (Prüfstand)

- OP-Bericht → UC → Sprunggelenk und Fuß → Trimalleoläre Sprunggelenkfraktur → einfach → „hintere Kante: Platte von posterolateral“: ICD S82.82 R „Trimalleolarfraktur“ (HD); Indikation „… stellte sich nach Unfall mit Trimalleolarfraktur rechts vor.“; Lagerung in Bauchlage; Karte „Keine H-DRG – ausschließlich reguläre DRG I13E“; Kodes 5-793.3r, 5-793.1n, 5-793.3n.
- Pilon → winkelstabile Platte: ICD S82.38 R, Indikation „… mit distaler Tibiafraktur mit Gelenkbeteiligung rechts …“; Fixateur externe: Lagerung ohne Blutsperre, Verbandzeile „Abschlussdesinfektion, Entlagerung. …“, keine Ruhigstellungs-Chips.
- Fraktur Metatarsale-5-Basis → Schraube perkutan: ICD S92.3 R, Indikation „… mit Fraktur der Basis des fünften Mittelfußknochens rechts …“, Kette I20, H-DRG I20Q; Schraube offen: keine H-DRG, I20F, Zusatz „+ Spongiosa“ (5-784.0v).
- Calcaneus → winkelstabile Platte: S92.0 R, Seitenlage, I20D; Talus: S92.1 R, I20F; Innenknöchel Schrauben: S82.5 R, H-DRG I13O; Zuggurtung: keine H-DRG, I13G; bimalleolär: S82.81 R, „… mit Bimalleolarfraktur …“.
- Außenknöchelfraktur → einfach → Platte + „+ Stellschraube Syndesmose“: der OP-Text endet vor dem Zusatzabsatz mit „… Abschließende BV Kontrolle, Blutstillung.“; ohne Zusatz zeichengleich mit heute. Bimalleolär + Stellschraube: Schlussabsatz endet mit „… der mediale Gelenkspalt regelrecht.“
- Die 26 bisherigen Kombinationen zeichengleich bis auf die Fälle mit Stellschrauben-Zusatz (nur die entfallene Stelle). 36 bisherige UC-Briefe, Fuß-Briefe, Erlöskarten, Fuß-OP-Berichte zeichengleich.
- Selbsttest 0 Fehler: (16) 0, (22b) 0, (22d) 0, (22c) 6 Hinweise (5-784.0n dazu), (21) 0. 2026-Rückfall unverändert.

## Was in den Daten über die freigegebenen Vorschläge hinausgeht (zur Kenntnis des Autors)

Calcaneus perkutan mit 7,0-mm-Schrauben (Katalog) statt 6,5 mm; Zusatz Spongiosa am Metatarsale mit dem Vorsatz „Zusätzlich Spongiosaplastik:“ (der Absatz steht hinter dem OP-Text); kein Spongiosa-Zusatz am Calcaneus (kein freigegebener Text); Nachbehandlung Fixateur („Hochlagerung und Thromboseprophylaxe, tägliche Pin-Pflege. CT zur Planung, die endgültige Osteosynthese erfolgt nach Abschwellung der Weichteile.“); im Brief neutrale Grundsätze „Es besteht eine bimalleoläre/trimalleoläre Sprunggelenkfraktur.“ statt „stabile Fraktur“, Grundsätze für Pilon, Talus, Calcaneus, Befundlisten für Talus und Calcaneus, „Bis dahin …“ für die Metatarsale-5-Basis, Literaturzeilen. Bei den Fibula-Teilen der zusammengesetzten Texte ist der Schlusssatz des Fibula-Bausteins entfallen (er steht im gemeinsamen Schlussabsatz).

Zuordnungen = Lesung des Auswerters aus dem Definitionshandbuch 2027 (Baukette: 0 Abweichungen, 312 Testfälle); Webgrouper-Prüfung steht aus.

Vollzugsmeldung bitte mit Commit, Diff-Umfang und Abweichungen. Deployment: Code pushen (mit `zuordnung/implantat_zuordnung.json`), danach vier Dateien in den Bucket: `optexte.json` 60cb134f, `diagnosen.json` 06a5a261, `opmethoden.json` c36a9dbc, `aufklaerung.json` d55ff029. Vor dem Push zeigt der Selbsttest mit diesen Daten 20 Fehler in (16) – deshalb erst Code, dann Bucket.
