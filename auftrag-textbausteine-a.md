# Auftrag A an die Code-Sitzung: Werkzeug „Meine Textbausteine“, OP-Manuale entfallen

Stand 12.12.2026, freigegeben vom Autor („setzen wir um“). Grundlage: `konzept-eigene-textbausteine.md` (Abschnitte 3–5, 8a). Datei `app.html` Commit ba39457 (812.239 Byte, md5 46ae9277…), Zeilenangaben darauf. Ein Commit, eine Vollzugsmeldung. Vorgabe des Autors: Startseite und übriges Layout bleiben unverändert; die neue Kachel übernimmt Platz und Stil der bisherigen Kachel, keine neuen Farben oder Elemente.

## Voraussetzungen (liegen bereit)

- Supabase: Tabelle `nutzer_textbausteine` mit RLS, Migration `supabase/migrations/20261212140000_nutzer_textbausteine.sql` (Autor führt das SQL im Dashboard aus; Spalten `user_id, schluessel, art ('ersatz'|'zusatz'), sektion, titel, text (≤ 6.000 Zeichen), original_stand, aktualisiert`, Primärschlüssel `user_id, schluessel`).
- Daten: `data/optexte.json` neu mit Block `T_STAND` (Schlüssel → 12-stelliger Hash des Bausteintexts, 115 Einträge; Stand 8bb324ba…, vom Autor in den Bucket zu laden). Sonst unverändert.

## 1. OP-Manuale entfernen

Komponente `OPManuale` Z. 7825–7871 samt `BASE_URL` (Z. 7832) löschen. Werkzeugzweig `tool === "manuale"` Z. 10627–10639 löschen. Rundgang-Schritt Z. 9677–9679: Ziel `[data-tour="manuale"]` aus der Liste nehmen, Text „Hier finden Sie die OP-Manuale, die Klassifikationen …“ → „Hier finden Sie die Klassifikationen der Fußchirurgie, Röntgenaufnahmen mit ihren Messmethoden und fertige Aufklärungstexte. Die OPS-Code-Zuordnung beantwortet Fragen zu AOP und Hybrid-DRG.“ Der Block `MANUALE` in `data/referenz.json` wird danach von der Cowork-Sitzung entfernt; bis dahin darf nichts mehr darauf zugreifen (Z. 7830 ist mit der Komponente weg).

## 2. Kachel „Meine Textbausteine“

Z. 10494–10500: dasselbe Markup und dieselben Styles wie die Manuale-Kachel, nur `data-tour="textbausteine"`, `onSelect("textbausteine")`, Symbol ✏️, Titel „Meine Textbausteine“, Untertitel „Eigene Formulierungen für den OP-Bericht“. Position in der Kachelreihe unverändert (vierte Kachel).

## 3. Laden und Überlagerung

In `Promise.all` Z. 593–596 zusätzlich `client.from("nutzer_textbausteine").select("*")`; Fehlerprüfung wie bei den beiden anderen (Z. 599–601). Ergebnis als `window._TEXTBAUSTEINE = {schluessel: zeile}` neben `window._PREISE` (Z. 614), im Fehlerfall `{}` (Z. 626). `_KONTO_STATUS` bleibt die gemeinsame Ampel.

Neue Funktion `textbausteineAnwenden()`: Beim ersten Aufruf `window._T_ORIG = Object.assign({}, T)` (T ist das Objekt aus `window._DATA.optexte.T`, Z. 4572; es wird mutiert, nicht ersetzt, damit alle `T.<schlüssel>`-Zugriffe unverändert bleiben, auch Z. 10002). Dann: für jeden Schlüssel in `_T_ORIG` `T[k] = _T_ORIG[k]`; für jede Zeile mit `art === "ersatz"` und `k in _T_ORIG`: `T[k] = zeile.text`. Aufruf nach erfolgreichem Laden (bei Z. 614–616), nach jedem Speichern und Zurücksetzen, und bei `_KONTO_STATUS === "fehler"` mit leerer Liste (Original gilt). Zeilen mit `art === "zusatz"` werden in diesem Auftrag geladen, aber nicht verwendet (Auftrag B).

## 4. Werkzeug (`tool === "textbausteine"`)

Neuer Zweig nach dem Muster Z. 10641–10650 (Klassifikationen): `ToolKopfleiste titel="Meine Textbausteine"`, Kopfzeile „✏️ Meine Textbausteine“, weiße Karte, darin die Komponente `MeineTextbausteine`.

**Index der Bausteine.** Konstante `BAUSTEIN_INDEX` in `app.html`: `[{sektion, eintraege:[{key, titel}]}]` mit den Sektionen in der Reihenfolge des OP-Berichts (Vorbereitung/Allgemein, Vorfuß, Mittelfuß, Rückfuß, Oberes Sprunggelenk, Diabetischer Fuß/Infekt, Frakturen, Metallentfernung, Sonstiges). `key` sind die Schlüssel aus `T`, `titel` die Beschriftung des Chips oder Schalters, der den Baustein einfügt (bei mehreren Bausteinen je Chip mit Zusatz, zum Beispiel „Chevron: Rebalancing“). Alle 115 Schlüssel aus `T` müssen vorkommen; was keinem Chip zuzuordnen ist, steht unter „Sonstiges“ mit lesbarem Titel. Hilfsbausteine, die nur als `{ZUSATZ:…}`-Einfügung dienen, stehen bei ihrem Chip. Der Index bitte in der Vollzugsmeldung ausgeben, er wandert später nach `optexte.json`.

**Liste.** Suchfeld oben (filtert Titel und Schlüssel). Je Sektion eine Überschrift im Stil der Sektionsköpfe des OP-Berichts, darunter Zeilen: Titel links, rechts eine kleine Marke „Original“ (grau), „eigener Text“ (gelb, Stil der bestehenden Hinweiskästen `#FBF3DF/#E0A800`) oder „eigener Text · Original aktualisiert“ (wenn `zeile.original_stand !== T_STAND[key]`). Antippen wählt die Zeile aus und öffnet darunter die Karte.

**Karte.** Titel des Bausteins; Satz „Gilt nur für Ihr Konto. Kodes und Fallsteuerung ändern sich dadurch nicht. Keine Patientendaten eintragen.“; Textfeld (vorbelegt mit eigener Fassung, sonst mit `_T_ORIG[key]`), 6.000 Zeichen, Zähler. Darunter die Markerprüfung: Marker des Originals per `/§[A-Z_]+§|\{ZUSATZ:[a-z0-9_]+\}/g`; sind alle im Feld enthalten, grüne Zeile „Alle Platzhalter des Originals sind enthalten: …“, sonst gelbe Zeile mit den fehlenden. Bei Bausteinen des DF-Blocks (`df_debridement`, `df_zusatz_vac`, `df_zusatz_teilamputation`, `df_amputation_tibia`) zusätzlich prüfen, dass die Absatzzahl (Zeilenumbrüche) der des Originals entspricht und der Anker „Beurteilung des Knochens:“ erhalten ist, mit gelbem Hinweis; der Zusammenbau Z. 6219–6264 verlässt sich darauf.

Knöpfe: „Speichern“ (`upsert` `{user_id, schluessel: key, art: "ersatz", text, original_stand: T_STAND[key]}`, `onConflict: "user_id,schluessel"`; bei fehlenden Markern vorher `confirm` mit Nennung der Marker; danach `_TEXTBAUSTEINE` aktualisieren, `textbausteineAnwenden()`, Toast „Gespeichert“); „Original anzeigen“ (zeigt `_T_ORIG[key]` schreibgeschützt unter dem Feld, zweiter Klick blendet aus); „Zurücksetzen“ (nur bei eigener Fassung, `confirm`, `delete` der Zeile, Feld zeigt wieder das Original). Patientendaten-Sperre vor dem Speichern: Treffer auf `\b\d{1,2}\.\d{1,2}\.(19|20)\d{2}\b` (Datum mit Jahr), `\b\d{6,}\b` (Fallnummer) oder `\b(Herr|Frau)\s+[A-ZÄÖÜ][a-zäöüß]+` blockieren das Speichern mit dem Hinweis „Bitte keine Patientendaten in Textbausteine eintragen.“ Speichern ist leer nicht möglich (Zurücksetzen nutzen). Schreibfehler (RLS, Netz): Toast „Konnte nicht gespeichert werden“, Feldinhalt bleibt.

Fußzeile: „n eigene Bausteine“. Export, Import und „Alle zurücksetzen“ kommen in Auftrag B.

Ladezustand: solange `_KONTO_STATUS === "laedt"`, zeigt das Werkzeug den `KontoSperre`-Kasten (Z. 913) mit dem Text „Ihre Textbausteine werden geladen …“; bei „fehler“ den Fehlertext analog, ohne Editor.

## 5. OP-Bericht: Zählzeile

Unter der Kopfzeile „Vorschau & Export“ (mobil Z. 7004, Desktop entsprechend) eine Textzeile im Stil der bestehenden Statuszeilen (11 px, `#718096`): „n eigene Bausteine in diesem Bericht“, nur wenn n > 0. n = Anzahl der `ersatz`-Zeilen, deren Text im zusammengebauten Bericht enthalten ist (Vergleich nach Markerersetzung reicht nicht; deshalb: der Zusammenbau merkt sich, welche `T`-Schlüssel er verwendet hat, zum Beispiel über eine kleine Hülle `tx(key)` statt `T[key]` an den Stellen des OP-Berichts, oder er prüft nachträglich je eigener Fassung, ob der Text ohne Marker im Bericht vorkommt; die zweite Variante ist der kleinere Eingriff und reicht). Bei `_KONTO_STATUS === "fehler"` an derselben Stelle in Gelb: „Eigene Textbausteine nicht geladen, es gilt der Originaltext.“ Sonst keine Änderung am OP-Bericht: keine Symbole, keine Marken, keine Unterlegung; Kopie und Word unverändert reiner Text.

## 6. Selbsttest

Prüfung ergänzen: jeder Schlüssel in `T` hat einen Eintrag in `T_STAND` und in `BAUSTEIN_INDEX`; jeder Eintrag in `BAUSTEIN_INDEX` existiert in `T`.

## Nichts anderes

Sprechstundenbrief, Fallsteuerung, Kodierung, Preise, Klassifikationen, Röntgen, Aufklärung, Einstellungen, Landingpage unverändert. Keine Zusatzabsätze, kein Export (Auftrag B). Keine Änderung an `optexte.json` durch den Code.

## Abnahme

Cowork-Prüfstand mit Zweitkonto, Daten: `optexte.json` 8bb324ba…: (1) Menü ohne „OP-Manuale“, Kachel „Meine Textbausteine“ an vierter Stelle, gleicher Stil; keine Konsolenfehler, kein Zugriff auf `referenz.MANUALE`. (2) Werkzeug: Liste aller 115 Bausteine nach Sektion, Suche „Chevron“ findet die Chevron-Einträge; Chevron öffnen, Text ändern, Speichern → Zeile in Supabase, Marke „eigener Text“; OP-Bericht → Chevron: Bericht enthält den eigenen Text, Kodes und Fallsteuerung unverändert, Zählzeile „1 eigene Bausteine …“ (Singular/Plural beachten), Kopie ohne Zusätze. (3) `§SEITE§`-Baustein (zum Beispiel ein OSG-Baustein) ohne Marker speichern → Rückfrage; mit Marker → grüne Zeile. (4) Datum „12.03.1961“ im Text → Speichern gesperrt. (5) Zurücksetzen → Original, Zeile gelöscht, Zählzeile weg. (6) Zweites Browserprofil, gleiches Konto → eigene Fassung sichtbar. (7) Hauptkonto ohne eigene Fassungen: 89 Brief-Referenzfälle und 17 OP-Bericht-Kombinationen zeichengleich zu ba39457. (8) Netz getrennt nach Login (Status „fehler“ simuliert) → gelbe Zeile im OP-Bericht, Werkzeug zeigt Fehlerkasten. (9) Selbsttest 0 Fehler.

Am Handy: Menü → „Meine Textbausteine“ → Vorfuß → Chevron → Text ändern → Speichern; OP-Bericht → Chevron → eigener Text im Bericht, Zählzeile sichtbar.

Vollzugsmeldung bitte mit Commit-Hash, Zeilennummern und dem `BAUSTEIN_INDEX`.
