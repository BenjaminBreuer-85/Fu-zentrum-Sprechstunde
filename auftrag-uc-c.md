# Auftrag UC-C – UC-OP-Berichte Stufe B: Gliederung, Nachbehandlung, Toggles, Aufklärung, Material

Stand: 20.12.2026 · Freigabe des Autors: `vorschlag-uc-op-texte-stufe-b.md` („Alles korrekt“, 20.12.2026) · Bezug: Commit 3bb35c6 · Betrifft nur `app.html`; alle Texte kommen aus den Daten

## Datenstand (liegt auf dem Mac, bitte vor dem Start übernehmen und Prüfsummen vergleichen)

| Datei | md5 | Inhalt |
|---|---|---|
| `data/optexte.json` | 4c949338 | neu `UC_GLIEDERUNG`, `UC_TOGGLES`; je `UC_EINGRIFFE[key]` die Felder `region`, `nachbehandlung`, `toggles` (`T`, `T_STAND`, `UC_TEXT_MAP` unverändert) |
| `data/opsteuerung.json` | 098b5170 | nur Modifikator `syndesmose` in `fraktur_fibula_einfach` und `fraktur_fibula_mehrfragment`: `ops` 5-869.2 statt 5-795.kr, `opsName`, `drg` entfernt, Hinweis neu |
| `data/aufklaerung.json` | d9328bbb | `AUFKLAERUNG_RISIKEN`: sechs Gruppen `uc_*`, neun Kontexte `fx_*`, 21 `eingriffe` mit `unfall: true`, 21 `labels`, neu `kontextNamen` |
| `zuordnung/implantat_zuordnung.json` | 959758f0 | neun Katalogeinträge, zehn EINGRIFFE der Sektion Unfallchirurgie, neu `MAPPING_UC` (27 Schlüssel; `MAPPING_OPS` unverändert) |
| unverändert | katalog2027 381e1580, diagnosen c8e68916, opmethoden 65a774d3, `hybrid_testfaelle_2027.json` ab471d0f | |

Die Grunddaten sind in allen vier Dateien byte-gleich enthalten; mit dem heutigen Code sind die neuen Felder ohne Wirkung (Selbsttest und alle Matrizen zeichengleich, geprüft 20.12.). Einzige sichtbare Stelle vor dem Umbau: im Fuß-OP-Bericht „Frakturen (Fuß)“ mit „+ Syndesmose“ steht der Kode 5-795.kr aus dem Code (Z. 7683) neben 5-869.2 aus den Daten – deshalb werden Daten und Code zusammen deployt (Punkt 9).

## Datenmodell (Auszug, Felder genau so)

```
UC_GLIEDERUNG = {
  indikation: "{PAT} stellte sich nach Unfall mit {DIAGNOSE} {SEITE} vor. … {PAT_GEN} ist mit dem Vorgehen einverstanden. …",
  lagerung: { <region>: { text: "… {SINGLE_SHOT}{BLUTSPERRE_AN}… {BLUTSPERRE_AUF}", blutsperreAn: "…", blutsperreAuf: "…" } },
  verband:  { <region>: { text: "… {BLUTSPERRE_OEFFNEN}{RUHIG}, Entlagerung.", chips: { "<Chiplabel>": ", Anlage …", "keine": "" } } },
  platzhalter: { singleShot, blutsperreOeffnen, lokalanaesthesie },
  entlassgespraech: { bein: "…", arm: "…" }
}
UC_TOGGLES = { <id>: { label, text, nachbehandlung, ops: [..], opsName: {code: name}, nd?: {code, desc}, hd?: {code, desc}, hinweis?, material?: "<MAPPING_UC-Schlüssel ohne toggle:>" } }
UC_EINGRIFFE[key] += { region: "osg|handgelenk|ellenbogen|schulter|huefte_dk|huefte_nagel", nachbehandlung: "…", toggles: [ids] }
AUFKLAERUNG_RISIKEN += { gruppen.uc_*, alternativen.fx_*, eingriffe[key] = {gruppe, kontext, unfall: true}, labels[key], kontextNamen: {fx_*: "…"} }
implantat_zuordnung.MAPPING_UC = { "<ucKey>": [eingriff, variante], "<ucKey>|<olekVariante>": [...], "toggle:<id>": [...] }
```

Regionen: osg (sechs Fibula), handgelenk (drei Radius distal), ellenbogen (Olekranon, Radiusköpfchen), schulter (Klavikula, Humerus subcapital, Humerusschaft), huefte_dk (Duokopf), huefte_nagel (TFNA). Toggles: `syndesmose`, `innenknoechel`, `spongiosa_fibula` (Fibula), `spongiosa_radius`, `zusatzplatte_dorsal` (Radius distal), `spongiosa_olekranon` (Olekranon).

## Punkte

1. **UC-Kopiertext** (`ucFullText` Z. 7974–7991, Kopierknopf Z. 9585). Neuer Aufbau, jeder Block aus den Daten:
   - Indikation: `UC_GLIEDERUNG.indikation` mit `{PAT}`/`{PAT_GEN}` nach `gender` (Der Patient/der Patient, Die Patientin/die Patientin; ohne Geschlecht „Der/Die Patient(in)“ wie `dd`), `{DIAGNOSE}` = `desc` der Hauptdiagnose aus der UC-Kodeliste (Z. 7552–7559) ohne Seitenkennzeichen, `{SEITE}` = rechts/links/beidseits. Danach Risikogruppe und Freitext wie `buildPraeop` (`risk`, `riskTxt`, `fprae`).
   - „\n\nVerlauf:\n“ + Lagerung der Region: `{SINGLE_SHOT}` = `platzhalter.singleShot` bei `ss`, sonst leer; `{BLUTSPERRE_AN}`/`{BLUTSPERRE_AUF}` = Werte der Region bei `bs`, sonst leer (Schulter und Hüfte haben leere Werte, der Chip ist dort ohne Wirkung); LA wie Fuß (`platzhalter.lokalanaesthesie` bei `ana==="lokal"`).
   - OP-Text wie bisher (`T[UC_TEXT_MAP[ucOp]]` mit den heutigen Ersetzungen), dann je aktivem Toggle in Listenreihenfolge `"\n\n" + UC_TOGGLES[id].text`.
   - Verband der Region: `{BLUTSPERRE_OEFFNEN}` = `platzhalter.blutsperreOeffnen` bei `bs` und nicht leerem `blutsperreAn`, sonst leer; `{RUHIG}` = `verband[region].chips[gewählter UC-Verband-Chip]`.
   - „\n\nNachbehandlung:\n“ + `UC_EINGRIFFE[ucOp].nachbehandlung` + je aktivem Toggle mit nicht leerer `nachbehandlung` ein Leerzeichen und der Satz.
   - Entlassgespräch bei Chip „Entlassgespräch amb.“: `entlassgespraech.bein` für osg/huefte_*, `entlassgespraech.arm` sonst.
   - Erlösübersicht wie bisher dahinter. Fehlt ein Datenfeld (z. B. keine `region`), bleibt der Block weg – kein „undefined“ im Text.
2. **UC-Verband-Chips** (Z. 8987 ff., Zustand `ruhig` Z. 7304): Ist ein UC-Eintrag gewählt, zeigt der Verband-Block die Chips aus `verband[region].chips` (Reihenfolge der Daten, „keine“ vorgewählt) statt „Omnimed / Gipsschiene / circ. Cast“. Fuß-Chips und ihr Zustand bleiben für Fuß-Einträge unverändert.
3. **Toggles** als Chips unter dem UC-Eintrag (wie die Olekranon-Variante `ucVar`), Zustand `ucToggles: {id: true}`, beim Wechsel des Eintrags leeren. Wirkung: (a) Text und Nachbehandlung nach Punkt 1; (b) `ops` in die UC-Kodeliste (Kopiertext, Karte, OPS-Zuordnung) mit `opsName`; (c) `nd` als Nebendiagnose in die ICD-Liste (Z. 7552 ff., `hd:false`), `hd` ersetzt die Hauptdiagnose des Eintrags; (d) die Auswerter-Aufrufe der UC-Karte (`hdrgAuswertung`, Z. 7781 ff.) bekommen die Toggle-Kodes als Fallkodes mit – keine Sonderlogik: 5-793.1n greift über den Vorbau „Prozeduren aus zwei Tabellen“, 5-784.0x über AKF08-V6, 5-869.2 über nichts. Der Prüfkasten „H-DRG-Fähigkeit“ zeigt die Spongiosa-Zeile wie heute; ist der Toggle aktiv, ist die Zeile als „trifft zu“ zu werten (Kode im Fall).
4. **Fuß-Fraktursektion** (Z. 7683): den fest eingetragenen Kode `"5-795.kr"` durch die `ops` des Modifikators `syndesmose` aus `OP_STEUERUNG[fraktur_fibula_*]` ersetzen (Daten statt Code; heute 5-869.2). Die Erlöskarte liest den Modifikator schon aus den Daten (Z. 2603).
5. **Aufklärungswerkzeug** (Z. 10491 ff.): `kontextNamen` = eingebaute Namen plus `D.kontextNamen || {}`; der Satz `D.elektiv` (Z. 10567) entfällt, wenn alle gewählten Eingriffe `unfall: true` tragen; sonst unverändert. Die UC-Einträge erscheinen damit in der Auswahl unter ihren Kontexten.
6. **Materialampel in der UC-Karte**: Schlüssel = `ucOp`, beim Olekranon `ucOp + "|" + ucVar` (Varianten zugg/schr; `wsp` nimmt den Grundschlüssel), nachschlagen in `_ZUORD.MAPPING_UC`, dazu je aktivem Toggle `MAPPING_UC["toggle:" + id]`; Positionen wie `materialPositionenFuer` (Z. 1347), Preise aus dem Nutzerkonto wie am Fuß. Ohne Preise „Materialsatz ohne Preise“, ohne Schlüssel keine Zeile. Die Frühwarnung (Z. 537) prüft weiter nur `MAPPING_OPS`.
7. **Scores** (Sprechstundenbrief Z. 5239 ff.): Block nur bei `pfad !== "uc"`.
8. **Selbsttest**: (7a) Sammler (Z. 12484–12490) um `OP_STEUERUNG[k].modifikatoren[].ops` erweitern (Herkunft `k+".modifikatoren."+id`). Neu (22b) „UC Stufe B“ als Fehler: jeder `UC_EINGRIFFE`-Eintrag hat `region` (in `UC_GLIEDERUNG.lagerung` und `.verband`), `nachbehandlung` und `toggles` (jede id in `UC_TOGGLES`); jeder Toggle hat `label`, `text`, `ops`-Array; jeder `eingriffe`-Schlüssel der Aufklärung mit `unfall` steht in `UC_EINGRIFFE`; jeder `MAPPING_UC`-Schlüssel zeigt auf vorhandene EINGRIFFE/Variante. Als Hinweis (22c): Toggle-Kodes und `MAPPING_UC`-Grundschlüssel ohne Katalogzeile (wie 7a).
9. **Deployment**: Code pushen, danach die drei `data/`-Dateien in den Bucket (optexte 4c949338, opsteuerung 098b5170, aufklaerung d9328bbb); `zuordnung/implantat_zuordnung.json` liegt im Repo und geht mit dem Push.

Nicht ändern: Fuß-, Endo-, ME-, Kontroll-, ZNA-Brief, Fuß-OP-Berichte außer Punkt 4, Layout, `BAUSTEIN_INDEX`, `T`-Bausteine.

## Erwartete Ergebnisse (Prüfstand, Herr, rechts, Rückenlage, Single-Shot)

- Fibula distal einfach (Platte), Verband „Walker“, Toggle Stellschraube: Text beginnt „Der Patient stellte sich nach Unfall mit Fraktur des Außenknöchels rechts vor. …“, dann „Verlauf:“ mit Rückenlage, Single-Shot-Satz, ohne Blutsperre-Sätze; OP-Text; Absatz „Hakenzugtest nach Osteosynthese: …“; Verband mit „, Anlage eines Walkers“; „Nachbehandlung:“ mit dem Fibula-Satz und „Mit Stellschraube Teilbelastung von 20 kg …“; Kodeliste 5-793.3r, 5-869.2; ICD S82.6 R (HD), S93.43 R (ND); Karte unverändert Hybrid I13O.
- Dasselbe mit Toggle Innenknöchelschraube: HD S82.81 R „Bimalleolarfraktur“, Kode 5-793.1n, Karte „keine Hybrid-DRG“ mit Grund „Prozeduren aus I13-V23 (Tibia) und I13-V24 (Fibula)“, stationär I13G.
- Dasselbe mit Toggle Spongiosa: Kode 5-784.0r, Karte „mit Kontextprozedur: DRG I13G ab 2 Belegungstagen“ wie heute über den Prüfkasten.
- Klavikula einfach (Platte), Verband „Gilchrist-Verband“: Lagerung Beach-Chair ohne Blutsperre auch bei gesetztem Blutsperre-Chip; Nachbehandlung Klavikula-Satz; Entlassgespräch (Chip) in der Arm-Fassung ohne „Belastungsvorgaben“.
- Radius distal winkelstabil mit Blutsperre: „Anlage der Oberarmblutsperre …“, „Aufblasen der Blutsperre auf 250 mmHg.“, Verband mit „, Öffnung der Blutsperre, …“ und „, Anlage einer palmaren Unterarmgipsschiene“; Toggle dorsale Zusatzplatte: Absatz im Text, keine Kodeänderung, Material plus Platte.
- TFNA: Lagerung Extensionstisch ohne Abdeckungssatz (der steht im OP-Text), Verband Hüfte, Nachbehandlung Vollbelastung.
- Aufklärung: „Außenknöchelfraktur“ als Kontext mit sechs Eingriffen, Text ohne elektiv-Satz, konservative Alternativen aus dem UC-Brief.
- Fuß-OP-Bericht Weber B + Syndesmose: Kodeliste 5-793.kr, 5-869.2 (kein 5-795.kr mehr).
- Selbsttest 0 Fehler, (7a) ein Hinweis mehr (5-869.2), (22b) 0, (21) 312/312; die 111 Fuß-Briefe, 111 Erlöskarten und 30 OP-Berichte (ohne Syndesmose-Chip) bleiben zeichengleich; die 21 UC-Berichte ändern sich nur um die neuen Blöcke.

Vollzugsmeldung bitte mit Commit, Diff-Umfang und Abweichungen von diesem Auftrag; die Gegenprobe läuft danach mit den bestehenden Matrizen und einer neuen UC-Toggle-Matrix.
