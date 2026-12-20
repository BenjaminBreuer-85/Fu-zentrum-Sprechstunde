# Auftrag UC-A2 – Nachbesserung UC-Sprechstundenbrief (Texte aus den Daten)

Stand: 20.12.2026 · Bezug: Auftrag UC-A (Commit cde3e4d), Gegenprobe Abschnitt 18 · Betrifft nur `app.html`, Block UC-Brief (Z. 4349–4360, 4503–4531, 4570–4576) und Selbsttest (22)

## Anlass

Die Gegenprobe der 25 UC-Briefe (9 Diagnosen × konservativ / operativ / Überweisung, dazu zwei Diagnosen zugleich) bestätigt die drei Textauffälligkeiten der Vollzugsmeldung und zeigt zwei weitere:

1. `BRIEF_UC.anamnese` sagt „Der Patient“ unabhängig vom Geschlecht.
2. „Es besteht eine instabile Fraktur mit …“ steht auch bei der Außenbandverletzung („… mit einer nach den Ottawa-Regeln ausgeschlossenen Fraktur“).
3. `procedereUeberweisung` („handchirurgische Sprechstunde“) erscheint bei allen drei Überweisungsdiagnosen, also auch bei Metatarsale V (fußchirurgisch) und Außenband (MRT); davor steht noch „Wiedervorstellung zur Röntgenkontrolle wie beschrieben“, obwohl keine beschrieben ist.
4. `procedereOperativ` endet bei Klavikula, Radius, Olekranon, Radiusköpfchen und Humerus mit „Thromboseprophylaxe bei Ruhigstellung des Beines“.
5. Im konservativen Außenband-Brief steht „Es besteht eine stabile Fraktur ohne relevante Dislokation.“ (so auch in Muster 4 – der Fehler war schon im Entwurf).

Die Sätze wandern deshalb vollständig in die Daten. Der Code füllt nur noch Platzhalter. **Daten und Code gehören zusammen:** die neue `diagnosen.json` (UC-A2) enthält Platzhalter, die der heutige Code nicht kennt, und der neue Code braucht die neuen Felder. Reihenfolge wie bei UC-A: erst Code pushen, dann `diagnosen.json` in den Bucket. Bis dahin bleibt die heutige `diagnosen.json` (ffbb3d32) im Bucket.

## Neue Datenfelder (liegen mit diesem Auftrag in `data/diagnosen.json` auf dem Mac)

`BRIEF_UC` (Schlüssel, alle Strings):

| Schlüssel | Inhalt | Platzhalter darin |
|---|---|---|
| `anamnese` | „{PAT} stellte sich nach {UNFALL} {ZEIT} in unserer Sprechstunde vor. …“ | {PAT} {UNFALL} {ZEIT} {LOK} |
| `anamneseNeutral` | „Die Vorstellung in unserer Sprechstunde erfolgte nach {UNFALL} {ZEIT}. …“ | {UNFALL} {ZEIT} {LOK} |
| `stabil` | „Es besteht eine stabile Fraktur ohne relevante Dislokation.“ | – |
| `instabil` | „Es besteht eine instabile Fraktur mit {KRITERIEN}.“ | {KRITERIEN} |
| `therapieKonservativ` | „{STABIL} Wir empfehlen {PFAD}. Bei zunehmenden …“ | {STABIL} {PFAD} |
| `therapieOperativ` | „{INSTABIL} Wir empfehlen die operative Versorgung mittels {EINGRIFF}. …“ | {INSTABIL} {EINGRIFF} |
| `therapieUeberweisung` | „{INSTABIL} {UEBERWEISUNG}“ | {INSTABIL} {UEBERWEISUNG} |
| `ueberweisungStandard` | „Eine operative Versorgung ist zu erwägen. Die Entscheidung über das weitere Vorgehen erfolgt in der Wiedervorstellung.“ | – |
| `procedereOperativ` | „Die operative Versorgung ist für den __ geplant. {BIS_OP}“ | {BIS_OP} |
| `bisOpStandard` | „Bis dahin Ruhigstellung und Hochlagerung.“ | – |
| `procedereUeberweisung` | „Das weitere Vorgehen wird nach der empfohlenen Abklärung festgelegt; bei Beschwerdezunahme jederzeit Wiedervorstellung.“ | – |
| `procedereKonservativ`, `arbeitsunfall`, `au` | unverändert | – |

Je Diagnose optional (`DIAG[key]`): `satzStabil` (ersetzt `BRIEF_UC.stabil`), `satzInstabil` (ersetzt `BRIEF_UC.instabil`, enthält {KRITERIEN}), `ueberweisung` (wie bisher), `bisOp` (ersetzt `bisOpStandard`). Gesetzt sind: `satzStabil`/`satzInstabil` bei `osg_aussenband_akut`, `satzInstabil` bei `fx_metatarsale5`, `bisOp` bei den sechs Diagnosen mit OP-Methoden, `ueberweisung` bei Metatarsale V, Metacarpale V und Außenband.

## Code

1. **Anamnese** (Z. 4353–4356): Vorlage ist `gender ? BRIEF_UC.anamnese : (BRIEF_UC.anamneseNeutral || BRIEF_UC.anamnese)`. Zusätzlich `{PAT}` → `dd` (Z. 3293, „Der Patient“ / „Die Patientin“). Rest unverändert.
2. **Therapieabsatz** (Z. 4513–4530): vor dem Einsetzen
   - `stabil = dg.satzStabil || BRIEF_UC.stabil`
   - `instabil = (dg.satzInstabil || BRIEF_UC.instabil).replace("{KRITERIEN}", krit)`
   - `ueberw = dg.ueberweisung || BRIEF_UC.ueberweisungStandard`
   - `bisOp = dg.bisOp || BRIEF_UC.bisOpStandard`
   
   und dann `therapieKonservativ` mit {STABIL} und {PFAD}, `therapieOperativ` mit {INSTABIL} und {EINGRIFF}, `therapieUeberweisung` mit {INSTABIL} und {UEBERWEISUNG}, `procedereOperativ` mit {BIS_OP}. Der im Code stehende Ersatztext „Die Entscheidung über eine operative Versorgung erfolgt in der Wiedervorstellung.“ (Z. 4527) entfällt – er kommt jetzt aus `ueberweisungStandard`.
3. **Procedere im Überweisungsfall** (Z. 4528–4529): nur noch `procedereUeberweisung` anhängen, nicht mehr zusätzlich `procedereKonservativ`.
4. **Zwei UC-Diagnosen zugleich**: dem Therapieabsatz jeder Diagnose `DIAG[d].label + ": "` voranstellen, wenn `ucDiagnosen.length > 1` (heute stehen zwei Absätze „Es besteht eine stabile Fraktur …“ ohne Zuordnung untereinander). Bei einer Diagnose bleibt alles ohne Vorspann.
5. **Selbsttest (22)**: zusätzlich prüfen, dass `BRIEF_UC` die Schlüssel `anamneseNeutral`, `stabil`, `instabil`, `ueberweisungStandard`, `bisOpStandard` hat und dass `anamnese` {PAT}, `therapieKonservativ` {STABIL}, `therapieOperativ` {INSTABIL}, `therapieUeberweisung` {UEBERWEISUNG} und `procedereOperativ` {BIS_OP} enthält (Fehler, wenn nicht). `satzInstabil` einer Diagnose ohne {KRITERIEN} → Hinweis.

Nicht ändern: Fuß-, Endo-, ME-, Kontroll- und ZNA-Brief; OP-Bericht; Layout; `BAUSTEIN_INDEX`.

## Erwartete Briefe (Herr, rechts, Unfall-Chip 1, „gestern“, Klassifikation 1)

- Außenband, kein Kriterium: „Der Patient stellte sich nach Umknicken beim Gehen gestern … Es besteht eine Außenbandverletzung ohne Hinweis auf eine knöcherne Verletzung oder eine relevante Begleitverletzung. Wir empfehlen die funktionelle Behandlung …“ – Procedere: Röntgenkontrolle-Satz wie bisher.
- Außenband, Kriterium „Hochgradige Instabilität“: „Es besteht eine Außenbandverletzung mit einer hochgradigen Instabilität des Außenbandapparates. Wir empfehlen eine MRT-Untersuchung des Sprunggelenkes und die Wiedervorstellung mit dem Befund.“ – Procedere nur: „Das weitere Vorgehen wird nach der empfohlenen Abklärung festgelegt; bei Beschwerdezunahme jederzeit Wiedervorstellung.“
- Metatarsale V, Kriterium „Dislokation > 2 mm“: „Es besteht eine Fraktur mit einer Dislokation von mehr als 2 mm. Eine operative Versorgung ist zu erwägen. Wir empfehlen die Vorstellung in unserer fußchirurgischen Sprechstunde zur Planung einer Schraubenosteosynthese.“ – kein Satz zur Handchirurgie.
- Klavikula, Kriterium + Platte: „… Procedere: Die operative Versorgung ist für den __ geplant. Bis dahin Armschlinge und Schmerztherapie.“
- Außenknöchel, Kriterium ohne Methode: „Es besteht eine instabile Fraktur mit einer Dislokation der Fraktur von mehr als 2 mm. Eine operative Versorgung ist zu erwägen. Die Entscheidung über das weitere Vorgehen erfolgt in der Wiedervorstellung.“
- Frau statt Herr: „Die Patientin stellte sich …“; ohne Geschlecht: „Die Vorstellung in unserer Sprechstunde erfolgte nach …“.
- Radius + Klavikula: zwei Absätze „Distale Radiusfraktur: Es besteht …“ und „Klavikulafraktur: Es besteht …“.

## Prüfung durch die Code-Sitzung

Selbsttest 0 Fehler, (2) 0, (22) 0; die 111 Fuß-Briefe, 111 Erlöskarten und 30 OP-Berichte bleiben zeichengleich (Fuß-Pfad unberührt). Vollzugsmeldung mit Commit, Diff-Umfang und Abweichungen von diesem Auftrag. Die Gegenprobe läuft danach mit `probe_uc_brief.js` (25 Briefe) gegen die erwarteten Sätze.
