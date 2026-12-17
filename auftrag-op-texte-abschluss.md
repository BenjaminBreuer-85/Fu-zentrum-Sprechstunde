# Auftrag an die Code-Sitzung: Internal-Brace-Text einfügen, drei Code-Texte ohne Schlussformel

Stand 17.12.2026, freigegeben vom Autor („alles ok“, Brace-Text: erst Talus, dann Fibula). Grundlage: `vorschlag-op-texte-abschluss.md`. Zeilenangaben auf `app.html` HEAD 07bee72 (Arbeitskopie war zum Zeitpunkt des Auftrags noch geändert; Anker über die zitierten Muster suchen). Ein Commit, eine Vollzugsmeldung.

## Voraussetzung (liegt bereit)

`data/optexte.json` neu: 147.193 Byte, md5 afc8a8a0…, 116 Bausteine. Neu: `T.brostrom_int_brace` (direkt hinter `brostrom`) mit `T_STAND`-Eintrag 46ac26de…; 41 Bausteine ohne Schlussformel am Ende, `T_STAND` für alle geänderten neu. Alle Marker je Baustein unverändert. Vom Autor in den Bucket zu laden.

## 1. Broström mit Internal Brace

Z. 6916 `p.push("\n\n"+T.brostrom);` → `p.push("\n\n"+(brostromIB ? T.brostrom_int_brace : T.brostrom));`. Falls der Baustein im Bucket fehlt (alter Stand), Rückfall auf `T.brostrom`: `(brostromIB && T.brostrom_int_brace) ? … : T.brostrom`.

`BAUSTEIN_INDEX` Z. 5085: hinter `{ key: "brostrom", titel: "Brostrom-Gould" }` den Eintrag `{ key: "brostrom_int_brace", titel: "Brostrom-Gould: + Internal Brace" }`. Die Selbsttest-Prüfung (jeder `T`-Schlüssel im Index und in `T_STAND`) muss damit wieder 0 Fehler zeigen.

## 2. Drei Texte im Code

- Arthrodese OSG, Z. 6923: `… gute Achsstellung. Spülung des Situs."` → `… gute Achsstellung."`
- Syndesmose, Z. 7147 und 7152: `… korrekte Schraubenlage in 2 Ebenen. Spülung des Situs, Blutstillung."` → `… korrekte Schraubenlage in 2 Ebenen. Blutstillung."`

## Nichts anderes

Sprechstundenbrief, Fallsteuerung, Kodierung, Materialsätze, Abschlussabsatz (`buildVerband`), Textbausteine-Werkzeug unverändert. Keine Änderung an `optexte.json` durch den Code. Version: `APP_VERSION` hochzählen (v2.10 oder wie vereinbart), `APP_STAND` Dezember 2026.

## Abnahme (Cowork-Prüfstand)

(1) 30 OP-Bericht-Kombinationen gegen 07bee72: Abweichungen ausschließlich die gestrichenen Schlussformeln laut Tabelle im Vorschlag, sonst zeichengleich. (2) OSG → Broström-Gould ohne Chip: Text wie bisher ohne „Spülung.“ am Ende; mit „+ Internal Brace“: Text enthält „Zusätzliche Augmentation mit <Bandaugmentation> (InternalBrace): Zunächst Bohren am Talushals …“, OPS 5-806.6, Materialsatz „mit InternalBrace“. (3) Arthrodese OSG und Weber-C mit Syndesmose: Ende „… gute Achsstellung.“ bzw. „… in 2 Ebenen. Blutstillung.“ (4) Werkzeug „Meine Textbausteine“: 116 Einträge, „Brostrom-Gould: + Internal Brace“ unter Oberes Sprunggelenk; Konto mit eigener Fassung eines geänderten Bausteins zeigt „eigener Text · Original aktualisiert“. (5) Selbsttest 0 Fehler.

Am Handy: OP-Bericht → OSG → Broström → „+ Internal Brace“ → Text mit Augmentation.

Vollzugsmeldung mit Commit-Hash.
