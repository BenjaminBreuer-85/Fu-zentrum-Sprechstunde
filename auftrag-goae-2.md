# Auftrag GOÄ 2: Prüfungen und hinterlegte Begründungen im Abschnitt „GOÄ (im Aufbau)“

Stand: 31.12.2026 · Freigabe des Autors 31.12.2026 („ok“ auf die Frage nach dem zweiten Auftrag) · Grundlage: `vorschlag-goae-vollstaendigkeit-begruendungen-1.md`, `vorschlag-goae-2-texte.md`, `gegenprobe-goae-1-2026-12-31.md` · Betrifft `app.html` (Zeilenangaben auf md5 22acfeeb, 1.056.021 Bytes, Commit 5df6ed5) und `goae_testfaelle.json` im Repository-Root.

Beilagen der Cowork-Sitzung. Rechner und Testfälle liegen im Ordner `auftrag-goae-2/` im Repository-Root, damit die laufende Datei `goae_testfaelle.json` erst im selben Commit wie `app.html` ersetzt wird:

- `goae_rechner.js` (md5 6f040e2c): Rechner Version 2 mit drei Hilfsfunktionen. Bitte unverändert übernehmen.
- `goae_testfaelle.json` (md5 3dfa6ab4): 62 Fälle. Die ersten 31 sind die bisherigen, mit gleichen Zeilen, Summen und Hinweisen.
- `data/goae.json` (md5 db83caa1): Katalog mit den zwei neuen Teilen `BEGRUENDUNGEN` und `PRUEFUNGEN`. Nicht Teil des Commits. Die Cowork-Sitzung legt ihn nach Freigabe des Autors nach `data/`; bis dahin liegt dort der Katalog f4eca9a8 ohne die neuen Teile.

## Vorgabe des Autors

„Umfangreich und ohne Lücke abrechnen, aber nicht übertreiben.“ Und: Für jeden Faktor über dem Schwellenwert soll hinterlegt sein, was als Begründung trägt und was dafür in der Dokumentation stehen muss.

## Grundsatz

- Auftrag GOÄ 1 bleibt gültig, auch die Unverändert-Garantie: Ohne Schalter oder ohne `goae.json` ist die App zeichengleich zu heute. Der Brieftext ändert sich nie.
- **Neu dazu:** Mit Schalter an und einem Katalog ohne die Teile `PRUEFUNGEN` und `BEGRUENDUNGEN` (der heutige Katalog f4eca9a8) sieht der Abschnitt aus wie heute und rechnet wie heute. Alles Neue hängt an diesen zwei Teilen.
- Im Code steht kein Begründungstext, kein Prüftext, keine Schwelle und keine Zuordnung von Befunden. Alles kommt aus `goae.json`. Im Code stehen nur die Überschriften der Bedienung.
- Es gibt keinen Knopf, der mehrere Faktoren auf einmal anhebt. Die App setzt nie selbst einen Faktor.

## Änderungen

### 1. Rechner ersetzen (Z. 1747 bis 1905)

Den Block zwischen „Reine Funktion ohne Seiteneffekte“ und „Ende des uebernommenen Rechners“ durch den Inhalt von `goae_rechner.js` ersetzen (ohne die letzte Zeile `module.exports`). Neu sind `goaeGruende`, `goaeBegruendung`, `goaeOhneTatsache` und in `goaeBerechne` der Schritt 9.

Neue Eingaben, alle optional:

| Feld | Inhalt |
|---|---|
| `beratungMinuten` | Zahl oder leer |
| `neuroBereiche` | Liste von Kennungen aus `PRUEFUNGEN.neuro.bereiche` |
| `begruendungen[nr]` | wie bisher ein Text, oder `{grund, felder}` mit einem Grund aus `BEGRUENDUNGEN` |
| `dokumentiert` | was der Brief hergibt, siehe Punkt 3 |

Neue Ausgaben: `luecken`, `belege`, `mass`, jeweils Listen von `{id, nr, text}`. Je Zeile zusätzlich `grund`, `begruendungFehlend`, `begruendungWerte`. `begruendung` ist bei einem gewählten Grund der fertig zusammengesetzte Text.

### 2. Abschnitt, Teil 1 „Angaben zum Termin“ (Z. 2028 bis 2044)

Beide Ergänzungen nur, wenn `GOAE.PRUEFUNGEN` vorhanden ist.

**Dauer der Beratung.** Unter den vier Beratungs-Chips ein Zahlenfeld „Dauer in Minuten“ (ganze Zahl, leer erlaubt), Breite wie das Faktorfeld.

- Eine Eingabe setzt den Chip: unter `PRUEFUNGEN.beratung.chipAb.ab10` „unter 10 Min.“, ab diesem Wert „ab 10 Min.“, ab `chipAb.ab20` „ab 20 Min.“.
- Ein Klick auf einen Chip ändert das Zahlenfeld nicht. Ein leeres Feld ändert den Chip nicht.
- Der Wert geht als `beratungMinuten` in die Eingabe.

**Bereiche der Nr. 800.** Ist „Neurologische Untersuchung (800)“ an, erscheinen darunter die Chips aus `PRUEFUNGEN.neuro.bereiche` und klein der Text `PRUEFUNGEN.neuro.hinweis`.

- Bereiche, die der Brief belegt (`dokumentiert.neuroBereiche`), sind vorgewählt und tragen „aus dem Brief“. Abwählen wie bei den übrigen Ableitungen.
- Die gewählten Bereiche gehen als `neuroBereiche` in die Eingabe. Der Rechner schreibt sie als Zusatz in die Zeile 800, damit stehen sie auch im Kopiertext.

### 3. Was der Brief hergibt: neues prop `dok` (Einhängepunkt Z. 6903 bis 6918)

Neben den bisherigen props bekommt `GoaeAbschnitt` ein Objekt `dok`, das unverändert als `eingabe.dokumentiert` an den Rechner geht. Es beschreibt den Brief, unabhängig davon, was im Abschnitt abgewählt ist.

| Feld | Herkunft |
|---|---|
| `sono` | dieselbe Liste wie `gSono` |
| `duplex` | `gDuplex` |
| `score` | `gScore` |
| `befund` | im normalen Brief `gBefund`; in der Verlaufskontrolle (`kontrolleMode`) wahr, wenn in `kv2Sel` ein Baustein einer Gruppe aus `PRUEFUNGEN.kontrolleBefund` gewählt ist, sonst falsch; bei Metallentfernung (`meMode`) und ZNA (`znaMode`) `null`, das heißt nicht bekannt, dann prüft der Rechner die Untersuchung nicht |
| `neuroBereiche` | für jeden gesetzten Befund in `befState`, dessen Kennung in `PRUEFUNGEN.neuro.befunde` steht, der zugeordnete Bereich; ohne Doppelte |
| `massnahmen` | die Maßnahmen, die `ABLEITUNG_KONTROLLE` aus `kv2Sel` ergibt (dieselbe Auswertung wie für `abgeleitetM`), als Liste der Kennungen; außerhalb der Verlaufskontrolle leer |
| `voroperation` | `stnText`, wenn `vorOPs` an ist, sonst leer |
| `bildgebung` | je Eintrag in `bilder` mit `typ`: Typ, Bezeichnung der Region und, wenn eingetragen, „vom“ und das Datum; Einträge mit Komma verbunden |

Der Block bleibt hinter dem Riegel `goaeAktiv()`. Ist der Riegel zu, wird nichts davon berechnet.

### 4. Abschnitt, Teil 3 „Ziffern und Summe“: Begründung je Zeile (Z. 2118 bis 2120)

Nur wenn `GOAE.BEGRUENDUNGEN` vorhanden ist. Sonst bleibt das Freitextfeld wie heute.

Liegt der Faktor einer Zeile über dem Schwellenwert:

- Chips der Gründe aus `goaeGruende(z.nr, GOAE).gruende` (Beschriftung `label`) und am Ende der Chip „Eigener Text“. Gibt es für die Ziffer keine Gruppe, erscheint nur das Freitextfeld wie heute.
- Voreinstellung ist „Eigener Text“ mit dem Freitextfeld wie heute. `begruendungen[nr]` ist dann der Text.
- Ist ein Grund gewählt, ist `begruendungen[nr]` das Objekt `{grund, felder}`. Angezeigt werden:
  - je Feld des Grundes ein Eingabefeld, Platzhalter `label`, und wenn vorhanden „z. B. “ mit `beispiel`. Hat der Nutzer nichts eingetragen, zeigt das Feld den Wert aus `z.begruendungWerte[feld.id]` (Wert aus dem Brief oder aus den Angaben). Felder mit `art: "zahl"` sind Zahlenfelder.
  - klein und grau: „In der Akte muss stehen: “ und `doku`.
  - wenn `z.begruendung` nicht leer ist: der fertige Text in einem hellen Kasten.
- Unter den Chips klein und grau „Trägt nicht:“ und die Einträge aus `nichtTragfaehig` der Gruppe.
- Wechsel des Grundes leert die eingetragenen Felder dieser Zeile. Sinkt der Faktor auf den Schwellenwert oder darunter, verschwindet die Auswahl; der Zustand bleibt bis „Neu“ erhalten.

Kopiertext: unverändert im Aufbau. Die Zeile „Begründung:“ nimmt `z.begruendung`.

### 5. Abschnitt, neuer Teil „4 · Prüfung“

Nur wenn `GOAE.PRUEFUNGEN` vorhanden ist. Nach der Karte „3 · Ziffern und Summe“, innerhalb des Abschnitts.

- Drei Listen mit Zwischenüberschrift im Stil von `cat`: „Im Brief, nicht berechnet“ (`erg.luecken`), „Berechnet, Beleg prüfen“ (`erg.belege`), „Faktoren“ (`erg.mass`). Je Eintrag eine Zeile mit `text`, Darstellung wie die Hinweise der Karte.
- Eine leere Liste erscheint nicht. Sind alle drei leer: eine Zeile „Keine Auffälligkeit.“
- Liegt mindestens eine Zeile über dem Schwellenwert, stehen unter „Faktoren“ zuerst klein und grau die Sätze aus `BEGRUENDUNGEN.grundsatz`.
- Die Prüflisten stehen nicht im Kopiertext.

### 6. Faktorfeld (Fund aus der Gegenprobe GOÄ 1)

- Ist `z.max` gleich `z.schwelle` (Zuschläge), ist das Feld gesperrt.
- Verlässt der Nutzer das Feld mit einem Wert über `z.max` oder unter 1, wird der Wert auf die Grenze gesetzt. Der Rechner begrenzt weiterhin selbst.

### 7. Selbsttest (Z. 14042 bis 14087)

- **(24) erweitern**, nur wenn die Teile vorhanden sind: jede Ziffer in `BEGRUENDUNGEN.gruppen[].ziffern` steht in `ZIFFERN`; keine Ziffer steht in zwei Gruppen; jeder Platzhalter `{name}` im `text` eines Grundes hat ein Feld mit dieser Kennung und umgekehrt; jeder Wert in `PRUEFUNGEN.neuro.befunde` ist eine Kennung aus `bereiche`; jede Kennung in `PRUEFUNGEN.neuro.befunde` kommt als Befund in `diagnosen.json` vor (`DIAG[].befunde[].id`); jede Kennung, die der Rechner als Prüftext braucht (`luecke_…`, `beleg_…`, `mass_…` in `goae_rechner.js`), steht in `PRUEFUNGEN.texte`.
- **(25) erweitern:** Fälle mit `braucht: "PRUEFUNGEN"` werden übersprungen, wenn der geladene Katalog diesen Teil nicht hat. Hat er ihn, vergleicht die Prüfung zusätzlich `luecken`, `belege` und `mass` (jeweils die Liste der Texte) und `begruendungen` (je Zeile mit Begründung der Text) mit `erwartet`.
- (15) „Reset unvollständig“ bleibt 0: Der neue Zustand liegt im Abschnitt und fällt mit dessen `key`.

## Nicht ändern

- Brieftext, Kopieren des Briefes, QR-Code, Erlössimulation, OP-Bericht, alle anderen Datendateien.
- Die Teile 1 und 2 des Abschnitts außer den zwei Ergänzungen oben. Voreinstellungen und Ableitungen aus Auftrag GOÄ 1 bleiben.
- Einstellungen, Startseite und übriges Layout.

## Erwartung

**Unverändert, wie in Auftrag GOÄ 1**, gegen den Stand 22acfeeb: (a) `goae.json` fehlt, (b) Datei vorhanden und Schalter aus, (c) Schalter an: Brieftext, Kopiertext des Briefes und alle bestehenden Abschnitte. Alle Matrizen zeichengleich: Fuß-Briefe 111, UC-Briefe 53, OP-Berichte Fuß 28, UC-OP-Berichte 46, Metallentfernung 26, Erlöskarte Metallentfernung 108, Verlaufskontrolle und ZNA 26, Endoprothetik 13, Stand 2026. Seitentext und Bildschirmfotos bei 375 px und 1400 px gleich.

**Schalter an, alter Katalog (f4eca9a8):** Der Abschnitt ist im Seitentext gleich zu heute. Kein Feld „Dauer in Minuten“, keine Bereiche, kein Teil 4, Begründung als Freitext. Selbsttest (24) und (25): 0 Treffer, die 31 Fälle mit `braucht` sind übersprungen.

**Schalter an, neuer Katalog (db83caa1):**

- Alle Beträge aus Auftrag GOÄ 1 bleiben: 99,30 €; 147,30 / 159,47 / 176,80 / 188,97 €; 12,74 €; 46,92 € und 136,82 €; 6,03 € und 21,44 €.
- Hallux valgus, sonst nichts geändert: Teil 4 zeigt unter „Im Brief, nicht berechnet“ den Satz „Die Beratungsdauer ist nicht eingetragen. …“.
- „Dauer in Minuten“ 35: Chip „ab 20 Min.“ ist gewählt, der Satz zur Beratungsdauer verschwindet.
- Dazu Sonographie mit einer Struktur (Nr. 1 statt Nr. 3), Faktor der Nr. 1 auf 3,5: Chips „Zeitaufwand“, „Fremdbefunde“, „Vorgeschichte“, „Verständigung“, „Eigener Text“. Nach Wahl „Zeitaufwand“: Feld „Minuten“ zeigt 35; Teil 4 zeigt „Nr. 1: Die Begründung ist unvollständig. Es fehlt: Anlass.“ Nach Eintrag „Abwägung von drei Behandlungswegen“: fertiger Text „Beratung von 35 Minuten wegen Abwägung von drei Behandlungswegen“, im Kopiertext als Begründung, kein Eintrag mehr unter „Faktoren“.
- Freitext „Sehr hoher Zeitaufwand“ bei Faktor über dem Schwellenwert: „Nr. …: Die Begründung nennt keine Tatsache aus dem Fall.“
- Untersuchung „vollständig (7)“: unter „Berechnet, Beleg prüfen“ der Satz „Nr. 7 verlangt Inspektion, Palpation und orientierende Funktionsprüfung …“.
- Diagnose „Diffuse Beschwerden“ mit gesetztem Achillessehnenreflex, Fußheber/Fußsenker und Sensibilität, Nr. 800 aus: „Im Brief stehen neurologische Befunde aus 3 Bereichen (Reflexe, Motorik, Sensibilität). Nr. 800 ist nicht angesetzt.“ Nr. 800 an: drei Bereiche vorgewählt mit „aus dem Brief“, Zeile 800 mit Zusatz „Reflexe, Motorik, Sensibilität“, kein Eintrag zu Nr. 800 in Teil 4.
- Nr. 800 an ohne neurologischen Befund im Brief: „Nr. 800: 0 von mindestens 3 Bereichen gewählt (…). Mit weniger ist es Nr. 5.“
- Eine Sonographie-Struktur abgewählt: „Sonographie … steht im Brief und ist abgewählt.“
- Injektion ins Gelenk ohne Ort: „Injektion ins Gelenk oder an den Nerv: Der Ort fehlt.“ und „Nicht im Brief genannt: Injektion ins Gelenk oder an den Nerv. In der Akte dokumentieren.“
- Verlaufskontrolle, Wundkontrolle mit „Der Verband wurde erneuert.“ und einem Befund-Baustein, Untersuchung „symptombezogen“: Teil 4 zeigt „Keine Auffälligkeit.“
- Metallentfernung und ZNA: kein Eintrag „Im Brief steht kein Untersuchungsbefund.“
- Faktorfeld der Nr. 401 ist gesperrt.
- „Neu“ setzt Minuten, Bereiche und Gründe zurück.
- Selbsttest (24) und (25): 0 Treffer mit allen 62 Fällen.
- Handy, 375 px: Abschnitt ohne Überlauf, auch mit gewähltem Grund und Teil 4.

## Reihenfolge

1. Der neue Katalog `goae.json` kann schon vor dem Code in den Bucket: Der heutige Code (22acfeeb) läuft damit unverändert (am Prüfstand belegt: Selbsttest gleich, Beträge gleich).
2. `app.html` und `goae_testfaelle.json` zusammen committen und pushen.
3. Danach fährt die Cowork-Sitzung die Gegenprobe.

Bitte in der Vollzugsmeldung nennen: jede geänderte Bestandszeile außerhalb des Rechners und des Abschnitts, mit Begründung; die Zeilennummern von Teil 4 und der Begründungsauswahl.
