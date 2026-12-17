# Nachtrag 2 zu Auftrag A (Endo): Dopplungen und Fehler im Endo-Brief

Stand 14.12.2026. Bezug: `app.html` Commit 49ea002 (864.600 Byte, md5 1592ad28…), geprüft auf dem Cowork-Prüfstand mit `endo.json` 9dd297ff…. Gilt zusätzlich zu `nachtrag-endo-scores.md`. Ein Commit, eine Vollzugsmeldung.

Ergebnis der Gegenprobe vorweg: Die 111 Fuß-Brieffälle sind zeichengleich zu a12cc00, keine Konsolenfehler. Der Endo-Brief hat aber fünf Fehler und drei Doppelerfassungen. Grundsatz für alle Punkte: Jede Angabe wird im Endo-Zweig genau einmal erfasst und genau einmal ausgegeben; der EKIT-Block ist die einzige Stelle für Leidensdruck, konservative Therapie und Risikofaktoren.

## Fehler (Briefe aus dem Prüfstand)

F1. Widerspruch Leidensdruck. Jeder Endo-Brief enthält „Der Leidensdruck ist niedrig.“ (Anamnese) und darunter im EKIT-Block „Hoher Leidensdruck mit Einschränkung von Alltag und Lebensqualität.“ Ursache: `leidensdruck` ist ein Schalter (`_s(true)`, Z. 2245), Z. 3150 vergleicht ihn aber mit `"hoch"`/`"mittel"` und landet immer bei „niedrig“. Außerdem steht der Schalter beim Start auf `true`, das EKIT-Pflichtkriterium Leidensdruck ist damit ohne jede Eingabe „erfüllt“ (Z. 2923 `ekitLeidensdruck = leidensdruck ? "hoch" : "niedrig"`).

F2. Belastungssatz immer da. „Die Beschwerden treten unter Belastung auf, belastungsabhängig.“ steht in jedem Endo-Brief, auch ohne Auswahl. Ursache: `belastung` ist eine Liste (`_s([])`, Z. 2244), `if (belastung)` (Z. 3149) ist für eine leere Liste wahr, die Vergleiche mit `"anlauf"`/`"ruhe"` passen nie.

F3. Leerer Satz. „Konservativ wurden bisher folgende Maßnahmen durchgeführt:.“ steht in jedem Endo-Brief ohne Auswahl. Ursache: `konservBisher` ist eine Liste (Z. 2252), `if (konservBisher)` (Z. 3151) ist immer wahr, die Liste wird ohne `join` angehängt.

F4. Werte gehen verloren. HbA1c (7,4) und Prednisolon (10 mg) werden erfasst, erscheinen aber nirgends im Brief; nur die Empfehlungssätze kommen. Seit 49ea002 („Risikofaktoren einmal“) fehlt der EKIT-Satz „Modifizierbare Risikofaktoren: …“, der die Werte trug. Die EKIT-eigenen Risiken Anämie, Cortisoninjektion und V. a. psychische Erkrankung stehen nicht in der Risikoliste des Briefs.

F5. Hinweis „⚠ Endo-Pfad im Aufbau“ (Z. 3826–3828) wird noch angezeigt, obwohl der Pfad freigegeben ist.

## Doppelerfassungen

D1. Konservative Therapie zweimal: Anamnese-Block „BISHERIGE KONSERVATIVE MASSNAHMEN“ (Fuß-Liste: Schuhwerk, Einlagen, Spiraldynamik, Stoßwelle …) und EKIT-Zeile „Konservative Therapie“ (Edukation, Bewegung, Gewicht, Schmerzmedikation, Hilfsmittel, Dauer). Im Brief zwei Sätze zum selben Thema.

D2. Leidensdruck zweimal: Chip „Relevanter Leidensdruck“ in der Anamnese und EKIT-Zeile „Leidensdruck“ (liest den Chip). Im Brief zwei Sätze (siehe F1).

D3. Risikofaktoren zweimal erfassbar: Block „② Risikofaktoren“ und EKIT-Zeile „Modifizierbare Risikofaktoren“ (teilen den Zustand, das ist richtig), aber die EKIT-Zeile hat Felder und zusätzliche Einträge, der Block ② nicht; zwei Stellen für dieselbe Sache.

## Umsetzung

1. Endo-Anamnese verschlanken. Bei `pfad === "endo"` werden in „① Anamnese“ die Blöcke „Relevanter Leidensdruck“ (Z. 4634) und „Bisherige konservative Maßnahmen“ (Z. 4642) nicht angezeigt. Dauer, Einheit, Häufigkeit und Auftreten bleiben. Beim Wechsel auf Endo `setLeidensdruck(false)` und `setKonservBisher([])`.

2. Leidensdruck nur im EKIT-Block. Die EKIT-Zeile „Leidensdruck“ bekommt drei eigene Chips aus `ENDO_EKIT.*.kriterien[leidensdruck].brief` (Schlüssel hoch / mittel / niedrig, Labels „hoch“, „mittel“, „gering“), eigener State `ekitLeidensdruck`, Start leer (Pflicht, offen). Erfüllt nach `erfuelltBei`. Der Vermerk „aus dem Feld ‚Relevanter Leidensdruck‘“ entfällt. Z. 3150 (Anamnese-Satz) entfällt im Endo-Zweig ganz; der EKIT-Satz ist der einzige. Für Revision H-TEP/K-TEP (kein EKIT) gibt es damit keinen Leidensdruck-Satz; das ist gewollt.

3. Belastung: Z. 3149 nach dem Muster des Fuß-Zweigs (Z. 3432–3437, auch `haeufigkeit`) ausgeben: nur wenn `belastung.length > 0`, Satz „Die Beschwerden treten <Liste> auf.“ mit den gewählten Chip-Texten, verbunden mit Komma und „und“. Ohne Auswahl kein Satz.

4. Z. 3151 (konservative Maßnahmen) im Endo-Zweig entfällt (D1). Die EKIT-Zeile „Konservative Therapie“ ist die einzige Erfassung.

5. Risikofaktoren einmal, aber vollständig. Der Satz „Es bestehen folgende Risikofaktoren: …“ bleibt der einzige Risikosatz. Er wird im Endo-Zweig aus zwei Quellen gebaut: den gewählten Einträgen der Liste `risiken` (wie bisher) und den EKIT-Risiken ohne `quelle` (Anämie, Cortisoninjektion, psychische Erkrankung) mit ihrem `brief`-Text. Für Einträge mit Wert gilt der `brief`-Text aus `ENDO_EKIT` statt des bloßen Namens: „Diabetes mellitus (HbA1c 7,4 %)“, „entzündlich-rheumatische Erkrankung (Prednisolon 10 mg/Tag)“, „intraartikuläre Cortisoninjektion vom 02.11.2026“. Ohne Wert `briefOhneWert` bzw. Name. Der Block „② Risikofaktoren“ bleibt sichtbar (Fuß-Risiken wie „Eingeschränkte häusliche Versorgung“ gibt es nur dort); die EKIT-Zeile zeigt und setzt dieselben Chips, das ist jetzt schon so.

6. Reihenfolge in der Karte: „KÖRPERMAßE“ (Z. 4053) vor die EKIT-Karte (Z. 3947) (BMI speist die EKIT-Zeile „BMI ≥30“, die Eingabe muss davor liegen).

7. Partizipative Entscheidung: `ziele.abschluss` („Die Entscheidung wurde gemeinsam … getroffen.“) nur ausgeben, wenn das EKIT-Ergebnis erfüllt ist, und erst nach dem Ergebnissatz. Bei nicht erfüllt entfällt er.

8. Hinweis „⚠ Endo-Pfad im Aufbau“ (Z. 3826–3828) entfernen.

9. Abschnittsnummern im Endo-Zweig: „⑤ Sonographie“ ist ausgeblendet (Z. 4732), „⑥ Abschluss & Empfehlung“ (Z. 4754) bleibt ⑥. Im Endo-Zweig als „⑤ Abschluss & Empfehlung“ beschriften; im Fuß-Zweig unverändert.

Bildgebung (④) und EKIT-Röntgen bleiben beide: EKIT trägt den Schweregrad, ④ die Aufnahme mit Datum und Befund. Das ist keine Dopplung, sondern Ergänzung.

## Nichts anderes

Fuß-Zweig, ZNA, Metallentfernung, Verlaufskontrolle, OP-Bericht, Fallsteuerung, Daten unverändert. Keine Änderung an `endo.json` (die drei Leidensdruck-Texte stehen dort schon).

## Abnahme

(1) 111 Fuß-Fälle zeichengleich zu 49ea002. (2) Coxarthrose rechts, nichts weiter: Vorschau nennt „Leidensdruck“ unter den offenen Pflichtzeilen. (3) Vollfall (K&L 3, Leidensdruck hoch, 6 Monate Edukation + Bewegung + Schmerzmedikation, keine Kontraindikation, Nikotin, Diabetes HbA1c 7,4, Anämie, Ziel, wahrscheinlich, Auftreten „bei Belastung“, Größe 180, Gewicht 105): genau ein Leidensdruck-Satz, genau ein Satz zur konservativen Therapie, Risikosatz „Nikotinabusus, Diabetes mellitus (HbA1c 7,4 %), Anämie“, Belastungssatz „Die Beschwerden treten bei Belastung auf.“, BMI-Zeile 32,4 Adipositas, Adipositas-Empfehlung, Nikotin- und Anämie-Satz, kein HbA1c-Satz, Entscheidungssatz nach dem Ergebnissatz. (4) Gleicher Fall ohne Auftreten-Chip: kein Belastungssatz. (5) Gonarthrose, Prednisolon 10: Risikosatz mit „(Prednisolon 10 mg/Tag)“ und Empfehlungssatz. (6) Revision H-TEP aseptisch: kein Leidensdruck-Satz, kein Konservativ-Satz, kein leerer Satz, Rest wie 49ea002. (7) Kein Hinweis „Endo-Pfad im Aufbau“, Körpermaße stehen über der EKIT-Karte, Abschnitt „⑤ Abschluss & Empfehlung“. (8) Selbsttest 0 Fehler, Konsole leer.

Am Handy: Endoprothetik → Coxarthrose → Leidensdruck-Chips sichtbar, Anamnese ohne Konservativ-Liste.

Vollzugsmeldung mit Commit-Hash und Zeilennummern.
