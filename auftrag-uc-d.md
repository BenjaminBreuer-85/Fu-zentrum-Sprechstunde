# Auftrag UC-D – eine UC-Struktur für Brief und OP-Bericht, Klavikula-Draht, CT-Toggle, Fallzusammenführung

Stand: 20.12.2026 · Freigabe des Autors 20.12.2026 (`konzept-uc-struktur-2027.md`, `vorschlag-uc-struktur-texte.md`; Klavikula: elastischer Draht ohne Cerclage) · Bezug: Commit ec1aeb8 (UC-C1 80b2bdf + Endo-B) · Betrifft nur `app.html`; alle Texte und die Auswahlmatrix kommen aus den Daten

## Datenstand (liegt auf dem Mac in `data/` bzw. `zuordnung/`; Prüfsummen vor dem Start vergleichen)

| Datei | md5 | Neu |
|---|---|---|
| `data/optexte.json` | cb05c1bb | `UC_AUSWAHL` (Regionen, 12 Frakturen, Formen, Osteosynthesen, `matrix`), `T.klav_draht` (+`T_STAND`), `UC_EINGRIFFE.klav_einf_draht` (5-795.20) und `klav_mehr_draht` (5-796.10), `UC_TEXT_MAP` dazu, `UC_TOGGLES.ct_klavikula` (ops 3-205, `indikation`, `brief: true`, `briefSatz`, kein `text`), `toggles: ["ct_klavikula"]` an allen sechs Klavikula-Einträgen; sonst byte-gleich 2d9bd6a9 |
| `data/opsteuerung.json` | 9116cd11 | nur `HDRG_FALLREGELN.fallzusammenfuehrung` (titel, saetze[5], ogvdZeile, quelle); sonst byte-gleich 098b5170 |
| `data/diagnosen.json` | 88a48149 | drei UC-Diagnosen `fx_humerus_schaft` (S42.3), `fx_schenkelhals` (S72.0), `fx_pertrochantaer` (S72.1); `fx_klavikula.opMethoden` plus `klav_einf_draht`, `klav_mehr_draht`; `DIAG_GRUPPEN` mit `fachrichtung: "uc"` jetzt fünf Gruppen (Sprunggelenk und Fuß, Handgelenk und Hand, Ellenbogen, Schulter und Oberarm, Hüfte) statt „Frakturen“ |
| `data/opmethoden.json` | c3d497d7 | `OPS` plus `klav_einf_draht`, `klav_mehr_draht`, `humerus_schaft_targon`, `duokopf`, `tfna` (alle `uc: true`); `AUFKLAERUNG_MAP` dazu |
| `data/aufklaerung.json` | 120c3a77 | Klavikula-Draht in `eingriffe`/`labels`/`alternativen.fx_klavikula.op`; `kons` der drei Hüft-/Schaft-Kontexte aus den neuen Diagnosen; drei Labels |
| `zuordnung/implantat_zuordnung.json` | 7b77b982 | Katalog `nagel_elastic_titan`, EINGRIFFE `klav_draht`, `MAPPING_UC` für die zwei Draht-Schlüssel |

Mit dem heutigen Code und diesen Daten: Brief zeigt schon fünf Gruppen und zwölf Diagnosen (34 UC-Briefe geprüft), Fuß-Matrizen unverändert; Selbsttest (16) „klav_draht → kein Eintrag im BAUSTEIN_INDEX“ und (22b) „Toggle ct_klavikula ohne text“ – beides löst dieser Auftrag.

## Datenmodell `UC_AUSWAHL`

```
UC_AUSWAHL.regionen = [ {id, label, frakturen:[diagKeys]} … ]           (5, Reihenfolge = Anzeige)
UC_AUSWAHL.formen   = { einfach:"einfach", mehrfragment:"Mehrfragment" }
UC_AUSWAHL.frakturen[diagKey] = { label, formen:[…], osteosynthesen:{id:label}, matrix:{ "<form>|<ose>": "<ucKey>" | "<ucKey>|<ucVar>" } }
                              oder { label, konservativ:true }           (kein OP-Schlüssel, nur Brief)
```
`form` ist leer, wenn `formen` leer ist (Schlüssel `"|wsp"`). Olekranon liefert `olekranon_einf|zugg` usw. – Schlüssel vor dem `|`, Variante dahinter (`ucVar`).

## Punkte

1. **OP-Bericht, UC-Sektion**: die sechs fest eingetragenen Regionen und die 21 Eingriff-Chips werden durch den Auswahlbaum ersetzt: Regionen aus `UC_AUSWAHL.regionen` (als Unterabschnitte wie heute), darin Fraktur-Chips (nur Frakturen ohne `konservativ`), nach Wahl der Fraktur die Zeile „Frakturform“ (nur wenn `formen` nicht leer) und die Zeile „Osteosynthese“; hat eine Fraktur genau eine Osteosynthese und keine Form, ist sie vorgewählt (ein Klick). Die Kombination löst über `matrix` auf `ucOp` (und `ucVar`) auf; alles Weitere (Text, Toggles, Verband, Karte, Material) läuft wie heute über `ucOp`. Nicht hinterlegte Kombinationen (Radius Mehrfragment mit Platte 2,4) sind ausgegraut mit Hinweis „nicht hinterlegt“. Zustand: `ucFx`, `ucForm`, `ucOse`; `↺ Neu` und Frakturwechsel leeren Form, Osteosynthese, Toggles, Verband.
2. **Sprechstundenbrief, UC-Pfad**: dieselben drei Zeilen (Frakturform, Osteosynthese, dazu die Zusätze mit `brief: true`) ersetzen bei UC-Diagnosen die OP-Methoden-Chips; die Entscheidungskriterien bleiben darüber. Der aufgelöste Schlüssel geht wie heute in `opMethode` (Olekranon zusätzlich `ucVar`), der Brieftext nimmt `OPS[key].b`. Diagnosen mit `konservativ: true` zeigen keine Osteosynthese-Zeile. Die Gruppen kommen wie heute aus `DIAG_GRUPPEN` (jetzt fünf).
3. **Klavikula-Draht**: `BAUSTEIN_INDEX`-Zeile für `klav_draht`; die Klavikula-Ersetzungen (`ucOp.startsWith("klav")`, §FRAKTURART§) gelten auch für die Draht-Schlüssel; die übrigen Platzhalter kommen im Text nicht vor.
4. **CT-Toggle** (`ct_klavikula`): Toggle ohne `text`, mit `indikation` – der Satz wird im UC-Kopiertext an die Indikation angehängt; Kode 3-205 in die Kodeliste (Karte, Kopiertext, OPS-Zuordnung) mit `opsName`; die Kette I29M nimmt die Hybrid über die Kontexttabelle I29-V5 (keine Sonderlogik); der Prüfkasten-Eintrag „Schnittbildgebung“ ist bei aktivem Toggle „trifft zu“ und nicht mehr klickbar (Hinweis „über Zusatz CT gesetzt“). Im Brief: Zusätze mit `brief: true` als Chip unter der Osteosynthese; aktiv → Kode in die Fallsteuerung des Briefs (gleiche Wirkung), `briefSatz` an den Bildgebungsabsatz. Selbsttest (22b): ein Toggle ist vollständig, wenn `text` oder `indikation` nicht leer ist.
5. **Aufklapper Fallzusammenführung** im UC-Prüfkasten unter dem Kriterium „Fallzusammenlegung“: `<details>` mit `HDRG_FALLREGELN.fallzusammenfuehrung.titel`, den fünf Sätzen als Liste, darunter `ogvdZeile` mit `{DRG}` = Basis-DRG des Eintrags und `{OGVD}` = `GVD[drg].ogvd` (fehlt der Wert: „ausstehend“), zuletzt `quelle` klein. Ohne das Datenfeld kein Aufklapper (2026-Rückfall).
6. **Selbsttest (22d) „UC Auswahlbaum“** (Fehler): jede Fraktur einer Region steht in `DIAG` mit `fachrichtung: "uc"` und umgekehrt; jeder Matrixwert zeigt (vor dem `|`) auf `UC_EINGRIFFE`, eine Variante (nach dem `|`) auf `UC_EINGRIFFE[key].varianten`; jeder `UC_EINGRIFFE`-Schlüssel ist über genau eine Matrix erreichbar; Matrixschlüssel ⊆ `DIAG[fx].opMethoden`; `osteosynthesen`/`formen` der Matrixschlüssel sind definiert; `konservativ`-Frakturen haben leere `opMethoden`.
7. **Aufklärung**: nichts zu tun (Daten); Labels der drei Hüft-/Schaft-Eingriffe kommen jetzt aus `OPS[key].k`.

Nicht ändern: Fuß-, Endo-, ME-, Kontroll-, ZNA-Pfade; Fuß-OP-Berichte; `T`-Bausteine; Layout außerhalb der UC-Blöcke.

## Erwartete Ergebnisse (Prüfstand)

- OP-Bericht → UC → „Schulter und Oberarm“ → Klavikulafraktur → einfach → elastischer Draht: Text `klav_draht` mit „Die Fraktur zeigt sich wie bereits klinisch bei deutlicher Stufe disloziert.“, Kode 5-795.20, Karte H-DRG I29M, Material „Elastischer Titannagel (Klavikula)“; dazu Toggle „präoperatives CT“: Indikation endet mit dem CT-Satz, Kode 3-205 in der Liste, Karte „keine Hybrid-DRG, stationär I29B“ mit Grund Schnittbildgebung, Prüfkasten-Zeile gesetzt.
- Klavikula → Mehrfragment → elastischer Draht: 5-796.10, sonst gleich. Klavikula → einfach → Platte: Ergebnis wie heute `klav_einf_pl` (zeichengleich mit UC-C1).
- Außenknöchel → Mehrfragment → winkelstabile Platte: Ergebnis wie heute `fibula_mehr_wsp` (zeichengleich). Radius → Mehrfragment → Platte: ausgegraut. Olekranon → einfach → Zuggurtung: `olekranon_einf` mit `ucVar` zugg, H-DRG I21M. Proximale Humerusfraktur: winkelstabile Platte vorgewählt → `humerus_subcap_wsp`.
- Alle 21 bisherigen UC-Berichte bleiben über den Baum erreichbar und zeichengleich (Matrix `probe_uc_texte.js` wird auf den Baum umgestellt).
- Brief → Unfallchirurgie → fünf Gruppen; Klavikulafraktur → einfach → elastischer Draht → „Wir empfehlen die operative Versorgung mittels einer intramedullären Osteosynthese der Klavikula mit elastischem Titannagel.“; mit CT-Zusatz: Fallsteuerung ohne Hybrid, Bildgebungsabsatz mit dem CT-Satz. Schenkelhalsfraktur → Duokopfprothese → „… mittels einer Duokopfprothese des Hüftgelenkes.“ Die 34 UC-Briefe aus der Gegenprobe (Datenstand mit heutigem Code) bleiben zeichengleich, nur die Chips ändern sich.
- UC-Prüfkasten: Aufklapper „Wann werden Fälle zusammengeführt?“ mit fünf Sätzen und „Obere Grenzverweildauer I29B: … Tage“.
- Selbsttest 0 Fehler, (16) 0, (22b) 0, (22d) 0, (22c) 5 Hinweise (3-205 dazu), (21) 312/312; Fuß-Briefe, Erlöskarten, Fuß-OP-Berichte zeichengleich.

Vollzugsmeldung bitte mit Commit, Diff-Umfang und Abweichungen; Deployment: Code pushen (mit `zuordnung/implantat_zuordnung.json`), danach die fünf `data/`-Dateien in den Bucket (optexte cb05c1bb, opsteuerung 9116cd11, diagnosen 88a48149, opmethoden c3d497d7, aufklaerung 120c3a77).
