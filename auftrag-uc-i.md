# Auftrag UC-I – UC-Brief bei Hüftfrakturen: Operation als Regelfall

Stand: 27.12.2026 · Freigabe des Autors 27.12.2026 („ok“ zu `vorschlag-uc-hueftfrakturen.md`, Fassung 2) · Grundlage: `pruefung-uc-entscheidungskriterien-teil2.md`, Abschnitte 17 und 18 mit Nachtrag · Betrifft `app.html`, Sprechstundenbrief, Pfad Unfallchirurgie (Stand a9ca5d5). Die Daten bereite ich vor; sie kommen erst nach dem Code in den Bucket.

## Ausgangslage (a9ca5d5)

Im UC-Brief entscheidet die Zahl der gewählten Entscheidungskriterien (Z. 4763–4797): kein Kriterium → `therapieKonservativ`; Kriterium und Verfahren → `therapieOperativ`; Kriterium ohne Verfahren → `therapieUeberweisung`. Bei der pertrochantären Femurfraktur und der Schenkelhalsfraktur ist das falsch herum: Die Operation ist der Regelfall, ohne Auswahl empfiehlt der Brief aber die konservative Behandlung.

## Neue Daten (Vorschau, noch nicht im Bucket)

`diagnosen.json`, Fassung 954da4a4 (heute live: f4311daa). Unterschiede nur:

- `DIAG.fx_pertrochantaer` und `DIAG.fx_schenkelhals`:
  - neu `regel: "operativ"` und `satzRegel` („Es besteht eine pertrochantäre Femurfraktur.“ / „Es besteht eine mediale Schenkelhalsfraktur.“)
  - `entscheidung` neu: je Chip `id`, `label`, `satz` (ein oder mehrere ganze Sätze) und `procedere` (ganzer Satz)
  - entfallen: `konservativPfad`, `satzStabil`, `satzInstabil`
- `BRIEF_UC`: neu `regelOperativ` („{REGEL} Wir empfehlen die operative Versorgung mittels {EINGRIFF}.“), `regelOperativOhne` („{REGEL} Wir empfehlen die operative Versorgung.“), `regelAufklaerung` („Über den Eingriff, die Alternativen und die Risiken wurde aufgeklärt.“), `regelUeberschrift` („Operation erfolgt derzeit nicht (ohne Auswahl empfiehlt der Brief die Operation)“); `_kommentar` ergänzt.

Die Datei liegt als Prüfdatei unter `GitHub/Änderungen 2027/06_UC/data_uc_hueft/diagnosen.json` (nicht in `data/`, nicht im Repo). Bitte auf dem Prüfstand mit ihr testen; ist der Ordner nicht erreichbar, reicht der Test nach Abschnitt d, die Gegenprobe mit den neuen Daten übernehme ich.

## Änderung

Gilt nur für Diagnosen mit `regel === "operativ"`. Alle anderen Diagnosen laufen unverändert durch die bestehende Auswertung. Der Code enthält keine eigenen Sätze; alle Texte kommen aus den Daten.

### a) Brieftext

`{REGEL}` = `satzRegel` der Diagnose. `{EINGRIFF}` = `OPS[methode].b` wie bisher. „Chip“ = gewählter Eintrag aus `entscheidung`, in der Reihenfolge der Daten.

| Auswahl | Therapieabsatz | Procedere |
|---|---|---|
| kein Chip, Verfahren gewählt | `regelOperativ` + Leerzeichen + `regelAufklaerung` + Risikosatz wie bisher („Es bestehen bei operativem Vorgehen gewisse Risiken (unter anderem: …).“) | `procedereOperativ` mit `{BIS_OP}` wie bisher |
| kein Chip, kein Verfahren | `regelOperativOhne` + Leerzeichen + `regelAufklaerung` | wie vorige Zeile |
| Chip gewählt, Verfahren gewählt | `regelOperativ` + Leerzeichen + die `satz`-Texte der gewählten Chips, mit Leerzeichen verbunden | `procedere` des ersten gewählten Chips |
| Chip gewählt, kein Verfahren | `regelOperativOhne` + Leerzeichen + die `satz`-Texte | wie vorige Zeile |

- Der Satz „Es bestehen konservative Alternativen: …“ entfällt bei diesen Diagnosen in allen vier Fällen.
- `therapieKonservativ`, `therapieUeberweisung`, `procedereKonservativ` und `procedereUeberweisung` werden für diese Diagnosen nie verwendet.
- Mit gewähltem Chip stehen weder `regelAufklaerung` noch der Risikosatz.
- Vorspann bei zwei Diagnosen („Label: “) wie bisher.

### b) Eingabeseite

Über den Chips dieser Diagnosen steht statt „Entscheidungskriterien“ (Z. 3795) der Text aus `BRIEF_UC.regelUeberschrift`; bei zwei Diagnosen mit dem Zusatz „ – Label“ wie bisher.

### c) Selbsttest

- Z. 13076 („ohne konservativPfad“) gilt nicht für Diagnosen mit `regel === "operativ"`.
- Neu für diese Diagnosen: `satzRegel` vorhanden; jeder Chip hat `id`, `label`, `satz` und `procedere`; `BRIEF_UC` enthält die vier neuen Schablonen, `regelOperativ` mit `{REGEL}` und `{EINGRIFF}`, `regelOperativOhne` mit `{REGEL}`.

### d) Verhalten mit den heutigen Daten

Solange keine Diagnose das Merkmal `regel` trägt (heutiger Bucket, Stand 2026), ändert sich nichts.

## Nicht ändern

- Alle übrigen UC-Diagnosen, Fuß- und Endo-Pfad, Metallentfernung, Verlaufskontrolle, ZNA, OP-Bericht.
- Diagnosezeile, Anamnese, Bildgebung mit Klassifikation, Satz zur Arbeitsunfähigkeit, Erlöskarte.
- Die Liste `konservativ` der beiden Diagnosen bleibt in den Daten.

## Erwartungstexte (ab „Es besteht“, mit den neuen Daten)

Pertrochantär, kein Chip, Femurnagel:

```
Es besteht eine pertrochantäre Femurfraktur. Wir empfehlen die operative Versorgung mittels einer Osteosynthese mit proximalem Femurnagel. Über den Eingriff, die Alternativen und die Risiken wurde aufgeklärt. Es bestehen bei operativem Vorgehen gewisse Risiken (unter anderem: Infektion, Wundheilungsstörung, Verletzung von Gefäßen oder Nerven, Repositionsverlust, Nagelwanderung oder Durchschneiden der Klinge (Cut-out), periimplantäre Fraktur, verzögerte Knochenheilung, Beinlängendifferenz, Thrombose und Embolie, Delir).

Procedere:
Die operative Versorgung ist für den __ geplant. Bis dahin Lagerung des Beines, Schmerztherapie und Thromboseprophylaxe; die Operation erfolgt zeitnah, möglichst innerhalb von 24 Stunden.
```

Pertrochantär, kein Chip, kein Verfahren:

```
Es besteht eine pertrochantäre Femurfraktur. Wir empfehlen die operative Versorgung. Über den Eingriff, die Alternativen und die Risiken wurde aufgeklärt.

Procedere:
Die operative Versorgung ist für den __ geplant. Bis dahin Lagerung des Beines, Schmerztherapie und Thromboseprophylaxe; die Operation erfolgt zeitnah, möglichst innerhalb von 24 Stunden.
```

Pertrochantär, „Aktuell nicht operationsfähig“, Femurnagel:

```
Es besteht eine pertrochantäre Femurfraktur. Wir empfehlen die operative Versorgung mittels einer Osteosynthese mit proximalem Femurnagel. Aktuell besteht keine Operationsfähigkeit.

Procedere:
Die operative Versorgung erfolgt, sobald die Operationsfähigkeit gegeben ist. Bis dahin Lagerung des Beines, Schmerztherapie und Thromboseprophylaxe.
```

Pertrochantär, „Operation nicht gewünscht“, Femurnagel:

```
Es besteht eine pertrochantäre Femurfraktur. Wir empfehlen die operative Versorgung mittels einer Osteosynthese mit proximalem Femurnagel. Über den Eingriff, die Risiken und die Folgen eines Verzichts auf die Operation wurde ausführlich aufgeklärt. Die Operation wird derzeit nicht gewünscht.

Procedere:
Wiedervorstellung jederzeit, insbesondere bei Wunsch nach operativer Versorgung.
```

Pertrochantär, beide Chips, kein Verfahren:

```
Es besteht eine pertrochantäre Femurfraktur. Wir empfehlen die operative Versorgung. Aktuell besteht keine Operationsfähigkeit. Über den Eingriff, die Risiken und die Folgen eines Verzichts auf die Operation wurde ausführlich aufgeklärt. Die Operation wird derzeit nicht gewünscht.

Procedere:
Die operative Versorgung erfolgt, sobald die Operationsfähigkeit gegeben ist. Bis dahin Lagerung des Beines, Schmerztherapie und Thromboseprophylaxe.
```

Schenkelhals, „Konservativer Therapieversuch gewünscht“, Duokopfprothese:

```
Es besteht eine mediale Schenkelhalsfraktur. Wir empfehlen die operative Versorgung mittels einer Duokopfprothese des Hüftgelenkes. Nach ausführlicher Aufklärung über den Eingriff, die Risiken und das Risiko einer sekundären Dislokation wird ein konservativer Therapieversuch gewünscht. Dieser erfolgt mit sofortiger schmerzadaptierter Vollbelastung an Unterarmgehstützen, Thromboseprophylaxe und engmaschigen Röntgenkontrollen nach einer, zwei und sechs Wochen. Bei zunehmenden Schmerzen soll eine sofortige Wiedervorstellung erfolgen.

Procedere:
Wiedervorstellung zur Röntgenkontrolle wie beschrieben, bei Beschwerdezunahme jederzeit.
```

Schenkelhals, kein Chip, Duokopfprothese: wie pertrochantär, mit „mediale Schenkelhalsfraktur“, „einer Duokopfprothese des Hüftgelenkes“ und der Risikoliste der Duokopfprothese.

## Weitere Erwartungen

- In keinem Brief der beiden Diagnosen stehen „Wir empfehlen die konservative Behandlung“, „Es bestehen konservative Alternativen“, „ist zu erwägen“ oder „__“ an Stelle eines Pfades.
- Mit den neuen Daten: die 16 übrigen UC-Diagnosen zeichengleich (Referenz `ucbrief_ca9ca.json`, ohne die Fälle der beiden Hüftdiagnosen).
- Mit den heutigen Daten (f4311daa): alle 55 UC-Briefe zeichengleich, Überschrift „Entscheidungskriterien“ überall wie bisher.
- Fuß-Briefe (111), Endo-Briefe (13), Briefe zur Metallentfernung (26), Verlaufskontrolle und ZNA, OP-Berichte Fuß (28) und UC (46), Erlöskarten zeichengleich. Selbsttest ohne Fehler, mit alten und mit neuen Daten. Stand 2026 ebenso.

## Bitte in der Rückmeldung nennen

- ob `entscheidung`, `konservativPfad`, `satzStabil` oder `satzInstabil` der beiden Diagnosen noch an anderer Stelle gelesen werden (Erlöskarte, Aufklärung, OP-Bericht, Selbsttest),
- ob die Erlöskarte im UC-Brief davon abhängt, ob ein Chip gewählt ist,
- ob beim Wechsel der Diagnose gewählte Chips zurückgesetzt werden.

## Reihenfolge der Auslieferung

1. Code pushen (wirkt mit den heutigen Daten nicht).
2. Gegenprobe mit alten und neuen Daten.
3. Erst danach `diagnosen.json` 954da4a4 nach `data/` und in den Bucket.
