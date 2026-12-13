# Auftrag an die Code-Sitzung: Landingpage ohne Zahlungs- und Kauftexte (Zugang zurzeit kostenlos)

Stand 12.12.2026, Entscheidung des Autors: Fuss-Track Clinic ist zurzeit kostenlos, Zugang auf Anfrage. Alles, was Rechnung, Zahlung, Kündigung, Kauf oder einen Starttermin betrifft, verschwindet aus dem sichtbaren Text. Datei `index.html` (Commit 0ed9c36, 46.373 Byte, md5 8c9de1fa…), Zeilenangaben darauf. Ein Commit, eine Vollzugsmeldung. Keine Datenänderung, keine Änderung an `app.html`.

## Befund

Die Seite sagt heute, am Tag des Leipziger Vortrags, „Fuss-Track Clinic erscheint im Herbst 2026“ (Z. 598) und bewirbt in der Preiskarte Kündigung und Rechnung über Paddle (Z. 583–584), obwohl nichts verkauft wird (`VERKAUF_AKTIV = false`, Z. 786). Der Kaufblock (Z. 605–640) und das Paddle-Skript (Z. 771–900) sind unsichtbar und bleiben es.

## Änderungen

1. **Preiskarte, Z. 580–585.** Die Einträge „Kündbar zum Laufzeitende, online mit zwei Klicks“ (Z. 583) und „Rechnung über unseren Zahlungspartner Paddle“ (Z. 584) entfallen. Dafür zwei neue Einträge nach Z. 582: „Zurzeit kostenlos, Zugang auf Anfrage“ und „Keine Zahlungsdaten, kein Abo“. Z. 581 (`leistung-test`, hidden) und Z. 576–579 (`preis-angabe`, hidden) bleiben unverändert; sie gehören zur ruhenden Kaufstrecke.

2. **Interessenten-Block, Z. 598–599.**
   - Z. 598: „Fuss-Track Clinic erscheint im Herbst 2026.“ → „Fuss-Track Clinic ist verfügbar.“
   - Z. 599: „Der Testzugang läuft dann 30 Tage, kostenlos und ohne Zahlungsdaten. Interesse? Schreiben Sie an … , dann erhalten Sie Bescheid, sobald es losgeht.“ → „Der Zugang ist zurzeit kostenlos. Schreiben Sie an <a href="mailto:kontakt@fuss-track.de?subject=Zugang%20Fuss-Track%20Clinic">kontakt@fuss-track.de</a>, Sie erhalten eine Einladung per E-Mail; bitte auch den Spam-Ordner prüfen.“

3. **Knöpfe und Mail-Vorlagen.** Beschriftung „Testzugang anfragen“ → „Zugang anfragen“ in Z. 254, 268, 586 und 691. Mail-Betreff „Testzugang Fuss-Track Clinic“ → „Zugang Fuss-Track Clinic“ in Z. 586, 599 und 691. Mail-Text in Z. 586: „ich interessiere mich für den kostenlosen Testzugang zu Fuss-Track Clinic.“ → „ich interessiere mich für einen Zugang zu Fuss-Track Clinic.“ (URL-kodiert wie bisher).

4. **Hero-Hinweis, Z. 269.** „Keine Zahlungsdaten für den Test erforderlich · Läuft im Browser, keine Installation“ → „Kostenlos, keine Zahlungsdaten · Läuft im Browser, keine Installation“.

5. **Block Abrechnungswissen, Z. 507.** „Die Pflege ist Teil des Abos, Sie arbeiten mit dem jeweils aktuellen Katalogstand.“ → „Die Pflege wird jedes Jahr zum Katalogwechsel nachgezogen, Sie arbeiten mit dem jeweils aktuellen Katalogstand.“

6. **Häufige Fragen, Z. 675–682.** Die beiden `<details>` „Wie kann ich kündigen?“ und „Von wem kommt die Rechnung?“ entfallen. An ihrer Stelle ein neues `<details>`: Summary „Was kostet Fuss-Track Clinic?“, Antwort „Zurzeit nichts. Der Zugang wird auf Anfrage eingerichtet. Sollte sich das ändern, erfahren Sie es vorher per E-Mail; ein bestehender Zugang läuft nicht ohne Ihr Zutun in ein kostenpflichtiges Abo.“

7. **Abschluss, Z. 689–690.** „Testen Sie Fuss-Track Clinic 30 Tage kostenlos.“ → „Fuss-Track Clinic kostenlos nutzen.“ und „Der Test läuft ohne Zahlungsdaten und ohne Installation. Nach 30 Tagen entscheiden Sie.“ → „Ohne Zahlungsdaten und ohne Installation. Schreiben Sie uns, der Zugang kommt per E-Mail.“

8. **Kaufstrecke bleibt ruhend.** `VERKAUF_AKTIV` bleibt `false`, Kaufblock, Dankeansicht, Fehlerhinweis und Paddle-Skript bleiben unverändert; es wird weiterhin kein Paddle.js geladen. Im Kommentar Z. 778–779 („Umstellung auf Live …“) ergänzen: „Vor dem Livegang die Preiskarte (Punkt 1 des Auftrags vom 12.12.2026) und die FAQ wieder auf Verkaufsfassung bringen.“ Der Text „Bis zum offiziellen Verkaufsstart …“ (Z. 592, hidden) bleibt, er erscheint nur mit aktiver Kaufstrecke.

9. **Nachtrag 12.12.2026, Block „OP-Anleitungen und Röntgenmessungen griffbereit“, Z. 478.** Die OP-Manuale entfallen in der App (Auftrag `auftrag-textbausteine-a.md`). Überschrift → „Röntgenmessungen griffbereit“; im Absatz darunter die Sätze zu OP-Anleitungen oder Hersteller-PDFs streichen, die Angabe „26 Messmethoden“ bleibt.

## Nichts anderes

Hero-Überschrift, Werkzeugkasten-Abschnitte, Autorenbereich, Fußzeile, `app.html`, `nutzungsbedingungen.html`, `datenschutz.html` unverändert.

## Hinweis Rechtstexte (kein Teil dieses Auftrags)

`nutzungsbedingungen.html` (Paddle-Abgrenzung, Einzellizenz, Laufzeit) und die Datenschutzerklärung (Paddle als Empfänger) nennen weiter Zahlung und Paddle. Anpassung nur nach Rücksprache mit der IT-Recht-Kanzlei; bis dahin ist ein Hinweis „Die Zahlungsabwicklung über Paddle wird derzeit nicht genutzt“ in den Nutzungsbedingungen die kleinste Lösung. Entscheidung des Autors steht aus.

## Abnahme

Cowork-Prüfstand (lokal, 393 px und 1280 px): Im sichtbaren Text der Seite kommen „Paddle“, „Rechnung“, „Kündbar“, „kündigen“, „Herbst 2026“, „30 Tage“, „Abo“ und „kaufen“ nicht mehr vor (Prüfung per `innerText`, nicht im Quelltext, dort bleibt die ruhende Kaufstrecke); vier Knöpfe „Zugang anfragen“, alle Mail-Links mit Betreff „Zugang Fuss-Track Clinic“; Preiskarte mit drei Häkchen; FAQ mit acht Einträgen, darunter „Was kostet Fuss-Track Clinic?“; keine Konsolenfehler; keine Verbindung zu cdn.paddle.com. Am Handy prüfen: fuss-track.de aufrufen, zur Preiskarte scrollen: drei Häkchen, „Fuss-Track Clinic ist verfügbar.“, Knopf „Zugang anfragen“ öffnet die Mail mit Betreff „Zugang Fuss-Track Clinic“.

Vollzugsmeldung bitte mit Commit-Hash und Zeilennummern.
