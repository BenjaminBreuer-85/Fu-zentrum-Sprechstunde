# Auftrag Etappe A an die Code-Sitzung: Abrechnungsdaten auf eine Quelle, Datenmodell 2027 lesbar, 2026 zeichengleich

Stand 17.12.2026, freigegeben vom Autor (Umbauplan Fassung 2, Entscheidungen D1–D5). Grundlage: `umbauplan-abrechnung-2027.md` Abschnitte 2 und 3, `uebersicht-abrechnung-2027.md` Abschnitt 1. Datei `app.html` Commit f1cd8c3 (866.106 Byte, md5 bca2b314…), Zeilenangaben darauf. Ein Commit, eine Vollzugsmeldung.

Ziel: Nach diesem Auftrag enthält der Code keine Beträge, keine DRG-Namen in Anzeigetexten und keine Jahreszahlen außer einer Konstante. Er liest das heutige Datenmodell 2026 und das neue Datenmodell 2027 (kommt per Datenschritt), und mit den unveränderten 2026-Dateien im Bucket sind Briefe, OP-Berichte, Fallsteuerung und Erlöskarten zeichengleich zu f1cd8c3. Der Jahreswechsel ist danach ein Datenschritt plus eine Konstante.

Nicht Teil dieses Auftrags: 2027-Zahlen, neue Regeln (Band 4), Zuordnung der Eingriffe zu den sieben Hybrid-DRGs. Keine Änderung an den Datendateien durch den Code.

## 1. Jahreskonstante und Loader

- Neben `APP_VERSION` (Z. 11131): `const ABRECHNUNGSJAHR = 2026;` mit Kommentar „Jahreswechsel: 2027-Dateien im Bucket, dann hier umstellen (Umbauplan 2027, D2)“.
- `GROUPS` (Z. 176): `"katalog"+ABRECHNUNGSJAHR`, `"erloes"+ABRECHNUNGSJAHR` statt der festen Namen; alle Zugriffe `D.katalog2026` / `D.erloes2026` / `window._DATA.erloes2026` (Z. 225–231, 1522, 1748, 6234, 10886 und weitere) über zwei Hilfen `datenKatalog()` / `datenErloes()`, die den Jahresschlüssel bilden.
- Selbsttest (Block ab Z. 10886, Prüfungen bis Nr. 15): neue Prüfung „Jahr“: `_ERLOES_META.jahr`, `_KATALOG_META.jahr` und `ABRECHNUNGSJAHR` müssen gleich sein, sonst Fehler. Neue Prüfung „Literale“: siehe Punkt 8.
- Anzeige „Abrechnungsjahr <JAHR>“ als Textzeile im Kopf der Erlöskarte des OP-Berichts (bei Z. 7799) und der Fallsteuerung des Sprechstundenbriefs (bei Z. 4841), sowie in Einstellungen → Über neben Version und Stand.

## 2. Hybrid-Beträge: ein Helfer, zwei Datenformate

Neue Funktion neben `window._E` (Z. 136):
```
window._H = function(code, weg){   // weg: "ohne" | "mit"
  var h = window._HDRG[code]; if(!h) return null;
  if (h.pauschale != null) return h.pauschale;            // Format 2026
  return weg === "ohne" ? h.ohne : h.mit;                  // Format 2027
};
window._HB = function(code){ var h=window._HDRG[code]; return h ? (h.basis || (window._HYBRID_BASIS||{})[code] || null) : null; };
window._HK = function(code){ var h=window._HDRG[code]; return h && h.kuerzelOhne ? h.kuerzelOhne : null; };
```
Alle neun `.pauschale`-Zugriffe (Z. 150, 155, 159, 1176, 1757, 1766, 4367, 6649, 6756) auf `_H(code, weg)` umstellen. Wo der Weg heute keine Rolle spielt (2026: beide gleich), gilt `"mit"` als Vorgabe, in der Spalte „Ambulant“ der Erlöskarten `"ohne"`.

`HYBRID_BASIS` (Z. 1471) wird zu `window._HYBRID_BASIS` als Fallback für das Format 2026; die Liste `["I20O","I20N","I20M"]` (Z. 1172) und `FUSS_DRG` (Z. 1162 ff.) ermitteln die Fuß-Hybrids aus `Object.keys(window._HDRG)` mit `_HB(k)` in I20x.

`DRG_RANG` (Z. 1427): aus `window._DATA.erloes.HDRG_STRUKTUR.rang`, Fallback auf die heutige Liste, solange der Block fehlt.

## 3. `_KURZ` und `_KX` entfallen (D5)

- `_KURZ` (Z. 140, 155, 231, 6652): die Kurzanzeige (Z. 6652) liest `window._E(drgCode)`; der Zweig `K[code]` in `_fx` (Z. 155) entfällt. `window._KURZ` wird nicht mehr gesetzt; fehlt der Block in den Daten, darf nichts brechen.
- `_KX` (Z. 227, 8734, 10886, 10988): die Markierung in der OPS-Zuordnung (Z. 8734) liest künftig aus `_HTAB`, wenn vorhanden (Kode in Kontextliste, aber nicht in der Teil-Positivliste der angezeigten Hybrid-DRG), sonst aus `_KX` (Format 2026). Selbsttest-Prüfung 8 nur ausführen, wenn `_KX` vorhanden ist.

## 4. Katalog: `_HTAB` und Bit 8 lesen, Fallback bleibt

- Beim Laden: `window._HTAB = KAT._HTAB || null`.
- Positivlisten-Prüfung („Kode ist Fuß-Hybrid“): wenn `_HTAB["I20-V18"]` vorhanden, dessen Liste; sonst wenn Bit 8 gesetzt wird (Format 2027 ohne `_HTAB`), Bit 8; sonst die heutige Heuristik (Bit 2 plus Kodebereich). Die bestehende Funktion `inPositivliste(code)` (Z. 1463) bleibt die einzige Stelle und bekommt diese Reihenfolge.
- Kontextprüfung: wenn `_HTAB` vorhanden, Vereinigung der Listen, die `HDRG_REGELN[hdrg].kontextAusschluss` nennt; sonst Bit 4 wie heute.

## 5. Literale raus (aus Abschnitt 1 der Übersicht)

- Z. 4157, 4172, 5974 „H-DRG I20O · 1.007 €“ / „I20O 1.007 €“: Hybrid-DRG und Betrag aus `OP_STEUERUNG.metallentfernung.zusatzHdrg` (neues Datenfeld, Datenschritt liefert `"I20O"`; bis dahin Fallback „I20O“) und `_H(code,"ohne")`.
- Z. 4112, 5956, 5983, 5993 „führt (ambulant) nach I20O“, „H-DRG I20O möglich“: derselbe Datenwert statt Literal.
- Z. 4306 und 4311 DMMO-Overrides mit `drgE:4710,cm:1.033,ugvd:1,mvwd:3.4` und `drgE:5068,cm:1.111`: Beträge, CM, UGVD, mVD aus `window._DRG["I20D"]` bzw. `["I20C"]`; die Ziel-DRG-Namen in `OP_STEUERUNG.mtp1_arthrodese.dmmoAufwertung` (neues Datenfeld `{3:"I20D", 4:"I20C"}`, Fallback heutige Werte). Die Hinweistexte (Z. 4308, 4313) werden `__fx`-Texte mit Platzhaltern (Punkt 6).
- Z. 5598–5602 DF-Konstellationen `drg`/`drgTraeger`: bleiben als Datenstruktur im Code zulässig? Nein: in `opsteuerung.json` als Block `DF_KONSTELLATIONEN` (Datenschritt; Fallback auf die heutige Liste, solange der Block fehlt). Z. 7729 `"F27B"`/`"F27C"` und Z. 7735 `drgMitBetrag("F27A")`, `("F13B")` lesen daraus.
- Z. 7562 „gruppiert der Fall nach I27E … Hybrid I20O möglich“, Z. 8093 „→ DRG I27E“: DRG-Namen aus `OP_STEUERUNG[k].drg` / `.hdrg` des jeweiligen Eingriffs.
- Z. 4841, 8349 Quellenhinweise „InEK-Werte Datenjahr 2024 (gruppiert nach 2026, abgerufen 04/2026)“: Text aus `_ERLOES_META.quelleDRG`, Jahr aus `_ERLOES_META.jahr`.
- Kommentar Z. 1402 und Z. 1369 (Bundesbasisfallwert ~4.300 €): streichen oder ohne Zahl.

## 6. `_fx` um Platzhalter erweitern

Zusätzlich zu den heutigen Regeln R1–R3 (Z. 138–160) ersetzt `_fx` in `__fx`-Texten: `{LBFW}` → LBFW formatiert, `{JAHR}` → `_ERLOES_META.jahr`, `{E:<DRG>}` → `_E(DRG)` formatiert, `{H:<HDRG>}` → `_H(HDRG,"mit")`, `{HO:<HDRG>}` → `_H(HDRG,"ohne")`, `{B:<HDRG>}` → `_HB(HDRG)`. Fehlt ein Wert: „ausstehend“ (D4). Alte Texte ohne Platzhalter laufen unverändert.

## 7. Erlöskarten: drei Wege (D1)

- OP-Bericht Fuß (Z. 7799–7801): Spalte „AMBULANT“ zeigt `_H(hdrg,"ohne")` und, wenn `_HK(hdrg)` vorhanden, das Same-Day-Kürzel in Klammern; Spalten „1 NACHT“ und „2 NÄCHTE“ zeigen `_H(hdrg,"mit")`. Mit 2026-Daten sind alle drei gleich und die Darstellung bleibt zeichengleich (kein Kürzel vorhanden).
- Kopiertext der Erlösübersicht (Z. 6795 ff. UC, entsprechend Fuß): bei Format 2027 beide Beträge mit Beschriftung „ohne Übernachtung (<Kürzel>)“ / „mit Übernachtung“; bei Format 2026 unverändert.
- Sprechstundenbrief-Fallsteuerung (Z. 4367 ff.): gleiche Logik, Hybrid-Zeile zeigt bei Format 2027 beide Beträge.
- UC-Modul (Z. 6754–6770, 8143–8214): `hdrgE`, `basisE`, `pct` aus `_H`/`_E` berechnen; die Felder in `UC_EINGRIFFE` dienen nur noch als Fallback, wenn der Kode in `_HDRG`/`_DRG` fehlt (so wie Z. 6754 es schon beschreibt), und werden im Datenschritt entfernt.

## 8. Prüfskript gegen Literale

Neu `scripts/check_single_source.py`: liest `app.html` und alle `data/*.json` (lokal), meldet (a) Beträge der Form `\d{1,2}\.\d{3} €` oder `\d{3,4} €` in Code-Zeilen und in JSON-Strings, die nicht in einem `__fx`-Text stehen, (b) DRG-Namen `[A-Z]\d{2}[A-Z]` in JSX-Anzeigetexten (zwischen `>` und `<`) außerhalb von Daten, (c) Jahreszahlen `20\d\d` in Dateinamen des Loaders außer über `ABRECHNUNGSJAHR`. Ausnahmen in einer kleinen Liste im Skript (Kommentare, `_kommentar`-Blöcke). Ziel nach diesem Auftrag: 0 Treffer in `app.html`; Treffer in den JSON-Dateien werden gelistet und im Datenschritt beseitigt. Im Selbsttest eine Prüfung „Literale im Code“ mit demselben Regex über den eigenen Quelltext (`document.documentElement.outerHTML` ist nicht der Quelltext; daher nur die JSON-Texte prüfen, der Code-Teil läuft im Skript).

## 9. Version

`APP_VERSION` hoch, `APP_STAND` Dezember 2026.

## Nichts anderes

Brieftexte, OP-Texte, Textbausteine, EKIT, Kodierung, Materialsätze, Preise, Layout unverändert. Keine Änderung an `data/*.json`.

## Abnahme (Cowork-Prüfstand, Daten 2026 unverändert)

(1) 111 Brief-Referenzfälle und 30 OP-Bericht-Kombinationen zeichengleich zu f1cd8c3. (2) Erlös-Matrix (neu): je OP-Bericht-Kombination der Text der Erlöskarte und der Kopiertext „Erlösübersicht“, zeichengleich zu f1cd8c3; je Sprechstundenbrief-Fall mit Fallsteuerung die Hybrid- und DRG-Zeilen zeichengleich. (3) Metallentfernung mit Zusatzeingriff: „H-DRG I20O · 1.007 €“ weiterhin so angezeigt, jetzt aus Daten. (4) MTP-I mit 3× DMMO und 4× DMMO: Override-Werte identisch. (5) DF-Konstellationen: Beträge identisch. (6) Prüfstand mit einer Test-`erloes2026.json`, in der `_HDRG.I20O` auf `{basis:"I20E", mit:836.40, ohne:685.80, kuerzelOhne:"I203"}` geändert ist: Erlöskarte zeigt Ambulant 686 € (I203), 1 Nacht und 2 Nächte 836 €, Kopiertext mit beiden Beträgen; `_KURZ` entfernt: keine Konsolenfehler. (7) `ABRECHNUNGSJAHR` testweise auf 2027 ohne Dateien: Ladefehler wird sauber angezeigt, kein Absturz. (8) `check_single_source.py`: 0 Treffer in `app.html`, Liste für die JSON-Dateien in der Vollzugsmeldung. (9) Selbsttest 0 Fehler, Prüfung „Jahr“ grün. (10) Konsole leer.

Am Handy: OP-Bericht → Chevron → Erlöskarte mit „Abrechnungsjahr 2026“.

Vollzugsmeldung bitte mit Commit-Hash, Zeilennummern der neuen Helfer (`_H`, `_HB`, `_HK`, `datenErloes`, geänderte `inPositivliste`), der Liste der entfernten Literale und der JSON-Trefferliste des Prüfskripts.
