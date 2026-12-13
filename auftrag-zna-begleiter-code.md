# Auftrag an die Code-Sitzung: „Alternative Anlässe“ mit Anlass ZNA und Begleiter-Code

Stand 13.12.2026, Wunsch des Autors: Die Sektion „Anlass ohne neue Diagnose“ im Sprechstundenbrief heißt künftig „Alternative Anlässe“ und bekommt neben Metallentfernung und Verlaufskontrolle einen dritten Anlass „ZNA“, in dem der Behandler den Code für einen Nicht-OP-Begleiter der Patienten-App wählt (zum Beispiel Außenbandverletzung) und Satz, Codezeile und QR-Bild in den Notaufnahme-Brief kopiert. Grundlage: `konzept-begleiter-code-notaufnahme.md`. Datei `app.html` Commit ba39457 (812.239 Byte, md5 46ae9277…), Zeilenangaben darauf. Ein Commit, eine Vollzugsmeldung. Startseite und übriges Layout unverändert.

## Voraussetzung (Datenschritt der Cowork-Sitzung, vor dem Push)

`kurzlinks.json` hat seit dem Datenschritt 13.12.2026 (Stand bfc972b7…, 77 Ziele) zehn Einträge der neuen Art `nonop`: begleiter-aussenband, begleiter-achillodynie-mid, begleiter-achillodynie-insertional, begleiter-knick-senk-fuss, begleiter-hallux-valgus, begleiter-plantarfasziitis, begleiter-wadenmuskeldehnung, begleiter-osg-instabilitaet, begleiter-hallux-rigidus, begleiter-osg-arthrose; Zieladresse `https://patienten.fuss-track.de/fusstrack.html?nonop=<schlüssel>`, `titel` wie in der Patienten-App, zusätzlich `briefSatz` (Wendung nach „mit“ für den Kurzbrief, z. B. „frischer Außenbandverletzung des oberen Sprunggelenks“). Der Code liest sie über `window._KURZLINKS` (Z. 259); fehlen sie, bleibt der ZNA-Anlass ohne Chips und zeigt den Hinweis „Begleiter-Codes nicht verfügbar“ (Fallback wie bei den Maps, Z. 1094). Beide Dateien gehören ins Repo, die Kurzadresse funktioniert erst live (D2 in `DEPLOY.md`).

## 1. Überschrift und dritter Anlass

Z. 3545: „Anlass ohne neue Diagnose“ → „Alternative Anlässe“. In der Chip-Zeile Z. 3546–3551 ein dritter Chip „ZNA“ im Stil der beiden vorhandenen (eigene Farbe wie die Kontrolle, `#006B6F`-Familie), Zustand `znaMode` neben `meMode` (Z. 2260) und `kontrolleMode` (Z. 2270); die drei schließen sich gegenseitig aus (Setzen eines Modus löscht die beiden anderen, wie heute zwischen ME und Kontrolle). Neben dem aktiven Chip der kursive Hinweis „Kurzbrief für die Notaufnahme: Diagnose, Anamnese und Untersuchung entfallen, Begleiter-Code wird eingefügt.“ `resetAll` (Z. 3492) setzt `znaMode` zurück.

## 2. Block „Begleiter für die Patienten-App“ (nur bei `znaMode`)

Unter der Chip-Zeile, im Stil des Kontrolle-Blocks (Z. 3552 ff., Rahmen `rgba(0,107,111,.2)`): Überschrift „BEGLEITER“, darunter Chips aus `window._KURZLINKS`, gefiltert auf `art === "nonop"`, Reihenfolge wie in `kurzlinks.json`, Beschriftung `titel`. Genau einer wählbar (`znaZiel`, ID des Kurzlinks). Darunter, sobald gewählt: der QR-Code per `QRCanvas` (Z. 2002) mit der Zieladresse aus dem Eintrag, daneben die Codezeile `QR_LABEL + id` (Z. 1126) und der Titel.

Dazu zwei Felder wie in den anderen Anlässen: Seite (links/rechts, Chips, vorbelegt leer) und ein Freitext „Hinweis für den Patienten“ (optional, eine Zeile, zum Beispiel „Teilbelastung in der Orthese für zwei Wochen“). Keine Diagnose-, Anamnese-, Untersuchungs-, Bildgebungs- und Empfehlungsblöcke im ZNA-Modus (ausblenden wie bei `kontrolleMode`, Z. 3527 und die Bedingungen der folgenden Sektionen).

## 3. Brieftext im ZNA-Modus

Der Zusammenbau (Z. 2865–2880, `kontrolleMode` liefert `kv2Volltext`) bekommt einen Zweig für `znaMode`:

„Sehr geehrte Patientin, sehr geehrter Patient, [Anrede wie bisher aus `gender`]
nach der heutigen Vorstellung in unserer Notaufnahme mit [Titel des Begleiters in Kleinschreibung passend, z. B. „frischer Außenbandverletzung des oberen Sprunggelenks“ – Feld `briefSatz` des Eintrags in kurzlinks.json] [Seite: „rechts“/„links“, wenn gesetzt] begleitet Sie die kostenlose Patienten-App Fuss-Track in den nächsten Wochen Schritt für Schritt: Belastung, Übungen, Warnzeichen und wann eine Wiedervorstellung nötig ist. [Hinweis für den Patienten, wenn ausgefüllt.] Scannen Sie dazu den Code oder geben Sie die Adresse im Browser ein; die App ist kostenlos, werbefrei und ohne Konto nutzbar.

Ihr Code: fuss-track.de/i/<id>“

Sprachregeln wie im Brief (keine Doppelpunkte als Stilmittel im Patiententext, „Sie“). Der Risikosatz und der Schlusssatz des OP-Briefs entfallen; der Grußblock bleibt wie heute. Rich-Text-Kopie (Z. 3362–3370): das QR-Bild wird wie beim Brief unter der Zeile mit `QR_LABEL` eingesetzt; die Kopie ist damit sofort in den KIS-Brief einfügbar. Ohne gewählten Begleiter bleibt die Vorschau leer mit dem Hinweis „Bitte Begleiter wählen“.

## 4. Nichts anderes

Metallentfernung, Verlaufskontrolle, OP-Brief, Fallsteuerung, Kodierung, OP-Bericht unverändert. Keine Änderung an `kurzlinks.json` durch den Code. Keine neue Kachel.

## Abnahme

Cowork-Prüfstand mit `kurzlinks.json` nach dem Datenschritt: (1) Überschrift „Alternative Anlässe“, drei Chips, nur einer aktiv. (2) ZNA → Chips der zehn Begleiter; „Frische Außenbandverletzung OSG“ wählen, Seite rechts → QR dekodiert zu `…?nonop=aussenband_konservativ`, Codezeile „Ihr Code: fuss-track.de/i/<id>“, Vorschau mit dem Satz oben, Kopie in Word: Satz, Codezeile, Bild darunter. (3) Wechsel ZNA → Kontrolle → ME: Blöcke tauschen sauber, kein Rest. (4) Neu → alles leer. (5) 89 Brief-Referenzfälle zeichengleich zu ba39457. (6) Ohne `nonop`-Einträge in `kurzlinks.json`: Hinweis statt Chips, keine Konsolenfehler. (7) 393 px ohne Überlauf.

Live nach dem Push (D2): `fuss-track.de/i/<id>` öffnet das Programm in der Patienten-App; `fuss-track.de/i/quatsch` zeigt „Dieser Link ist nicht mehr gültig“. Am Handy: Sprechstundenbrief → Alternative Anlässe → ZNA → Außenband → Code scannen → Programm öffnet mit Stufe 1.

Vollzugsmeldung bitte mit Commit-Hash und Zeilennummern.
