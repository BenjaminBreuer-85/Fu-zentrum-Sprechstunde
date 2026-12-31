# Auftrag GOÄ 1: Ziffern im Sprechstundenbrief, schaltbar in den Einstellungen

Stand: 31.12.2026 · Freigabe des Autors 31.12.2026 („Mache gleich rein, aber default aus. An den Schalter Vermerk, dass noch im Aufbau“) · Grundlage: `konzept-goae-arbeitsversion.md`, `recherche-goae-sprechstunde-2026-12-31.md` · Betrifft `app.html` (Zeilenangaben auf md5 29c622ef, 1.014.029 Bytes) und eine neue Datei `goae_testfaelle.json` im Repository-Root.

Beilagen der Cowork-Sitzung:

- `goae_rechner.js` (md5 32eb7f17): der Rechner als reine Funktion. Bitte unverändert übernehmen.
- `goae_testfaelle.json` (md5 7f0b8d47): 31 Fälle mit erwartetem Ergebnis.
- `data/goae.json` (md5 f4eca9a8): Katalog. Kommt nach dem Push, nicht Teil des Commits.

## Grundsatz

- Das Feature ist für alle Nutzer vorhanden, aber ausgeschaltet. Ohne Schalter und ohne `goae.json` verhält sich die App zeichengleich zu heute.
- Der Brieftext ändert sich nie. Die Ziffern stehen in einer eigenen Karte auf der Eingabeseite.
- Im Code steht kein Betrag, keine Punktzahl und keine Ziffernregel. Alles kommt aus `goae.json`.
- Keine Speicherung von Falldaten. Gespeichert wird nur die Schalterstellung.

## Unverändert-Garantie (Vorgabe des Autors 31.12.2026)

Die bestehende App und ihre Struktur bleiben ohne die GOÄ-Funktion vollständig unverändert. Dafür gilt:

1. **Ein Riegel.** Eine einzige Bedingung `goaeAktiv` (Schalter an und `goae.json` geladen) umschließt alles Neue im Brief. Ist sie falsch, wird der Abschnitt nicht erzeugt, es läuft kein neuer Effekt und kein neuer Zustand wird gelesen.
2. **Nur Hinzufügungen.** Keine bestehende Funktion liest GOÄ-Zustand: nicht die Brief-Erzeugung, nicht das Kopieren, nicht QR, nicht die Erlössimulation, nicht der OP-Bericht. Bestehende Zeilen werden nur an vier Einhängepunkten berührt: Ladeliste, Einstellungen, eine Stelle im Brief vor „Vorschau & Export“, `resetAll()`.
3. **Eigene Datei.** Keine vorhandene Datendatei wird geändert oder erweitert.
4. **Keine Verschiebung.** Reihenfolge, Nummerierung und Inhalt der Abschnitte ① bis ⑥, die Kopfleiste und „Vorschau & Export“ bleiben gleich, auch bei eingeschaltetem Schalter.

Bitte in der Vollzugsmeldung jede bestehende Zeile nennen, die geändert wurde (nicht nur verschoben), mit Begründung.

## Änderungen

### 1. Daten laden

Neue Gruppe `goae` (Datei `goae.json`), lokal aus `./data/`, produktiv aus dem Bucket. Sie ist optional wie die Merkblätter (Z. 462 bis 470): Fehlt die Datei, gibt es keinen DATEN-FEHLER, `window._DATA.goae` ist dann leer und das Feature unsichtbar. Der Selbsttest zeigt die Datei in der Liste der Datendateien, als fehlend ohne Fehler.

### 2. Einstellungen (`EinstellungenView`, Z. 13583 ff.)

Neuer Kasten „Abrechnung“ vor „Konto“, nur sichtbar, wenn `goae.json` geladen ist.

- Zeile „GOÄ-Ziffern im Sprechstundenbrief“ mit Schalter, Voreinstellung aus.
- Darunter klein und grau: „Noch im Aufbau. Ziffern und Beträge sind nicht von einer Abrechnungsstelle geprüft.“
- Speicherung auf dem Gerät wie die Schriftgröße (`SCHRIFT_MERKER`), neuer Schlüssel `ft-goae`.

### 3. Rechner

`goaeBetrag` und `goaeBerechne` aus `goae_rechner.js` auf Modulebene, unverändert. Eingabe und Ergebnis sind im Kopf der Datei beschrieben.

### 4. Sprechstundenbrief: Abschnitt „GOÄ (im Aufbau)“

Sichtbar, wenn der Schalter an ist und `goae.json` geladen ist. Entscheidung des Autors 31.12.2026: ein einziger Abschnitt, kein zweiter für die Maßnahmen.

- **Ort:** nach „⑥ Abschluss & Empfehlung“ und vor „Vorschau & Export“, in allen Pfaden und Anlässen des Briefes als letzter aufklappbarer Abschnitt.
- **Aussehen:** dieselbe Abschnitts-Komponente wie ① bis ⑥, Titel „GOÄ (im Aufbau)“ ohne Kreisnummer, beim Öffnen des Briefes und nach „Neu“ zugeklappt.
- **Aufbau im aufgeklappten Zustand, in dieser Reihenfolge:** der Vermerk „Noch im Aufbau. Ziffern und Beträge sind nicht von einer Abrechnungsstelle geprüft.“; „1 · Angaben zum Termin“; „2 · Maßnahmen am Termin“; „3 · Ziffern und Summe“.
- Skizzen der Cowork-Sitzung: „GOAE Skizze 1 zugeklappt.png“ und „GOAE Skizze 2 aufgeklappt.png“.

**Eingaben, eigener Zustand, alle in `resetAll()`:**

| Feld | Bedienung | Voreinstellung |
|---|---|---|
| Beratung | Chips „keine“, „unter 10 Min.“, „ab 10 Min.“, „ab 20 Min.“ | „unter 10 Min.“ |
| Voraussetzungen der Nr. 34 | Schalter, nur bei „ab 20 Min.“; Text daneben: „Nachhaltig lebensverändernde oder lebensbedrohende Erkrankung, festgestellt oder erheblich verschlimmert“ | aus |
| Erster Termin im Behandlungsfall | Schalter; Text daneben: „Dieselbe Erkrankung, innerhalb eines Monats“ | an; in der Verlaufskontrolle aus |
| Untersuchung | Chips „keine“, „symptombezogen (5)“, „vollständig (7)“ | „symptombezogen“, sobald ein Befund gesetzt ist (`befState`), sonst „keine“; nur solange der Nutzer das Feld nicht selbst geändert hat |
| Neurologische Untersuchung (800) | Schalter | aus |
| Brief (75) | Schalter | an |
| Scores (857) | Schalter | an, sobald ein Score-Feld ausgefüllt ist (Z. 5610 ff.); abschaltbar |
| Sonographie | keine eigene Eingabe: Liste der im Sonographie-Baustein gesetzten Strukturen (`sonoState`), Text „Bezeichnung + Seite“; bei „Bds.“ zwei Einträge (rechts, links). Strukturen mit dem Merkmal `immer` (Duplex) zählen nicht als Organ. | aus dem Brief |
| Duplex-Zuschlag (401) | Schalter | an, sobald im Sonographie-Baustein eine Struktur mit dem Merkmal `immer` (Duplex) gesetzt ist; von Hand schaltbar |
| Maßnahmen | Chips aus `MASSNAHMEN`, gruppiert nach `gruppe`. Gewählte Maßnahme zeigt: Varianten als Chips (bei mehr als einer), Textfeld „Ort“ (wenn `ort`), Zähler „Anzahl“ (wenn `anzahl`), den Text `hinweis` klein darunter. | keine |
| Auslagen | Zeilen mit „Art“ (Text) und „Betrag“ (Euro), hinzufügen und entfernen | keine |

**Automatisches Füllen aus dem Brief** (Vorgabe des Autors 31.12.2026: Der Abschnitt füllt sich mit dem Ausfüllen des Briefes, soweit der Brief die Maßnahme hergibt):

- Abgeleitete Angaben laufen live mit und tragen in der Auswahl den kleinen Vermerk „aus dem Brief“. Der Nutzer kann jede einzeln abwählen; eine abgewählte Ableitung kommt bis „Neu“ nicht wieder.
- Fest abgeleitet werden: Sonographie-Strukturen, Duplex, Score, Brief, die Voreinstellung der Untersuchung und „Erster Termin“ (siehe Tabelle oben).
- Aus der Verlaufskontrolle kommen die Maßnahmen über die Tabelle `ABLEITUNG_KONTROLLE` in `goae.json`: Ist der Baustein mit `gruppe` und `id` gewählt (`kv2Sel`), gilt die Maßnahme `massnahme` mit `variante` als gewählt. Im Code steht keine Zuordnung.
- Nicht abgeleitet werden Beratungsdauer, Nr. 7, Nr. 800 und Nr. 34. Diese wählt der Arzt.

**Wahl im Behandlungsfall:** Liefert der Rechner `alternative`, zeigt die Karte unter der Summe zwei Chips „Sonderleistungen ansetzen“ und „Stattdessen Nr. 1 und 5“ mit beiden Beträgen; die Auswahl geht als `behandlungsfallWahl` in die Eingabe. Voreinstellung „Sonderleistungen ansetzen“.

**Karte mit dem Ergebnis** (Aufruf `goaeBerechne` bei jeder Änderung):

- Je Zeile: `anzeigeNr`, `text`, darunter klein `zusatz`; Anzahl, wenn größer als 1; Faktor als Zahlenfeld (Schritt 0,1, von 1 bis `max`); Betrag.
- Bei Analogziffern eine zweite Zeile: „entsprechend Nr. {analog.nr}: {analog.bezeichnung}“. Ist `bezeichnung` leer, nur „entsprechend Nr. {analog.nr}“.
- Liegt der Faktor über `schwelle`, erscheint unter der Zeile ein Textfeld „Begründung“.
- Darunter: Summe Gebühren, Summe Auslagen, Gesamt. Beträge mit zwei Nachkommastellen und Komma.
- Darunter die `hinweise` als Liste.
- Fußzeile klein: „Im Aufbau. Nicht von einer Abrechnungsstelle geprüft. {`_GOAE_META.fassung`}“.
- Schaltfläche „Kopieren“ mit diesem Text:

```
GOÄ, Termin vom {heutiges Datum TT.MM.JJJJ}
{anzeigeNr}  {text}{, zusatz}  {anzahl}x  Faktor {faktor}  {betrag} €
  entsprechend Nr. {analog.nr}: {analog.bezeichnung}
  Begründung: {begruendung}
Auslagen: {art} {betrag} €
Summe Gebühren {…} € · Auslagen {…} € · Gesamt {…} €
Hinweise: {je Hinweis eine Zeile}
```

Der Text enthält keine Patientendaten. Die Zeilen „entsprechend“, „Begründung“, „Auslagen“ und „Hinweise“ entfallen, wenn sie leer sind.

### 5. Selbsttest

- Neue Prüfung (24), Art „Fehler“, Titel „goae.json: Maßnahmen, Ziffern, Rahmen“: jede Ziffer einer Variante steht in `ZIFFERN`, jeder `rahmen` steht in `RAHMEN`, jede Punktzahl ist eine ganze Zahl, jede Nummer in `REGELN.exklusiv` und `nr3NurNeben` steht in `ZIFFERN`.
- Neue Prüfung (25), Art „Fehler“, Titel „GOÄ-Rechner: Testfälle“: lädt `goae_testfaelle.json` aus dem Root (wie `hybrid_testfaelle_2027.json`) und vergleicht je Fall Zeilen (`nr`, `anzahl`, `faktor`, `betrag`), die drei Summen und die Hinweise mit `erwartet`.
- Beide Prüfungen entfallen ohne Meldung, wenn `goae.json` fehlt.

## Nicht ändern

- Brieftext, Kopieren des Briefes, QR-Code, Erlössimulation, OP-Bericht, alle Datendateien.
- Startseite und übriges Layout.

## Erwartung

Drei Lagen, in denen alles zeichengleich zum Stand 29c622ef sein muss: (a) `goae.json` fehlt, (b) Datei vorhanden und Schalter aus, (c) Schalter an, dann gilt es für Brieftext, Kopiertext des Briefes und alle bestehenden Abschnitte.

Schalter aus (Standard) oder `goae.json` fehlt:

- Kein neuer Abschnitt im Brief. Ohne `goae.json` auch kein Kasten „Abrechnung“.
- Alle Matrizen zeichengleich zum Stand 29c622ef: Fuß-Briefe 111, UC-Briefe 53, OP-Berichte Fuß 28, UC-OP-Berichte 46, Metallentfernung 26, Erlöskarte Metallentfernung 108, Verlaufskontrolle und ZNA 26, Endoprothetik 13. Stand 2026 ebenso.
- Selbsttest: 0 Fehler, Werte wie bisher.
- Der gesamte Seitentext (nicht nur die Briefvorschau) von Startseite, Einstellungen, Sprechstundenbrief und OP-Bericht ist gleich; Bildschirmfotos bei 375 px und 1400 px sind pixelgleich. In Lage (b) kommt in den Einstellungen nur der Kasten „Abrechnung“ dazu.

Schalter an, mit den Prüfdaten:

- Brieftext in allen 111 Fuß-Briefen zeichengleich.
- Hallux valgus, Beratung „ab 10 Min.“, Untersuchung „vollständig“, erster Termin, Brief an, ein Score, Sonographie mit zwei Strukturen: Zeilen 1, 7, 75, 857, 410, 420; Gebühren 99,30 €; Hinweis „Nr. 3 entfällt neben Nr. 75, 857, 410, 420; angesetzt ist Nr. 1. …“.
- Verlaufskontrolle, Brief aus, Beratung „unter 10 Min.“, Untersuchung „symptombezogen“, Injektion ins Gelenk mit Ort: eine Zeile 255 zu 12,74 €; Hinweis „Nr. 1 und 5 entfallen: …“.
- Erster Termin, Brief aus, Beratung „unter 10 Min.“, Untersuchung „symptombezogen“, zwei Injektionen (Anzahl 2), Hyaluronsäure mit Auslage 89,90 €: Zeilen 1, 5, 255 (2x); Gebühren 46,92 €, Gesamt 136,82 €.
- Zweitmeinung: Beratung „ab 20 Min.“ ohne bestätigte Nr. 34, erster Termin, Untersuchung „vollständig“, neurologische Untersuchung, Brief, Sonographie mit drei Strukturen, Duplex: Zeilen 1, 7, 800, 75, 410, 420 (2x), 401 (Faktor 1,0, nicht änderbar); Gebühren 147,30 €. Mit bestätigter Nr. 34: 176,80 €. Mit einem Score zusätzlich Nr. 857: 159,47 € und 188,97 €.
- Verlaufskontrolle, Anlass „Wundkontrolle“ mit „Der Verband wurde erneuert.“, Brief aus, Beratung „unter 10 Min.“, Untersuchung „symptombezogen“: Die Maßnahme „Verband“ ist ohne Zutun gewählt und trägt „aus dem Brief“; eine Zeile 200 zu 6,03 €; Hinweis „Wahlmöglichkeit: Nr. 1 und 5 statt der Sonderleistungen ergäbe 21,44 € statt 6,03 €.“ Nach Wahl „Stattdessen Nr. 1 und 5“: Zeilen 1 und 5, 21,44 €.
- Faktor der Nr. 1 auf 3,5 gesetzt: Feld „Begründung“ erscheint, Hinweis „Begründung fehlt“, bis Text eingetragen ist.
- „Neu“ setzt alle Felder des Abschnitts zurück. Selbsttest (15) „Reset unvollständig“ bleibt 0.
- Selbsttest (24) und (25): 0 Treffer.
- Handy, 375 px: Abschnitt und Karte ohne Überlauf.

## Reihenfolge

Erst `app.html` und `goae_testfaelle.json` committen und pushen. Danach fährt die Cowork-Sitzung die Gegenprobe, und der Autor lädt `goae.json` in den Bucket. Erst dann erscheint der Schalter bei den Nutzern.

Bitte in der Vollzugsmeldung nennen: Zeilennummern von Rechner, Abschnitt und Einstellungs-Kasten; ob der Ladeweg für die optionale Gruppe einen 404 im Bucket ohne Konsolenfehler abfängt.
