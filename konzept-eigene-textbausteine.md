# Konzept: Eigene Textbausteine der Nutzer im OP-Bericht (Fuss-Track Clinic)

Stand 12.12.2026, Cowork-Sitzung, auf Wunsch des Autors. Grundlage: `app.html` Commit ba39457 (812.239 Byte), `data/optexte.json` (115 Bausteine in `T`, davon 16 mit `§…§`-Markern, dazu `{ZUSATZ:…}`-Marker), `SUPABASE_SETUP.md` (Tabellen `implantatpreise`, `materialsatz`), Migration `20260804170000_nutzer_einstellungen.sql`. Zeilenangaben auf ba39457. Status: Konzept zur Freigabe, noch kein Auftrag. Ergänzung 12.12.2026 (Entscheidung des Autors): eigenes Werkzeug „Meine Textbausteine“ im Menü an der Stelle der Kachel „OP-Manuale“, die entfällt; der OP-Bericht selbst bleibt unverändert schlank.

## 1. Ziel

Ein Nutzer kann im OP-Bericht einen Baustein des Autors durch seinen eigenen Wortlaut ersetzen (zum Beispiel den Chevron-Text so, wie er ihn immer diktiert) und eigene Zusatzabsätze anlegen. Die Fassung gehört zu seinem Konto, folgt ihm auf jedes Gerät und ändert nichts an Kodes, Fallsteuerung oder den zentralen Bausteinen. Die Bausteine des Autors bleiben die geprüfte Grundlage; eigene Texte sind erkennbar als solche.

## 2. Ist-Zustand, auf dem das aufsetzt

Die Bausteine liegen in `data/optexte.json` im geschützten Bucket; die App lädt sie nach der Anmeldung (`GROUPS`, Z. 176) und hält sie als `const T = window._DATA.optexte.T` (Z. 4572). Der OP-Bericht greift an rund 90 Stellen direkt auf `T.<schlüssel>` zu (Beispiele Z. 5956–5958: `T.chevron`, `T.akin`, `T.rebalancing`), die Visite nutzt `D.optexte.T` (Z. 10002). Marker: `§SEITE§`, `§KNOCHEN§`, `§SPONGIOSA§` und weitere werden im Code ersetzt; `{ZUSATZ:<baustein>}` (Z. 974–979) fügt einen weiteren Baustein ein, wenn der zugehörige Chip gesetzt ist.

Nutzergebundene Daten gibt es bereits nach demselben Muster, das hier gebraucht wird: `implantatpreise` und `materialsatz` (Supabase, RLS „nur eigene Zeilen“, Laden in Z. 594 ff., Schreiben per `upsert` Z. 839 ff.), `nutzer_einstellungen` für die Rundgang-Merker (Z. 467–560: Server ist die Wahrheit, localStorage nur Zwischenspeicher). Das Kontomodell `useKontoStatus` (Z. 899) sperrt Zahlen, solange die Preisliste nicht geladen ist; dieselbe Sperre eignet sich für Bausteine.

## 3. Datenmodell

Eine Tabelle, eine Zeile je Nutzer und Baustein:

```sql
create table if not exists public.nutzer_textbausteine (
  user_id      uuid        not null references auth.users(id) on delete cascade,
  schluessel   text        not null,            -- z. B. 'chevron' (Ersatz) oder 'eigen_<id>' (Zusatz)
  art          text        not null default 'ersatz' check (art in ('ersatz','zusatz')),
  titel        text,                            -- nur bei art = 'zusatz': Chip-Beschriftung
  text         text        not null check (char_length(text) <= 6000),
  original_stand text,                          -- Stand des Autor-Bausteins zum Zeitpunkt des Speicherns
  aktualisiert timestamptz not null default now(),
  primary key (user_id, schluessel)
);
alter table public.nutzer_textbausteine enable row level security;
create policy "nur eigene Bausteine" on public.nutzer_textbausteine
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

Damit „Original aktualisiert“ erkennbar ist, bekommt `optexte.json` ein Feld `T_STAND` (Schlüssel → Datum oder Hash des Textes). Das ist ein Datenschritt der Cowork-Sitzung; der Hash lässt sich beim Datenschritt aus dem Text erzeugen, ohne Pflegeaufwand für den Autor.

Speicherort: Supabase-Datenbank des bestehenden Projekts (EU, Frankfurt), tägliche Sicherung im Pro-Tarif. Nicht im Browser, nicht auf dem Gerät. Beim Kontowechsel auf ein anderes Gerät sind die Texte nach dem Login da. Bei Kontolöschung werden sie mitgelöscht (`on delete cascade`); vorher Export anbieten.

## 4. Bedienung (siehe Bild `mock_eigene_bausteine.png`)

Entscheidung des Autors: Die Bearbeitung eigener Texte bekommt ein eigenes Werkzeug im Menü, damit das Arbeitsinterface des OP-Berichts nicht überladen wird. Die Kachel „OP-Manuale“ entfällt, an ihrer Stelle steht „Meine Textbausteine“ (Untertitel „Eigene Formulierungen für den OP-Bericht“). Vorgabe des Autors 12.12.2026: Startseite und übriges Layout bleiben unverändert. Die neue Kachel übernimmt exakt Platz, Größe, Rahmen und Schriftstil der bisherigen Kachel (keine Hervorhebung, kein „neu“-Etikett; im Mock-up nur zur Kennzeichnung gelb). Das Werkzeug nutzt die vorhandene `ToolKopfleiste`, dieselben Listen- und Kartenstile wie Klassifikationen und Implantatpreise; keine neuen Farben, keine neuen Bausteine im Design.

Das Werkzeug zeigt alle Bausteine des OP-Berichts nach Sektion (Vorfuß, Mittelfuß, Rückfuß, OSG, Diabetischer Fuß, Allgemein) als Liste mit Suchfeld; jede Zeile trägt „Original“ oder „eigener Text“, bei verändertem Autor-Baustein zusätzlich „Original aktualisiert“. Antippen öffnet darunter die Karte mit dem Text im Eingabefeld (Original oder gespeicherte eigene Fassung) und dem Satz „Gilt nur für Ihr Konto. Kodes und Fallsteuerung ändern sich dadurch nicht. Keine Patientendaten eintragen.“

Beim Tippen prüft die App live, ob alle Marker des Originals noch enthalten sind (`§…§` und `{ZUSATZ:…}`); grüner Hinweis bei vollständig, gelber Hinweis mit Liste der fehlenden Marker sonst. Speichern ist auch mit fehlenden Markern möglich, aber erst nach Bestätigung („Ohne §SEITE§ wird die Seite in diesem Absatz nicht mehr eingesetzt“). Drei Knöpfe: „Speichern“, „Original anzeigen“ (Autor-Text zum Vergleich, Unterschiede hervorgehoben), „Zurücksetzen“ (löscht die eigene Fassung nach Rückfrage).

Am Ende jeder Sektion „+ eigener Absatz anlegen“ (Titel und Text); der Absatz erscheint im OP-Bericht als eigener Chip in dieser Sektion und wird beim Setzen am Sektionsende vor dem Wundverschluss eingefügt. Keine Marker, keine Kodes. Fußzeile des Werkzeugs: Zähler, Export als JSON-Datei, Import mit Vorschau, „Alle zurücksetzen“ mit Rückfrage.

Im OP-Bericht ändert sich am Layout nichts: keine Stiftsymbole, keine Editorkarte, keine neuen Marken an den Chips. Einziger sichtbarer Unterschied ist eine Textzeile im Kopf der Vorschau („1 eigener Baustein in diesem Bericht“), wie heute die Statuszeile zu den Kodes; ob der eigene Absatz in der Vorschau zusätzlich leicht unterlegt wird, entscheidet der Autor (Vorschlag: nein, nur die Zeile). In die Kopie und in Word geht reiner Text ohne Markierung.

## 5. Ablauf im Code (Skizze)

1. Nach der Anmeldung lädt `useKontoStatus`-Nachbar `ladeTextbausteine()` die Tabelle (eine Abfrage, `select * where user_id = auth.uid()`), zusammen mit den Preisen; Status „laedt“ sperrt den OP-Bericht-Text so lange wie heute die Zahlen.
2. Überlagerung: `T` bleibt das Objekt aus `optexte.json`; vor der ersten Nutzung wird eine Kopie `T_ORIG` gezogen und die eigenen Fassungen per `Object.assign(T, eigene)` eingespielt. Dadurch greifen alle rund 90 `T.<schlüssel>`-Stellen ohne Änderung auf die eigene Fassung zu. Zurücksetzen schreibt `T[schlüssel] = T_ORIG[schlüssel]`. Die Visite (Z. 10002) liest denselben Pfad.
3. Zusatzabsätze: eigene Chips werden aus der Tabelle erzeugt (`art = 'zusatz'`) und an das Ende der jeweiligen Sektion gehängt; der Zusammenbau fügt sie wie einen `{ZUSATZ:…}`-Baustein ein.
4. Markerprüfung: Marker des Originals per Regex `§[A-Z_]+§|\{ZUSATZ:[a-z0-9_]+\}` sammeln, Differenz zur eigenen Fassung anzeigen.
5. Das Werkzeug „Meine Textbausteine“ ist ein neuer `tool`-Zweig in `App` (wie „preise“, Z. 10627 ff. zeigt das Muster am Beispiel „manuale“), mit `ToolKopfleiste` und `MitRundgang`.
6. Speichern per `upsert` (`onConflict: user_id,schluessel`), Rückmeldung wie bei den Preisen (Toast), bei Fehler bleibt der Editor offen und der Text erhalten.
7. Markierung in der Vorschau: der Zusammenbau umschließt eigene Absätze mit einer unsichtbaren Markierung (zum Beispiel `⁣` am Anfang), die Vorschau färbt, die Kopie entfernt sie.
8. „Original aktualisiert“: beim Laden Vergleich `original_stand` der Zeile mit `T_STAND[schlüssel]`; bei Abweichung gelber Hinweis am Chip und im Editor.

## 6. Vorteile

Die Nutzer bekommen ihren eigenen Sprachstil, ohne dass der Autor jede Variante pflegen muss; das ist der häufigste Einwand von Kollegen gegen fremde Vorlagen. Die zentralen Bausteine bleiben geprüft und versioniert, Kodierung und Fallsteuerung bleiben unangetastet, weil sie an Chips und `opsteuerung.json` hängen, nicht am Text. Technisch ist es ein bekanntes Muster (Preise, Materialsatz), die Infrastruktur steht. Die Texte folgen dem Konto, nicht dem Gerät. Für den Vortrag und das Marketing ist es ein greifbares Argument („Ihre Formulierungen, unsere Kodierlogik“).

## 7. Nachteile und Grenzen

Der Satz „jeder Satz ist ein ärztlich geschriebener, versionierter Baustein mit Quelle“ gilt für eigene Fassungen nicht mehr; die Verantwortung für eigene Texte liegt beim Nutzer, und das muss in Nutzungsbedingungen, Datenschutzerklärung (neue Tabelle, Betreiber kann sie einsehen) und im Hinweis beim Speichern stehen. Wenn der Autor einen Baustein verbessert (neuer Kodierhinweis, geänderte Sprachregel), kommt das bei Nutzern mit eigener Fassung nicht an; der Hinweis „Original aktualisiert“ mildert das, erzwingt aber nichts. Eigene Texte können fachlich falsch oder unvollständig sein; die App kann das nicht prüfen. Der Prüfstand mit den Referenzfällen deckt eigene Fassungen nicht ab. Mehr Code in `app.html` (Editor, Markerprüfung, Einstellungen), mehr Fehlermöglichkeiten. Ohne Netz keine eigenen Bausteine; das gilt heute schon für die Preise.

## 8. Fehlerquellen und Gegenmaßnahmen

Marker fehlen oder sind falsch geschrieben: Live-Prüfung, Bestätigung vor dem Speichern, Original per Knopf sichtbar. Eigene Fassung veraltet: `original_stand` und Hinweis; in den Einstellungen eine Liste aller betroffenen Bausteine. Patientendaten im Baustein: Hinweis im Editor, einfache Sperre für Muster wie Datumsangaben mit Jahr, Fallnummern, „Herr/Frau <Name>“; dazu Längenbegrenzung 6.000 Zeichen. Zwei Geräte gleichzeitig: `upsert` mit `aktualisiert`, die App zeigt beim Speichern „auf einem anderen Gerät zuletzt geändert am …“ und fragt, bevor sie überschreibt. Ladefehler (Netz, abgelaufene Sitzung): Sperre wie bei den Preisen („Ihre Textbausteine konnten nicht geladen werden“), kein stilles Zurückfallen auf das Original, sonst schreibt der Nutzer einen Bericht mit dem falschen Wortlaut, ohne es zu merken. Versehentliches Zurücksetzen: Rückfrage, dazu Export. Kopie enthält Markierungen: Kopierfunktion entfernt alle Steuerzeichen, Gegenprobe im Prüfstand. Zusatzabsatz an falscher Stelle (vor dem Debridement-Anker, hinter dem Wundverschluss): feste Einfügeposition am Sektionsende vor dem Verschluss, keine freie Platzierung in der ersten Fassung. Einfügung in Texte mit Sonderlogik (DF-Block Z. 6219–6264: letzter Absatz ist der Wundabschluss, VAC ersetzt ihn; Anker „Beurteilung des Knochens:“ für die Teilamputation): bei diesen Bausteinen Hinweis im Editor, dass Absatzstruktur und Anker erhalten bleiben müssen, Prüfung wie bei den Markern. Rechtliches: Nutzungsbedingungen vor dem Livegang ergänzen (eigene Inhalte, Verantwortung, keine Patientendaten), Datenschutzerklärung um die Tabelle ergänzen; beides nach Rücksprache mit der Kanzlei.

## 8a. Entfernung der OP-Manuale

Die Kachel „OP-Manuale“ (Menü Z. 10494–10498, Werkzeugzweig Z. 10627–10635, Komponente `OPManuale` Z. 7825 ff., Rundgang-Schritt Z. 9677–9679) öffnet Hersteller-PDFs als Google-Drive-Vorschau im iframe (`data/referenz.json`, Block `MANUALE`: 4 Kategorien, 18 Einträge: OSG-Prothesen, OSG/Rückfuß, Implantatsysteme, Unterlagen Abrechnung). Das verstößt ohnehin gegen die Regel „keine externen Einbettungen“ aus `BRAND.md` und gegen den Satz „0 Tracker, CDNs“ auf der Folie und der Landingpage; mit dem Wegfall ist das bereinigt.

Code (Teil von Auftrag A): Kachel, Werkzeugzweig und Komponente entfernen, `BASE_URL` (Z. 7832) mit, Rundgang-Schritt auf die verbleibenden Kacheln kürzen, `data-tour="manuale"` entfällt. Daten (Cowork, nach dem Code-Schritt): Block `MANUALE` aus `referenz.json` entfernen, Bucket-Upload durch den Autor. Landingpage (`index.html`): im Block „OP-Anleitungen und Röntgenmessungen griffbereit“ die OP-Anleitungen streichen, Titel „Röntgenmessungen griffbereit“; kommt in den laufenden Landingpage-Auftrag als Punkt 9. Entscheidung des Autors 12.12.2026: Alle 18 Einträge entfallen ersatzlos, auch die fünf Abrechnungs-Unterlagen (Positivliste, Vergütungstabelle, AOP-Katalog, AOP-Vertrag, MD-Vereinbarung); keine Quellenliste als Ersatz. Die Drive-Dateien selbst bleiben beim Autor, die App verweist nicht mehr darauf.

## 9. Umsetzung in Etappen

Etappe 0, Autor (15 Minuten): Tabelle und RLS in Supabase anlegen (SQL aus Abschnitt 3, als Migration `supabase/migrations/<datum>_nutzer_textbausteine.sql` ins Repo und in `SUPABASE_SETUP.md`), Zweitkonto zum Testen bereit.

Etappe 1, Datenschritt Cowork: `T_STAND` in `optexte.json` erzeugen (Hash je Baustein per Skript), Bucket-Upload durch den Autor.

Etappe 2, Code-Auftrag A „Werkzeug Meine Textbausteine“: OP-Manuale entfernen (Abschnitt 8a), neue Kachel und Werkzeugzweig, Laden, Überlagerung von `T`, Liste nach Sektion mit Suche, Editor mit Markerprüfung, Speichern, Zurücksetzen, Zählzeile im Kopf der Vorschau, saubere Kopie; keine Layoutänderung an Startseite und OP-Bericht. Gegenprobe: Zweitkonto, Kachel „OP-Manuale“ weg, Kachel „Meine Textbausteine“ öffnet die Liste, Chevron-Text ersetzen, Bericht zeigt eigene Fassung, Kopie ohne Markierung, Kodes unverändert, 89 Referenzfälle mit Hauptkonto zeichengleich, zweites Gerät zeigt dieselbe Fassung, Zurücksetzen stellt das Original her, Markerprüfung bei entferntem `§SEITE§`.

Etappe 3, Code-Auftrag B „Zusatzabsätze, Export, Hinweise“: „+ eigener Absatz anlegen“ je Sektion, Export, Import, „Alle zurücksetzen“, Hinweis „Original aktualisiert“ in Liste und Karte, Rundgang für das neue Werkzeug. Gegenprobe: Zusatzabsatz am Sektionsende vor dem Verschluss, Export/Import roundtrip, Hinweis nach Änderung eines Bausteins im Zweitkonto-Vergleich.

Etappe 4, Texte: Nutzungsbedingungen und Datenschutz (Kanzlei), Hilfetext im Rundgang OP-Bericht, Zeile auf der Landingpage („Eigene Formulierungen je Konto“).

Später, nach demselben Muster: Sprechstundenbrief (Befund- und Empfehlungssätze aus `diagnosen.json`), dort mit derselben Tabelle und einem Präfix im Schlüssel.

## 10. Offene Entscheidungen des Autors

Dürfen eigene Fassungen Marker weglassen (Vorschlag: ja, nach Bestätigung) oder ist das gesperrt? Sollen Zusatzabsätze schon in Auftrag A oder erst in B kommen (Vorschlag: B)? Soll „Original aktualisiert“ nur hinweisen oder den Nutzer beim nächsten Öffnen aktiv fragen (Vorschlag: nur hinweisen, Liste in den Einstellungen)? Längenbegrenzung 6.000 Zeichen je Baustein (Vorschlag: ja). Eigene Absätze in der Vorschau unterlegen oder nur die Zählzeile (Vorschlag: nur die Zählzeile)? Startzeitpunkt: nach Leipzig, zuerst Etappe 0 und 1.
