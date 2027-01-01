# Auftrag Fuß MICA 1: Minimalinvasive Chevron- und Akin-Osteotomie im Sprechstundenbrief und im OP-Bericht

Stand: 01.01.2027 · Freigabe des Autors 01.01.2027 („2 Schrauben, Drähte vor Osteotomie, Akin mit Schraube, laterales Release optional, Verschiebung ‚nach präoperativer Planung‘, Blutsperre default aus, Schrauben offen lassen, schreibe Auftrag“) · Grundlage: `vorschlag-mica.md` mit Nachtrag vom 01.01.2027 · Betrifft `app.html` (Zeilenangaben auf md5 8f6d5608, 1.085.006 Bytes, Commit fb8d67c) und `kurzlinks.json`.

Die Daten liefert die Cowork-Sitzung über die Bauketten, nach dem Push und der Gegenprobe: `diagnosen.json` (655ac166), `opmethoden.json` (b45d04af), `opsteuerung.json` (30ae25a0), `optexte.json` (71806b10), `aufklaerung.json` (d8aac837). Gegenüber dem heutigen Stand kommen nur Einträge dazu.

## Grundsatz

- Ohne die neuen Daten verhält sich die App zeichengleich zu heute. Der Knopf im OP-Bericht erscheint erst, wenn `optexte.T.mica` geladen ist (Muster „Hintere ASK“, Z. 10121).
- Im Sprechstundenbrief kommt MICA allein über die Daten: Knopf, Empfehlungszeile, Risiken, Redression, Erlössimulation und Online-Information laufen mit dem heutigen Code schon (am Prüfstand mit den neuen Daten belegt). Der Code braucht dort nur die zwei festen Listen und die Kurzadresse.
- Kein Materialsatz: Die Schrauben sind offen (Vorgabe des Autors). Es gibt keinen Eintrag in `MAPPING_OPS` und kein `{IMPL:…}` im Text.
- Kein AHL-Transfer, kein Rebalancing: Die Kapsel wird nicht eröffnet. Der Eintrag in `OP_STEUERUNG` nennt deshalb keine Kontextprozedur (`hebel` leer).

## Änderungen

### 1. Sprechstundenbrief: zwei feste Listen

- **Z. 5475, `KNOECHERNE_KORREKTUR`:** `"mica"` ergänzen (Absatz „Vitamin D3 Substitution und Kalzium reiche Ernährung“).
- **Z. 6505, `isChevGroup`:** `"mica"` ergänzen (Kombination mit DMMO wie bei Chevron und Scarf).

### 2. `kurzlinks.json`: neue ID

```
"mica": {"url": "https://patienten.fuss-track.de/fusstrack.html?op=mica&modus=aufklaerung&ctx=begleiter",
         "titel": "Minimal-invasive Korrektur (MICA)", "art": "op", "begleiter": true}
```

Nur ergänzen, keine vorhandene ID ändern. `_STAND` nachführen. Artikel und Begleiter `mica` gibt es in der Patienten-App schon.

### 3. OP-Bericht: Zuordnung zur Abrechnung

- **Z. 3438:** `mica` wie `gauthier` und `ask_hinten` in `OB_SCHLUESSEL` aufnehmen, sobald `OP_STEUERUNG.mica` vorhanden ist.
- **Z. 3442, `obEintraege`:** `gz === "mica"` ergibt den Schlüssel `mica` (unabhängig von „+ Akin“; die Kodes entscheiden).

### 4. OP-Bericht: Knopf und Schalter (Z. 10059 bis 10069)

- Neuer Knopf „MICA“ unter „Großzehe (1. Strahl)“ direkt hinter „Chevron“, nur wenn `T.mica` vorhanden ist.
- **Beim Wählen von „MICA“:** „+ Akin“ an (`mitAkin` wahr), „+ laterales Release“ aus (neuer Zustand), AHL-Transfer aus (`vfSehnentransfer` falsch), Blutsperre aus (`setBs(false)`).
- **Beim Abwählen oder beim Wechsel auf einen anderen Großzehen-Eingriff:** Blutsperre wieder an (`setBs(true)`), Release aus. Der Schalter „Blutsperre“ im Kopf bleibt danach frei bedienbar.
- **Unter dem Knopf:** die Schalter „+ Akin“ und „+ laterales Release“. Darunter klein: „OPS: 5-788.5c, 5-93b.0“, mit Akin „, 5-788.56“, mit Release „, 5-788.40“, und „ · ohne Blutsperre“, solange die Blutsperre aus ist.
- Kein Schalter „AHL-Transfer“, kein „Rebalancing auto“.
- Der neue Zustand steht in `resetAll()` (Z. 9949 ff.), im Zurücksetzen der Sektion „Vorfuß“ (Z. 10058) und in den Abhängigkeitslisten der betroffenen `useMemo`.

### 5. OP-Bericht: Text (Z. 9531)

Bei `gz === "mica"`, in dieser Reihenfolge, jeweils als eigener Absatz:

1. `T.mica`
2. `T.mica_akin`, wenn „+ Akin“ an ist
3. `T.mica_release`, wenn „+ laterales Release“ an ist
4. `T.mica_ende`

Kein `T.rebalancing`, kein `T.ahl_transfer`. Bei „Bds.“ gilt die vorhandene Aufteilung „Rechts:“ und „Links:“.

### 6. OP-Bericht: Kodes, Diagnose, Material

- **Z. 8874, OPS:** `5-788.5c`, `5-93b.0`; mit Akin `5-788.56`; mit Release `5-788.40`.
- **Z. 8777, ICD:** `M20.1` mit Seite, Hauptdiagnose, wie bei Chevron.
- **Z. 8912, Strahlenzahl:** `"mica"` zählt als erster Strahl.
- **Z. 9006, `_candidates`:** `mica` wie `chevron` (`cm: 0.818`).
- **Z. 8709, Material:** `PEND("Schrauben MICA","")`. Die Liste zeigt damit „Datensatz ausstehend“ statt eines Betrags.

### 7. Textbausteine (Z. 7384 ff., `BAUSTEIN_INDEX`, Sektion „Vorfuß“)

Nach „rebalancing“ vier Einträge: `mica` „MICA“, `mica_akin` „MICA: + Akin“, `mica_release` „MICA: + laterales Release“, `mica_ende` „MICA: Abschluss“.

## Nicht ändern

- Brieftexte und OP-Berichtstexte aller anderen Eingriffe, Chevron eingeschlossen.
- Datendateien und Bauketten. Den Wortlaut der vier Texte liefert `optexte.json`.
- GOÄ-Abschnitt, Altersauswahl, Startseite und übriges Layout.

## Erwartung

**Mit den heutigen Daten (ohne MICA):** alles zeichengleich zum Stand 8f6d5608. Fuß-Briefe 111 und ihre Erlöskarten, UC-Briefe 53, OP-Berichte Fuß 28, UC-OP-Berichte 46, Metallentfernung 26 mit Karten 108, Verlaufskontrolle und ZNA 26, Endoprothetik 13, Stand 2026. Kein Knopf „MICA“, weder im Brief noch im OP-Bericht. Selbsttest ohne neue Meldung.

**Mit den neuen Daten:**

Alle bisherigen Fälle der Matrizen bleiben zeichengleich.

Sprechstundenbrief, Hallux valgus rechts:

- Knöpfe in dieser Reihenfolge: Chevron-Osteotomie, Chevron + Akin, MICA, Scarf-Osteotomie, …
- „MICA“: „Elektive operative Option: Minimalinvasive Chevron- und Akin-Osteotomie (MICA) rechts, befundbezogenes Vorgehen“.
- Risikosatz mit „Infektion, Wundheilungsstörung, Nerven-/Gefäßverletzung, Sehnenverletzung, Rezidiv, Über-/Unterkorrektur, Pseudarthrose, störendes Implantat, Steifigkeit, Thrombose, Umstieg auf ein offenes Verfahren“.
- Absatz „Vitamin D3 Substitution und Kalzium reiche Ernährung“ vorhanden. Redression wie bei Chevron.
- Online-Information: „Ein Code zur Aufklärung über „Hallux valgus — MICA““, Kurzadresse `fuss-track.de/i/mica`, Nachbehandlungsschema „einfach“ mit „MICA ohne Zusatzeingriff“.
- Erlössimulation „Fallsteuerung – MICA“: ambulant „I20Q 1.241,18 € (I205)“, mit einer Übernachtung 1.531,80 €. Keine Zeile mit Sehnentransfer. Keine Materialkosten hinterlegt.
- Dazu „DMMO (MT-Osteotomie)“: „I20N 1.864,72 € (I202)“.
- „Patient unter 16 Jahre“: I20N.

OP-Bericht, Sektion Vorfuß:

- „MICA“ wählen: „+ Akin“ ist an, „+ laterales Release“ aus, im Kopf ist „Blutsperre“ aus. Der Lagerungstext enthält weder „Anlage der Oberschenkelblutsperre“ noch „Aufblasen der Blutsperre“.
- Bericht: Absätze `mica`, `mica_akin`, `mica_ende` in dieser Reihenfolge. Der Hauptabsatz enthält „zwei Führungsdrähten“, „nach präoperativer Planung“ und „zwei kanülierten Schrauben“. Kein Rebalancing-Absatz.
- OPS: 5-788.5c, 5-93b.0, 5-788.56. ICD: M20.1 mit Seite.
- „+ laterales Release“ an: zusätzlicher Absatz „Stichinzision dorsal über dem ersten Intermetatarsalraum …“ vor dem Abschluss, zusätzlicher Kode 5-788.40.
- „+ Akin“ aus: kein Akin-Absatz, kein 5-788.56.
- Fallsteuerung in allen vier Fassungen Hybrid-DRG I20Q, stationär I20F.
- Material: „Schrauben MICA“ mit „Datensatz ausstehend“.
- „MICA“ abwählen oder „Chevron“ wählen: Blutsperre wieder an. „Neu“ setzt alles zurück.
- „Bds.“: „Rechts:“ und „Links:“ mit je den MICA-Absätzen.

Selbsttest mit den neuen Daten: 0 Fehler. (4a) zurück auf 14 Hinweise, (6) „Patienten-Ziele ohne Kurzlink“ 0, kein Baustein ohne Eintrag im `BAUSTEIN_INDEX`, (13) und (14) 0, (15) „Reset unvollständig“ 0.

Handy, 375 px: Zeile der Großzehen-Knöpfe und die Schalter ohne Überlauf.

## Reihenfolge

1. `app.html` und `kurzlinks.json` committen und pushen.
2. Die Cowork-Sitzung fährt die Gegenprobe mit alten und neuen Daten.
3. Danach legt sie die fünf Datendateien nach `data/`, der Autor lädt sie in den Bucket.

Daten vor dem Code gehen nicht: Mit dem heutigen Code und den neuen Daten meldet der Selbsttest einen Fehler in (6) (Kurzadresse fehlt) und vier Bausteine ohne Eintrag im `BAUSTEIN_INDEX`.

Bitte in der Vollzugsmeldung nennen: jede weitere Stelle im Code, die den Chevron über eine feste Liste kennt und hier nicht genannt ist.
