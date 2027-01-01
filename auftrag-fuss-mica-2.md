# Auftrag Fuß MICA 2: Blutsperre beim Zurücksetzen der Sektion Vorfuß

Stand: 01.01.2027 · Freigabe des Autors 01.01.2027 („ok“ auf den Befund aus `gegenprobe-mica-alter-2027-01-01.md`, Abschnitt 5) · Ergänzt `auftrag-fuss-mica-1.md` · Betrifft nur `app.html` (Zeilenangaben auf md5 780ee269, 1.101.863 Bytes, Commit 09eeeeb).

## Befund

Am Prüfstand belegt, mit den Daten vom Mac (optexte 71806b10):

1. OP-Bericht, Sektion Vorfuß, „MICA“ wählen. Die Blutsperre geht aus (so gewollt).
2. „RESET“ an der Sektion Vorfuß. „MICA“ ist abgewählt, die Blutsperre bleibt aus.
3. „Chevron“ wählen. Die Blutsperre bleibt aus. Im Bericht fehlen „Anlage der Oberschenkelblutsperre“ und „Aufblasen der Blutsperre“.

Ursache: Der Auftrag MICA 1 nannte die Blutsperre nur für den Knopf (Z. 10250), nicht für das Zurücksetzen der Sektion. Das ist eine Lücke im Auftrag, kein Fehler der Umsetzung.

Die Stellen, die den Großzehen-Eingriff setzen, sind vollständig: `resetAll` (Z. 10136, stellt die Blutsperre in Z. 10131 an), der Knopf (Z. 10246 bis 10250) und das Zurücksetzen der Sektion (Z. 10237). Nur die letzte fehlt.

## Änderung

**Z. 10237, `onReset` der Sektion „Vorfuß“:** War beim Zurücksetzen „MICA“ gewählt (`gz === "mica"`), zusätzlich `setBs(true)`.

Nur dann. Bei allen anderen Eingriffen bleibt die Blutsperre, wie sie ist. Das entspricht der Regel am Knopf: Die Blutsperre wird nur angefasst, wenn MICA beteiligt ist, damit eine von Hand abgeschaltete Blutsperre stehen bleibt.

## Nicht ändern

- Den Knopf „MICA“ und seine Schalter, `resetAll`, den Schalter „Blutsperre“ im Kopf.
- Texte, Kodes, Fallsteuerung, Daten.
- Alles außerhalb dieser einen Stelle.

## Erwartung

Mit den Daten vom Mac:

- „MICA“ wählen, dann „RESET“: Blutsperre ist an. Danach „Chevron“: Lagerungstext mit „Anlage der Oberschenkelblutsperre“ und „Aufblasen der Blutsperre“.
- „Chevron“ wählen, Blutsperre von Hand aus, dann „RESET“: Blutsperre bleibt aus.
- „MICA“ wählen, Blutsperre von Hand an, dann „RESET“: Blutsperre bleibt an.
- Unverändert: „MICA“ wählen stellt die Blutsperre aus, Wechsel auf „Chevron“ stellt sie an, zurück auf „MICA“ aus, „MICA“ abwählen an, „Neu“ setzt alles zurück.
- Alle Matrizen zeichengleich zum Stand 780ee269: Fuß-Briefe 111 mit Erlöskarten, UC-Briefe 53, OP-Berichte Fuß 28, UC-OP-Berichte 46, Metallentfernung 26 mit Karten 108, Verlaufskontrolle und ZNA 26, Endoprothetik 13, Stand 2026.
- Selbsttest ohne neue Meldung, (15) „Reset unvollständig“ bleibt 0.

## Reihenfolge

Nur `app.html` committen und pushen. Keine Daten. Danach fährt die Cowork-Sitzung die Gegenprobe.
