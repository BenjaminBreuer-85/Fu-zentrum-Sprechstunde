# Auftrag A an die Code-Sitzung: Endoprothetik im Sprechstundenbrief freigeben, EKIT-Block, eigene Implantatpreise

Stand 13.12.2026, freigegeben vom Autor („Ok“ zu Konzept, EKIT-Daten, Versionsregel und Implantatpreisen). Grundlage: `konzept-endo-sprechstundenbrief.md` (Abschnitte 3, 4b, 5 Punkte 1–9). Zeilenangaben beziehen sich auf `app.html` Commit a12cc00; 904abd7 hat die Fachrichtungs-Chips umgebaut, die Anker bitte über die zitierten Muster suchen. Ein Commit, eine Vollzugsmeldung.

## Voraussetzungen (liegen bereit)

- `data/endo.json` neu mit Block `ENDO_EKIT` (42.468 Byte, md5 9dd297ff…; alle 14 alten Blöcke byte-gleich). Vom Autor in den Bucket zu laden. Der Block enthält Kriterien, Chip-Labels, Briefsätze, Empfehlungssätze, Schwellen und Quellen; der Code füllt nur Platzhalter. Keine Brieftexte im Code.
- Supabase: keine neue Tabelle. `implantatpreise` (mit Spalte `sektion`) und `materialsatz` werden weiterverwendet.

## 1. Chip „Endoprothetik“ nur im Sprechstundenbrief freigeben

`var ENDO_AKTIV=false;` (Z. 2133) schaltet heute beide Chips: Sprechstundenbrief (Z. 3580–3582) und OP-Bericht (Z. 6952–6954). Aufteilen in `ENDO_AKTIV_SB = true` und `ENDO_AKTIV_OB = false`. Der OP-Bericht-Chip bleibt ausgegraut mit Tooltip. Der Kommentar Z. 2128–2132 wird entsprechend angepasst. Z. 3581 (beim Aktivieren Modi zurücksetzen, nur eine Auswahl seit 904abd7) bleibt. Beschriftung „Endoprothetik (in Arbeit)“ → „Endoprothetik“.

## 2. Laden

Nach dem Muster Z. 1182 (`ENDO_KONSTELLATIONEN`): `const ENDO_EKIT = window._DATA.endo.ENDO_EKIT;`. Fehlt der Block (alter Bucket-Stand), zeigt der Endo-Zweig statt der EKIT-Karte den gelben Hinweis „EKIT-Daten nicht geladen (endo.json ohne ENDO_EKIT)“, und die Vorschau bleibt leer; kein Absturz.

## 3. EKIT-Karte im Endo-Zweig

Im Block `{pfad === "endo" && <>` (ab Z. 3688) direkt unter den Diagnose-Chips (nach Septik/Kompartiment, vor Körpermaßen), nur wenn `ENDO_EKIT.giltFuer` die Diagnose enthält (coxarthrose, gonarthrose, knie_uni). Gelenk aus `ENDO_EKIT.gelenk[endoDiag]` → `ENDO_EKIT.huefte` bzw. `.knie`.

Aufbau, Stil wie die bestehenden Karten des Sprechstundenbriefs (keine neuen Farben, Chips `CB(...)`):
- Kopf: `ui.titel` („EKIT-Kriterien“), darunter `ui.untertitel[gelenk]`.
- Je Eintrag in `kriterien` eine Zeile mit Label:
  - `optionen` → eine Chip-Gruppe, genau ein Chip wählbar (Röntgen, Kontraindikation). Optionen mit `feld` zeigen bei Auswahl ein Eingabefeld (`kontraText`).
  - `id === "leidensdruck"` → keine eigenen Chips; zeigt den Stand des vorhandenen Felds Leidensdruck (hoch/mittel/niedrig) als Text und die Marke erfüllt/nicht erfüllt nach `erfuelltBei`. Ist Leidensdruck leer, gilt die Zeile als offen.
  - `id === "konservativ"` → Mehrfach-Chips aus `bausteine`, Zahlenfeld `konservMonate`. Erfüllt = Monate ≥ `mindMonate` und gewählte Bausteine ≥ `mindBausteine`.
  - `id === "schmerzdauer"` (nur Knie) → keine Eingabe; rechnet aus `dauer` + `dauerEinheit` auf Monate (Wochen ÷ 4,33, Monate, Jahre × 12) und zeigt erfüllt ab `mindMonate`. Ist `dauer` leer, gilt die Zeile als offen.
- Knie zusätzlich: `nebenkriterien.liste` als Mehrfach-Chips mit dem Label aus `nebenkriterien.label`.
- Zeile „Modifizierbare Risikofaktoren“: Chips aus `risikofaktoren`. Einträge mit `quelle: "risiken:<Name>"` sind keine eigenen Zustände, sondern lesen und setzen den Eintrag `<Name>` in der vorhandenen Liste `risiken` (sonst steht Nikotin doppelt oder gar nicht im Brief). `bmi30` ist nicht klickbar und folgt `endoBmi >= 30`. Einträge mit `feld` zeigen bei Auswahl das Feld (`hba1c`, `cortisonDatum`, `prednisolon`).
- Zeile Ziele: Freitext `ziele` (Placeholder aus den Daten) und Chip-Gruppe `einschaetzung`. Nicht Pflicht.
- Ergebniszeile (nicht klickbar) am Ende der Karte: `ui.ergebnisOffen` mit den fehlenden Pflichtzeilen (Labels aus `ergebnis.fehltLabels`), sonst `ui.ergebnisErfuellt` (grün, Stil der bestehenden grünen Statuszeilen) oder `ui.ergebnisNicht` (rot) mit `{fehlt}`.

Zustände als `useState` neben den vorhandenen Endo-States; „Neu“ setzt sie zurück. Bei Diagnosewechsel werden die EKIT-Zustände geleert.

Ergebnislogik (eine Funktion `ekitErgebnis()`, liefert `{offen:[], erfuellt:bool, fehlt:[], mitNeben:bool}`):
- offen: jede Pflichtzeile ohne Auswahl bzw. ohne Quellwert.
- Hüfte: erfüllt = alle Pflichtzeilen erfüllt.
- Knie: wie Hüfte; zusätzlich `mitNeben = true`, wenn genau eine Pflichtzeile aus {schmerzdauer, leidensdruck, konservativ} fehlt, Röntgen erfüllt ist, Kontraindikation „keine“ ist und mindestens ein Nebenkriterium gewählt ist (`ergebnis._regelNeben`). Dann gilt das Ergebnis als erfüllt mit `ergebnis.erfuelltMitNeben`.
- BMI beeinflusst das Ergebnis nicht (Leitlinie: Abwägung, keine Kontraindikation).

## 4. Brieftext

Im Briefzweig `if (pfad === "endo") {` (Z. 2966 ff.), nur bei EKIT-Diagnosen:
- Pflichtlogik: ist `ekitErgebnis().offen` nicht leer, `return ""` wie bei den bestehenden Pflichtfeldern (Z. 2969–2972), und die Vorschau zeigt `ui.vorschauHinweis` mit den fehlenden Labels an der Stelle, wo heute die Pflichtfeld-Hinweise stehen.
- Neuer Absatz vor der Therapie-Empfehlung (vor `if (!nurDiagnostik) {`, Z. 3099): Leerzeile, dann `briefTitel`, dann in dieser Reihenfolge die Sätze der Kriterien (Röntgen-Option `brief`; Leidensdruck `brief[wert]`; konservativ `briefErfuellt`/`briefNicht`/`briefNichtOhneDauer` mit `{monate}` und `{bausteine}` als Aufzählung der `brief`-Texte, verbunden mit Komma und „und“; Knie zuerst `schmerzdauer`; Kontraindikation `brief` mit `{kontraText}`), dann Knie `nebenkriterien.brief` wenn gewählt, dann „Modifizierbare Risikofaktoren: …“ aus den `brief`-Texten der gewählten Risikofaktoren (Platzhalter `{hba1c}`, `{bmi}`, `{cortisonDatum}`, `{prednisolon}`; Diabetes ohne Wert → `briefOhneWert`), bei keinem gewählten: Satz weglassen; dann `bmiKritisch` wenn `endoBmi >= 40`; dann Ziele (`ziele.brief` bzw. `ziele.briefOhneZiel`, wenn eine Einschätzung gewählt ist; `ziele.abschluss` wenn Einschätzung „wahrscheinlich“); dann der Ergebnissatz (`ergebnis.erfuellt` / `erfuelltMitNeben` / `nicht`) mit `{prothese}` aus `prothese[endoDiag]` und `{fehlt}`.
- Platzhalter: `{seite}` rechts/links/beidseits aus `seite`; `{patGen}` „des Patienten“/„der Patientin“/„des Patienten/der Patientin“; `{patDat}` „dem Patienten“/„der Patientin“/„dem Patienten/der Patientin“; `{dauer}` wie `dauerText` Z. 3016.
- Therapie-Empfehlung (Z. 3101–3110): bei Ergebnis erfüllt unverändert. Bei nicht erfüllt wird der TEP-Satz durch `ergebnis.nichtEmpfehlung` ersetzt; der Aufklärungssatz (Z. 3129–3133) bleibt.
- Empfehlungssätze der Risikofaktoren: nach dem Adipositas-Block (Z. 3121–3127), je gewähltem Risikofaktor mit `empfehlung`, als eigene Zeilen; Diabetes nur wenn `hba1c >= 8` oder leer, Rheuma nur wenn `prednisolon > 7.5`. `bmi30` hat keinen eigenen Satz (der vorhandene Block gilt).
- Beispiel erfüllt und nicht erfüllt stehen im Konzept Abschnitt 3; der Text muss diesen Mustern entsprechen (Satzzeichen, Reihenfolge).

Für htep_schmerz, ktep_schmerz bleibt der Brief unverändert.

## 5. Weitere Diagnostik im Endo-Zweig

Z. 3090–3091: MRT/CT kennen nur `fuss`/`osg` (Chips Z. 4449 ff.). Im Endo-Zweig werden die Regionen-Chips durch „Hüfte“/„Knie“ ersetzt (`wdMrtRegion`/`wdCtRegion` Werte `huefte`/`knie`), Brieftext „MRT der rechten Hüfte“ / „MRT des linken Knies“ / „CT …“ analog zu den Bildgebungs-Texten Z. 3056–3075. Im Fuß-Zweig keine Änderung. Pedobarographie wird im Endo-Zweig nicht angeboten.

## 6. Version und Kopfzeile

Z. 10711/10712: `APP_VERSION = "v2.9"`, `APP_STAND = "<Monat Jahr der Freigabe>"`. Kopf des Sprechstundenbriefs Z. 3562: `Fußchirurgie` → `{pfad === "endo" ? "Endoprothetik" : "Fußchirurgie"}`. Regel ab jetzt: jede für Nutzer sichtbare Änderung zählt `APP_VERSION` hoch und setzt `APP_STAND` neu; das steht als Kommentar über den beiden Konstanten.

## 7. Eigene Implantatpreise für Endo

- `PREIS_SEKTIONEN` (Z. 9174): `["Vorfuß","Rückfuß","OSG","OSG-Prothese","Unfallchirurgie","Hüfte","Knie"]`. Damit erscheinen die Sektionen im Formular „Implantat anlegen“ (Z. 9644), in der Bearbeitung (Z. 9691) und im Excel-Import/-Export.
- Erlössimulation Endo (Z. 4472–4600, Sprechstundenbrief): statt der festen Listen `ENDO_*_IMPL` mit Nullpreisen zeigt die Karte je Konstellation die `MaterialsatzAnsicht` (Z. 5352) mit `eingriffId = "endo_" + endoDiag + "_" + konstellation.id` und `variante = "Standard"`. Es gibt dafür keine Katalog-Vorlage in `_ZUORD.EINGRIFFE`; `materialsatzPositionen` (Z. 976) liefert dann `[]`, und die Ansicht bietet wie bei Fuß das Zusammenstellen aus den eigenen Positionen an (Suchfeld, gefiltert auf Sektion Hüfte bzw. Knie, Speichern über `materialsatzSpeichern`, Z. 893). Summe = Material; ohne Materialsatz der bestehende Hinweis „Materialsatz noch nicht hinterlegt“, kein Nullwert.
- Der Hinweis Z. 4488–4490 („Implantatdaten für diese Diagnose noch nicht hinterlegt. Bitte Modelle und Preise nachreichen.“) wird zu „Legen Sie Ihre Hüft-/Knie-Implantate unter Meine Implantatpreise (Sektion Hüfte/Knie) an und stellen Sie hier den Materialsatz zusammen.“
- OP-Bericht-Erlössimulation (Z. 8090–8110) bleibt unverändert (Endo im OP-Bericht nicht freigegeben).
- Die Listen `ENDO_*_IMPL` und `ENDO_IMPL_KOMPONENTEN` bleiben in den Daten, werden im Sprechstundenbrief nicht mehr angezeigt. Keine Hersteller, keine Preise im Repo.

## 8. Selbsttest

Prüfung ergänzen (nach Ladezeit): `ENDO_EKIT` vorhanden; `giltFuer` ⊆ Schlüssel von `ENDO_KONSTELLATIONEN`; jede Diagnose in `giltFuer` hat `prothese[diag]`; alle `kriterien[].id` kommen in `ergebnis.fehltLabels` vor; `PREIS_SEKTIONEN` enthält „Hüfte“ und „Knie“.

## Nichts anderes

Fuß-Zweig des Briefs, Startseite, Layout, OP-Bericht, Kodierung, Klassifikationen, Röntgen, Aufklärung, Textbausteine, ZNA-Modus, DRG-Werte in `ENDO_DRG` unverändert. Keine Änderung an `endo.json` durch den Code. Keine Scores, kein Fragebogen (kommt separat).

## Abnahme (Cowork-Prüfstand)

(1) 111 Fuß-Brieffälle und 30 OP-Bericht-Kombinationen zeichengleich zu 904abd7. (2) Chip-Folge Fuß → Endoprothetik → Metallentfernung → ZNA → Endoprothetik: immer nur ein Feld aktiv, Kopfzeile wechselt „Fußchirurgie“/„Endoprothetik“. (3) Coxarthrose rechts, Herr, Leidensdruck hoch, 6 Monate Bewegung + Edukation + Schmerzmedikation, Röntgen K&L 3, keine Kontraindikation, Nikotin + Diabetes HbA1c 7,4, Ziel „schmerzfreies Gehen“, wahrscheinlich: Brief entspricht dem Beispiel im Konzept, TEP-Empfehlung vorhanden, Nikotinsatz vorhanden, kein HbA1c-Satz. (4) Gleicher Fall mit 1 Monat konservativ: Ergebnis „nicht erfüllt (konservative Therapie)“, kein TEP-Satz, Wiedervorstellungs-Satz. (5) Gonarthrose links, Dauer 2 Monate, sonst erfüllt, ein Nebenkriterium: `erfuelltMitNeben`-Satz; ohne Nebenkriterium: nicht erfüllt. (6) Uni-Knie medial: Prothese „unikondyläre Schlittenprothese“. (7) Revision H-TEP: keine EKIT-Karte, Brief wie zuvor zeichengleich. (8) Pflichtzeile offen → keine Vorschau, Hinweis nennt die Zeile. (9) BMI 41: Satz `bmiKritisch` plus vorhandener Adipositas-Satz, Ergebnis unverändert. (10) Risiko „Nikotinabusus“ in der allgemeinen Risikoliste anklicken → EKIT-Chip Nikotin aktiv und umgekehrt; im Brief genau einmal. (11) Meine Implantatpreise: Implantat „Testschaft“ in Sektion Hüfte anlegen (Zweitkonto), Erlössimulation Coxarthrose zementfrei: Materialsatz mit Testschaft zusammenstellen, Summe erscheint; ohne Materialsatz Hinweis. (12) Word-Export eines Endo-Briefs öffnet, EKIT-Absatz enthalten. (13) Bucket-Stand ohne `ENDO_EKIT` simulieren → gelber Hinweis, kein Absturz. (14) Selbsttest 0 Fehler. (15) Konsole ohne Fehler.

Am Handy: Sprechstundenbrief → Endoprothetik → Coxarthrose → EKIT-Karte ausfüllen → Vorschau → Brief kopieren.

Vollzugsmeldung bitte mit Commit-Hash, Zeilennummern der neuen Blöcke (EKIT-Karte, `ekitErgebnis`, Briefabsatz, Materialsatz-Einbindung) und den Namen aller neuen `useState`-Variablen.
