# Auftrag OB-Fuß-B – Fuß-OP-Bericht bei „Bds.“: „Rechts:“ und „Links:“ mit vollständigem Text

Stand: 26.12.2026 · Freigabe des Autors 26.12.2026 („ok“ zu `vorschlag-ob-fuss-beidseits.md`, Wortlaut und Ablauf) · Grundlage: `pruefbericht-einheitlichkeit-2026-12-26.md`, Befund I3 · Betrifft nur `app.html`, OP-Bericht, Sektion Fuß / Sprunggelenk (Stand 2c26ce8).

## Ausgangslage (2c26ce8)

Mit Seite „Bds.“ ändert sich im Berichtstext (`fullText`, Z. 8484 ff.) nur die Einleitung (`buildPraeop`, Z. 10481: „… mit Beschwerden an beiden Füßen.“). Lagerungsabsatz (`buildLagerung`, Z. 10486), OP-Texte und Verbandabsatz (`buildVerband`, Z. 10488, eingefügt Z. 8811) stehen einmal, wie bei einer Seite. Beidseitige Eingriffe gibt es in der Praxis nur am Vorfuß; dort muss der OP-Text je Seite vollständig stehen.

## Geltung

Der neue Aufbau gilt genau dann, wenn `side === "bds"` ist und ausschließlich Vorfuß-Eingriffe gewählt sind: `hasVF` und keines von `hasOSG`, `hasTEP`, `hasRF`, `hasMF`, `hasME`, `hasUM`, `dfOp`, `dfAmp`, `coalTyp` (dieselbe Liste wie in der Bedingung Z. 8809). In jedem anderen Fall bleibt der Bericht zeichengleich wie heute, auch bei „Bds.“ mit Eingriffen außerhalb des Vorfußes oder gemischt.

## Änderung (nur im Geltungsfall)

### 1. Einleitung (einmal)

Wie heute, mit einem Wort mehr: „Nach ausführlicher Abwägung wurde der **beidseitige** operative Eingriff vereinbart.“ Zusatz zur Risikogruppe und Freitext unverändert.

### 2. Gemeinsamer Vorspann (einmal)

Aufbau und Reihenfolge wie `buildLagerung`, mit diesen Formen:

- „Precleaning des gesamten OP-Gebietes beidseits“
- bei Blutsperre: „Anlage der Oberschenkelblutsperren beidseits unter Nutzung je eines Polsterstrumpfes und wasserdichter Versiegelung nach distal, so dass keine Flüssigkeit unter die Sperren oder in die Polster laufen kann“
- „Abwaschen und Abdecken beider Füße entsprechend den aktuellen Hygienestandards, Abkleben der Zehen und der Teile des Vorfußes, die nicht zum OP-Gebiet gehören mit Inzisionsfolie“
- „Durchführen Team-Time-Out“ ist das letzte Glied; „Aufblasen der Blutsperre auf 300 mmHg“ entfällt hier.
- bei Lokalanästhesie: „Sterile Applikation Lokalanästhesie beidseits.“
- danach: „Narkoseuntersuchung der betroffenen und der angrenzenden Gelenke beidseits unter spezifischer Beachtung der Bandstabilität und der Achsverhältnisse.“ und „Einzeichnen der relevanten Anatomie der OP-Gebiete, insbesondere Verlauf von Nerven, Gefäßen, Sehnen und knöcherner Marker.“

Single-Shot-Antibiose und Lagerung (Rücken- oder Bauchlage, Polsterung) wörtlich wie heute.

### 3. Block je Seite, erst „Rechts:“, dann „Links:“

- Zeile „Rechts:“ bzw. „Links:“
- bei Blutsperre direkt darunter: „Aufblasen der Blutsperre rechts auf 300 mmHg.“ bzw. „… links …“
- alle OP-Texte der gewählten Eingriffe, wörtlich und in der Reihenfolge wie heute (alles, was heute zwischen Lagerungs- und Verbandabsatz steht, einschließlich der chipgebundenen Zusätze)
- der Verbandabsatz wie `buildVerband(hasVF,bs,r)`, aber ohne das Schlussglied „Entlagerung“; er endet mit dem jeweils letzten Glied und Punkt (zum Beispiel „… die Recapillarisierung ist an allen Zehen regelrecht.“ oder „… Anlage Omnimed-Schiene.“)

Beide Blöcke sind bis auf „Rechts“/„rechts“ und „Links“/„links“ zeichengleich.

### 4. Schluss (einmal)

Eigener Absatz „Entlagerung.“; danach, falls gewählt, der Absatz zum Entlassgespräch wie heute.

## Erwartungstext

Herr, Bds., Rückenlage, Blutsperre an, ohne Single-Shot, Narkose, Chevron, keine Ruhigstellung, ohne Entlassgespräch. `[T.chevron]` und `[T.rebalancing]` stehen für die unveränderten Bausteine.

```
Der Patient stellte sich bei uns vor mit Beschwerden an beiden Füßen. Nach ausführlicher Abwägung wurde der beidseitige operative Eingriff vereinbart. Der Patient wünscht keine Durchführung weiterer konservativer Maßnahmen. Über die operativen und nicht-operativen Alternativen wurde der Patient informiert. Es bestehen operative Risiken, diese wurden thematisiert.

Verlauf:
Lagerung in Rückenlage, Polsterung aller druckgefährdeten Stellen, insbesondere aller Stellen an denen Nerven durch Kompression geschädigt werden könnten, Precleaning des gesamten OP-Gebietes beidseits, Anlage der Oberschenkelblutsperren beidseits unter Nutzung je eines Polsterstrumpfes und wasserdichter Versiegelung nach distal, so dass keine Flüssigkeit unter die Sperren oder in die Polster laufen kann, Abwaschen und Abdecken beider Füße entsprechend den aktuellen Hygienestandards, Abkleben der Zehen und der Teile des Vorfußes, die nicht zum OP-Gebiet gehören mit Inzisionsfolie, Durchführen Team-Time-Out.

Narkoseuntersuchung der betroffenen und der angrenzenden Gelenke beidseits unter spezifischer Beachtung der Bandstabilität und der Achsverhältnisse.
Einzeichnen der relevanten Anatomie der OP-Gebiete, insbesondere Verlauf von Nerven, Gefäßen, Sehnen und knöcherner Marker.

Rechts:
Aufblasen der Blutsperre rechts auf 300 mmHg.

[T.chevron]

[T.rebalancing]

Spülung aller Zugänge, Abschlussdesinfektion, schichtweiser Verschluss, Atraumatische Hautnaht, Steri-Strips, Tape-Verband, Anlegen eines sterilen redressierenden Verbandes, circulärer Watte-Kompressionsverband, Tape-Zügelungsverband in Redressionstellung, Öffnung der Blutsperre, die Recapillarisierung ist an allen Zehen regelrecht.

Links:
Aufblasen der Blutsperre links auf 300 mmHg.

[T.chevron]

[T.rebalancing]

Spülung aller Zugänge, Abschlussdesinfektion, schichtweiser Verschluss, Atraumatische Hautnaht, Steri-Strips, Tape-Verband, Anlegen eines sterilen redressierenden Verbandes, circulärer Watte-Kompressionsverband, Tape-Zügelungsverband in Redressionstellung, Öffnung der Blutsperre, die Recapillarisierung ist an allen Zehen regelrecht.

Entlagerung.
```

Ohne Blutsperre folgt auf „Rechts:“ nach einer Leerzeile direkt der erste OP-Text.

## Nicht ändern

- Berichte mit Seite rechts oder links, und alle Berichte außerhalb des Geltungsfalls.
- Wortlaut der OP-Bausteine und die Schreibweisen im Verbandabsatz („circulärer“, „Recapillarisierung“, „Redressionstellung“; eigener Punkt).
- Auswahl der Eingriffe (weiter einmal, nicht je Seite), Kodes, ICD mit Seitenkennzeichen, Fallsteuerungskarte, Beidseits-Sperre der Hybrid-DRG.
- UC, Endo, Wirbelsäule, Sprechstundenbrief, Daten.

## Bitte in der Rückmeldung nennen

- ob Platzhalter und eigene Textbausteine (`textPlatzhalter`, `{ZUSATZ:…}`, `{IMR}`) in beiden Seitenblöcken gleich aufgelöst werden,
- ob die Zeile „n eigene Bausteine in diesem Bericht“ dadurch anders zählt,
- ob außer Vorschau und „Kopieren“ noch eine Stelle `fullText` liest (zum Beispiel ein Export).

## Erwartung

- Geltungsfall, mindestens Chevron, Lapidus, Chevron mit DMMO, Morton II/III, Cheilektomie, Kleinzehe, Weil: Text nach den Regeln oben; „Rechts:“, „Links:“ und „Entlagerung.“ je genau einmal; beide Seitenblöcke bis auf das Seitenwort zeichengleich; mit und ohne Blutsperre, Single-Shot, Lokalanästhesie, Ruhigstellung und Entlassgespräch.
- „Bds.“ außerhalb des Vorfußes (Arthrodese OSG, Calcaneoplastie, Peronealsehnen, diabetischer Fuß) und gemischt (Chevron mit Calcaneoplastie): zeichengleich wie heute.
- Seite rechts: Fuß-OP-Berichte (28 Fälle) zeichengleich; UC-OP-Berichte (46), alle Briefe zeichengleich.
- Zwischenablage im Geltungsfall = Vorschautext.
- Selbsttest ohne Fehler; bitte eine Zeile ergänzen, die für „Bds.“ mit Chevron prüft, dass „Rechts:“, „Links:“ und „Entlagerung.“ je einmal vorkommen.
- Stand 2026 (Rückfall) ebenso.
