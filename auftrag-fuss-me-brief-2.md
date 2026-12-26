# Auftrag Fuß-ME-Brief 2 – „beidseits“ in den Kopfzeilen, Zusatzeingriff mit eigenem Wortlaut

Stand: 26.12.2026 · Freigabe des Autors 26.12.2026 („ok“ zu „beidseits“ und den acht Formulierungen) · Grundlage: Rückmeldung der Code-Sitzung zu `auftrag-fuss-me-brief.md` (zwei nicht geänderte Befunde), Gegenprobe Abschnitt 32 · Betrifft nur `app.html`, Sprechstundenbrief, Brief zur Metallentfernung (Stand 2c26ce8, Z. 4144–4204).

## Ausgangslage (2c26ce8)

1. Die beiden Kopfzeilen hängen den Seitenwert roh an (Z. 4170 und 4172, `(seite ? " " + seite : "")`). Bei beidseits steht dort „bds“: „Diagnosen: Störendes Implantat, Zustand nach Osteosynthese am Calcaneus bds“. Die übrigen Briefe schreiben „beidseits“ (Z. 3402, 4076, 4223, 4317, 4657, 6048).
2. Mit Zusatzeingriff setzt der Satz den Katalognamen kleingeschrieben ein (Z. 4194, `zusatzEintrag.name.toLowerCase()`): „Operativ kann die Metallentfernung (Schraube(n)) an der distalen Tibia sowie resektion eines ganglions fuß vorgenommen werden.“ Die Kopfzeile „Elektive operative Option:“ nennt den Katalognamen („…, Resektion eines Ganglions Fuß“).

## Änderung

### a) Seite in den Kopfzeilen

In beiden Kopfzeilen steht bei `seite === "bds"` das Wort „beidseits“; „rechts“ und „links“ bleiben, ohne Seite entfällt die Angabe wie bisher.

### b) Zusatzeingriff: Wortlaut für den Brief

Je Zusatzeingriff (Schlüssel ist der OPS-Kode aus `ME_REGIONEN[…].zusatz[].code`) zwei Formen, als feste Tabelle im Code neben `REGION_FORM`:

| Kode | Kopfzeile | im Satz nach „sowie“ |
|---|---|---|
| 5-788.00 | Resektion einer Exostose am Os metatarsale I | die Resektion einer Exostose am Os metatarsale I |
| 5-788.06 | Resektion einer Exostose an einem Os metatarsale II–V | die Resektion einer Exostose an einem Os metatarsale II–V |
| 5-859.2a | Resektion eines Ganglions am Fuß | die Resektion eines Ganglions am Fuß |
| 5-859.1a | Resektion eines Schleimbeutels am Fuß | die Resektion eines Schleimbeutels am Fuß |
| 5-800.9n | Exstirpation einer Zyste an einem Tarsalgelenk | die Exstirpation einer Zyste an einem Tarsalgelenk |
| 5-800.9p | Exstirpation einer Zyste an einem Tarsometatarsalgelenk | die Exstirpation einer Zyste an einem Tarsometatarsalgelenk |
| 5-782.1u | Partielle Resektion an der Fußwurzel | eine partielle Resektion an der Fußwurzel |
| 5-782.at | Partielle Resektion am Calcaneus (Haglund-Exostose) | eine partielle Resektion am Calcaneus (Haglund-Exostose) |

- Kopfzeile: „Elektive operative Option: Metallentfernung [Ort] [Seite], [Kopfzeilen-Form]“.
- Satz mit Zusatzeingriff: „Operativ können die Metallentfernung ([Implantat]) [Ort] sowie [Satz-Form] vorgenommen werden.“ („können“, weil es zwei Eingriffe sind.)
- Satz ohne Zusatzeingriff unverändert: „Operativ kann die Metallentfernung ([Implantat]) [Ort] vorgenommen werden.“
- Steht für einen Kode kein Eintrag in der Tabelle (künftiger Zusatzeingriff in den Daten), wird der Name aus den Daten unverändert eingesetzt, ohne `.toLowerCase()`. Bitte dafür eine Zeile im Selbsttest: jeder Kode aus `ME_REGIONEN[…].zusatz` hat einen Eintrag in der Tabelle.

## Nicht ändern

- Daten (`opsteuerung.json`): Die Namen in `ME_REGIONEN[…].zusatz[].name` bleiben; die Auswahlliste auf der Eingabeseite und der OP-Bericht zeigen weiter den Katalognamen mit Kode.
- Erlöskarte der Metallentfernung (eigener Punkt, Gegenprobe Abschnitt 32).
- Übriger Wortlaut des Briefs, alle anderen Briefe, OP-Bericht.

## Erwartung

- Herr, Bds., Calcaneus, Schraube: „Diagnosen: Störendes Implantat, Zustand nach Osteosynthese am Calcaneus beidseits“ und „Elektive operative Option: Metallentfernung am Calcaneus beidseits“; der Satz „Beidseits besteht …“ bleibt.
- Herr, rechts, Tibia distal, Schraube, Zusatz 5-859.2a: „Elektive operative Option: Metallentfernung an der distalen Tibia rechts, Resektion eines Ganglions am Fuß“ und „… Operativ können die Metallentfernung (Schraube(n)) an der distalen Tibia sowie die Resektion eines Ganglions am Fuß vorgenommen werden.“
- Alle 26 Kombinationen aus Region, Implantat-Typ und Zusatzeingriff: Kopfzeile und Satz nach der Tabelle; in keinem Brief steht ein kleingeschriebener Katalogname.
- Ohne Zusatzeingriff und mit rechts, links oder ohne Seite: die 21 Briefe der Matrix `me_c2c26.json` zeichengleich; die fünf Briefe mit Bds. weichen nur in den beiden Kopfzeilen ab („beidseits“ statt „bds“).
- Fuß-Briefe (111), UC-Briefe (55), Endo-Briefe (13), Verlaufskontrolle und ZNA, OP-Berichte Fuß (28) und UC (46) zeichengleich. Selbsttest ohne Fehler. Stand 2026 ebenso.
