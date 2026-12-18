# Auftrag an die Code-Sitzung: Umstellung der App auf das Abrechnungsjahr 2027 (Etappe C)

Stand 18.12.2026, Cowork-Sitzung, Entscheidung des Autors: Die App wird jetzt auf 2027 umgestellt (bis Jahresende kaum elektive Eingriffe, Live-Test vor dem 1. Januar; die 2026-Daten wären ab Januar genauso falsch). Fehlende amtliche Werte (LBFW NRW 2027, InEK 2027, Pflegeentgeltwert) stehen als „ausstehend“ in der App; der orange Umbau-Hinweis bleibt eingeschaltet, bis die Webgrouper-Stichproben und die Freigabeliste durch sind. Zeilenangaben auf app.html f8c926f (v2.14). Dieser Auftrag ersetzt `nachtrag-abrechnung-hinweis-umbau.md` (darin enthalten) und setzt die Entscheidungen D4–D9 des Umbauplans um.

Arbeitsregeln: Briefe und OP-Berichtstexte bleiben zeichengleich (keine Erlösaussagen in Texten; Sprachregel Abrechnung). Alle Zahlen aus den Daten, keine Literale. Jede Prüfung auf dem Prüfstand mit den 2027-Dateien aus `Änderungen 2027/04_Daten_2027_Entwurf/`, nicht mit umbenannten 2026-Kopien. Gegenprobe durch die Cowork-Sitzung (Matrizen 111/30, Teststand `t27`), danach Push und Bucket-Upload durch den Autor.

## 0. Dateien 2027 (liegen in `Änderungen 2027/04_Daten_2027_Entwurf/`)

| Datei | Inhalt | Prüfsumme |
|---|---|---|
| `erloes2027.json` | `_HDRG` mit/ohne Übernachtung, `_DRG` mit `abschlagBwr`/`zuschlagBwr`, `GVD`, `HDRG_STRUKTUR`, `_ERLOES_META` (lbfw null) | ea217615 |
| `katalog2027.json` | `_HD` Bitmaske (1 AOP 2 Hybrid 4 Kontext 8 Positivliste), `_HTAB` 149 Tabellen `{name, art, codes, …}` (Band 2: I20-V1–V89, I13, I21, I29, I31 inkl. Zweigtabellen I13-V15–V38; Band 4: AKF08-V1–V19), `_KX` leer | 9a9231a6 |
| `opsteuerung.json` (2027) | `OP_STEUERUNG` (62, mit `kette`, `opsStandard`, `merkblatt`, `aufwertung` 2027), `HDRG_ZWEIGE` (Regeln als Daten, Abschnitt 2), `HDRG_REGELN`, `HDRG_RAHMEN`, `HDRG_FALLREGELN`, `DRG_RANG_LG`, `ME_REGIONEN`; ohne `UGVD_ABSCHLAG`, ohne `HDRG_KOMBI` | d32639de |
| `optexte.json` (2027) | wie 2026, nur `UC_EINGRIFFE` neu: `hdrg`/`basis`/`kette` 2027, Hinweistexte mit `{H:}`/`{HO:}`/`{E:}`, ohne `hdrgE`/`basisE`/`pct` | 07730f32 |
| `hybrid_testfaelle_2027.json` | 299 Fälle mit erwartetem Ergebnis der Regelauswertung (Abschnitt 5) | 9c666a6a |
| `data/merkblaetter/` | `merkblaetter.json` (15 Blätter, Fibula/Haglund Fassung 2) und 15 PDFs | d460eb85 |

Die Namen `opsteuerung.json` und `optexte.json` bleiben (nicht jahreskodiert); die 2026-Fassungen gehen mit dem Umschalt-Commit ins Archiv (`Änderungen 2027/_archiv_2026/`, nicht ins Repo). `katalog2027.json`/`erloes2027.json` laufen über `_JK` wie in Etappe A.

## 1. Konstante, Hinweis, Jahreszahlen

- `window.ABRECHNUNGSJAHR = 2027;` (Z. 140).
- `window.UMBAU_HINWEIS` daneben, Text: „Umstellung auf die Abrechnung 2027 (Dezember 2026): Zuordnungen nach Handbuchlesung, Webgrouper-Prüfung und Freigabe laufen; LBFW NRW 2027 und InEK-Werte fehlen noch. Vor der Abrechnung gegen die amtlichen Unterlagen prüfen.“ Anzeige als oranger Kasten unter jeder Zeile „Abrechnungsjahr“: Sprechstundenbrief, OP-Bericht, UC-Erlöskarte (dort die Zeile „Abrechnungsjahr“ neu, Z. 8265 „Traumatologische H-DRGs 2026“ → `{JAHR}`), Einstellungen als Zeile „Hinweis“. Leer = kein Kasten.
- Feste Jahreszahlen Z. 8244, 8265, 8630 → aus `_ERLOES_META.jahr`. `scripts/check_single_source.py` Regel (d) danach 0 Treffer.
- `APP_VERSION` v2.15.

## 2. Regelauswertung 2027: `HDRG_ZWEIGE` (ersetzt die Kodelisten in HDRG_REGELN/HDRG_KOMBI/HDRG_FALLREGELN)

`opsteuerung.json.HDRG_ZWEIGE` enthält die Bedingungsketten des Handbuchs als Daten; Referenz und Prüfinstanz ist `zweige_eval.py` (ca. 50 Zeilen Python, gleiches Verzeichnis). Bitte als `window._zweigeBewerten(kette, fall)` in app.html nachbauen:

Ausdrücke (Tabellen aus `_HTAB[name].codes`; fehlende Tabelle = leer): `["pr", T]` Prozedur des Falls in T; `["prAusser", T1, T2]` in T1 und nicht in T2; `["prZwei", T1, T2, …]` Kodes aus mindestens zwei Tabellen; `["anzahl", T, n]` mindestens n Kodes aus T; `["dg", T]` Haupt- oder Nebendiagnose in T; `["dgAusser", T1, T2]`; `["hd", T]` Hauptdiagnose; `["dgZwei", T1, T2]`; `["alterUnter", n]`; `["beidseits", T]` Fall beidseits und Kode aus T; `["und", …]`, `["oder", …]`, `["nicht", x]`; `true`/`"sonst"`.

Ablauf je Kette (`ketten[kette]`): (1) `eingriffe` (nur I20): ohne Kode aus I20-V13 keine Fußkette; (2) Zweig: erste Route mit erfüllter Bedingung bestimmt die Basis-DRG (`drg`), Route `"sonst"` ohne Bedingung; (3) Ausschlüsse sammeln: `allgemein` (Tagesdifferenz > 2 bzw. ≥ 3 Belegungstage, PCCL ≥ 3), jede `vorbau`-Zeile mit nicht erfüllter Bedingung (`grund`), Kontextprozedur des Zweigs (`kontext`-Tabelle), `akf08.bedingung`; (4) ohne Ausschluss: erste erfüllte `stufe` des Zweigs ist die Hybrid-DRG, Same-Day-Kürzel aus `_HDRG[h].kuerzelOhne`. Ergebnis `{hybrid, drg, zweig, grund, sameday}`.

Fall = `{codes: [alle OPS des Falls], hd, nd: [], alter, beidseits, pccl, tagesdifferenz}`. Im Sprechstundenbrief fehlen die Hauptkodes: dort `codes = OP_STEUERUNG[k].opsStandard` plus die gewählten Zusatzkodes (Chips, Modifikatoren); im OP-Bericht die tatsächlich angeklickten Kodes plus `opsStandard` des Haupteingriffs, sofern nicht bereits angeklickt. `kette` aus `OP_STEUERUNG[k].kette` (Fuß „I20“, Fibula „I13“) bzw. `UC_EINGRIFFE[k].kette` („I13“, „I21M“, „I29M“, „I31N“). Olekranon: Kette nach Implantat/Frakturform wie bisher (I21M einfache Fraktur Schraube/Zuggurtung, I31N winkelstabil oder Mehrfragment), Vermerk „Webgrouper-Stichprobe 7“.

`hdrgAuswertung` (Z. 1865) nimmt bei vorhandenem `HDRG_ZWEIGE` diesen Weg; die 2026-Pfade (`regel.kontext`, `aufwertung` mit `partner`, `HDRG_KOMBI`, `HDRG_FALLREGELN.akf08.prozeduren`, `beidseitsSperre` mit Kodeliste, Altersperre `u18`) bleiben nur für Daten ohne `HDRG_ZWEIGE` (2026) erhalten. Die Anzeige „Was den Erlös verändert“ liest `OP_STEUERUNG[k].aufwertung.triggers` (Klartext, `code` kann leer sein) und die Kontexttabellen des Zweigs.

## 3. Erlöskarten (Sprechstundenbrief Z. 4539 ff., OP-Bericht Z. 7956 ff., UC Z. 8265 ff.)

- Hybrid-Spalten 2027: „ohne Übernachtung“ (`_HDRG[h].ohne`, Kürzel `kuerzelOhne`) und „mit Übernachtung“ (`mit`, bis zwei Belegungstage), dann „stationär ab 3 Belegungstagen“ = Basis-DRG des Zweigs voll. Ohne Hybrid (Ausschluss): Grund aus `grund` als Satz, stationär 1 Belegungstag gekürzt, ab 2 Belegungstagen voll.
- D8: Kürzung aus den Daten: `_KZT(code, tage) = round(voll − abschlagBwr × LBFW × fehlendeTage)`; `UGVD_ABSCHLAG` entfällt für 2027 (bleibt für 2026-Daten). D4: `_E`, `_KZT`, `_fx` (R1/R1b mit `M.lbfw`) liefern bei `lbfw == null` `null` bzw. „ausstehend“ statt 0 € oder „NaN €“ (Befund B der Gegenprobe vom 18.12.).
- D6: Altersfeld und Pflegegrad-Kriterium entfallen in allen drei Modulen (Z. 1619, 3814, 4139, 6644, 7338, 7784, 6743, 7965–8004, 8131); `HDRG_RAHMEN` 2027 aus den Daten anzeigen. Alter geht nur noch als Zahl in die Route „alterUnter 16“ ein: Feld „Alter (Jahre)“ als Zahl mit Vorgabe 40, kein Ausschluss.
- D7: Beidseits je Kode gegen die Tabelle der Kette (`HDRG_FALLREGELN.beidseits.tabellen`); Hinweis „zweiter Fuß als eigener Fall frühestens ab Tag OGVD+1“ aus `GVD`.
- D9: `_HTAB[name].codes` an allen Lesestellen (Z. 1672, 1690, 1705, OPS-Zuordnung Z. 8734, neu D7). Ohne diese Änderung stürzt der OP-Bericht mit Katalog 2027 ab (Befund A).
- Merkblatt-Zeile auch in der UC-Erlöskarte (unter „Abrechnungsjahr“), Schlüssel `UC_EINGRIFFE[k].merkblatt` bzw. OPS; optional Befund D (ME-Fälle ohne Erlöskarte).
- UC-Modul: `hdrgE`/`basisE`/`pct` entfallen (Z. 7068–7071 nur noch Daten); Prüfkasten „H-DRG-Fähigkeit“ ohne Alter und Pflegegrad, mit Zeile „Schnittbildgebung (CT/MRT/Szintigraphie/PET)“ nur bei Kette I29M (Tabelle I29-V5), Spongiosa als AKF08-Ausschluss (`kontextOps` bleibt, `kontextHinweis` anzeigen). Fibula: drei Wege I13O/I13N/I13M nach Frakturform und Implantat (`uc-hybrid-2027.md` Nachtrag 8), die Kette I13 rechnet das.

## 4. OPS-Code Zuordnung und Einstellungen

Überschriften mit `{JAHR}` (erledigt in f8c926f). Treffer zeigen Katalogflags 2027 und, wenn der Kode in einer Zweig- oder Stufentabelle steht, die Tabellennamen (`_HTAB`-Suche über alle Tabellen, Anzeige „steht in I20-V18 (Positivliste), I20-V59 (Stufe Q)“ mit `name` aus `_HTAB`). Einstellungen: Zeile „Regelstand“ = `opsteuerung.json._kommentar[0]` gekürzt, „Erlösdaten“ = `_ERLOES_META.stand`.

## 5. Selbsttest

- Prüfung 18 (Abrechnungsjahr) grün mit Konstante 2027 und beiden 2027-Dateien.
- Neu Prüfung 20 „Regeln 2027“: jede in `HDRG_ZWEIGE` genannte Tabelle existiert in `_HTAB` (fehlende Diagnosetabellen I13-V5–V10, V20, V22, V35 sind als leer bekannt → Hinweis, nicht Fehler); jede `OP_STEUERUNG[k].hdrg` steht in `_HDRG`; jede `kette` existiert; `opsStandard` ergibt mit `_zweigeBewerten` genau `hdrg` (sonst Fehler mit Eingriff, Erwartung, Ergebnis, Grund).
- Neu Prüfung 21 „Testfälle 2027“: `hybrid_testfaelle_2027.json` (Repo-Root, 299 Fälle) gegen `_zweigeBewerten`: Abweichungen als Fehler mit Nummer. Erwartung: 299/299.
- Prüfung 19/19a wie gehabt; mit Konstante 2027 keine Jahr-Hinweise mehr.

## 6. Abnahme (Code-Sitzung), danach Gegenprobe (Cowork)

Prüfstand mit Konstante 2027 und den Dateien aus Abschnitt 0: Selbsttest 0 Fehler (20 und 21 grün, bekannte Hinweise 4a/7a/19a-Lapidus); Chevron im Sprechstundenbrief: „I20Q 1.241,18 € ohne / 1.531,80 € mit Übernachtung / I20F ausstehend“ plus Merkblatt-Zeile; OP-Bericht Chevron + Weil 1 Os → I20N; Chevron + Sehnentransfer → keine Hybrid, Grund „Kontextprozedur I20-V33 (5-854.2c)“; Lapidus ohne 5-788.40 → keine Hybrid, Grund Positivliste; Weber B einfach winkelstabil → I13O, Mehrfragment Platte → I13N, Mehrfragment winkelstabil → I13M; Klavikula + CT → keine Hybrid; Radius distal + Ulna → keine Hybrid; beidseits Chevron → keine Hybrid, Calcaneoplastie beidseits → I20Q; Alter 12 Arthrorise → I20N; Konsole leer. Mit Konstante 2026 und 2026-Dateien: Matrizen zeichengleich zu f8c926f (Rückfallpfad bleibt). Am Handy prüfen: Chevron-Erlöskarte mit orangem Hinweis, Merkblatt-Zeile, „ausstehend“ bei der vollen DRG.

Vollzugsmeldung bitte mit Commit, Zeilen der neuen Funktionen und Ergebnis der Prüfungen 20/21.
