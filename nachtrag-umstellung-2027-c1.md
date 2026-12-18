# Nachtrag C.1 zur Umstellung 2027 (nach Gegenprobe a934277)

Stand 18.12.2026. Ergebnis der Gegenprobe steht in `gegenprobe-2026-12-18-etappe-c.md`: a934277 ist abgenommen, Rückfallpfad 2026 zeichengleich, 299/299 Testfälle. Dieser Nachtrag ist klein und blockiert den Push nicht; er kann im nächsten Commit mitgehen. Zeilenangaben auf app.html a934277.

## 1. Olekranon: Verfahrenswahl bestimmt Kode, Kette und Erlöskarte (Befund C)

Heute wechseln die Chips „Winkelstab. Platte / Zuggurtung / Schraube“ (Z. 8728–8730, Zustand `olekOSE`, Vorgabe „wsp“) nur den OP-Text; die Erlöskarte und die Zeile „Codes:“ bleiben bei `UC_EINGRIFFE[k].ops` = 5-793.k7 und `kette` I31N. Die Daten 2027 (`optexte.json`, UC_EINGRIFFE `olekranon_einf` und `olekranon_mehr`) tragen jetzt ein Feld `varianten`:

```
"varianten": {
  "wsp":  {"l":"winkelstabile Platte","ops":["5-793.k7"],"kette":"I31N","hdrg":"I31N","basis":"I31C"},
  "zugg": {"l":"Zuggurtung",          "ops":["5-793.27"],"kette":"I21M","hdrg":"I21M","basis":"I21Z"},
  "schr": {"l":"Schraube",            "ops":["5-793.17"],"kette":"I21M","hdrg":"I21M","basis":"I21Z"}
},
"variantenHinweis": "Zuordnung I21M (Zuggurtung, Schraube) gegen I31N (winkelstabile Platte) nach Merkblatt U5; … Webgrouper-Stichprobe 7 (Fälle 105–109) entscheidet."
```

(`olekranon_mehr`: `wsp` 5-794.k7 und `zugg` 5-794.17, beide I31N/I31C.) Bitte: Wenn `UC_EINGRIFFE[ucOp].varianten` existiert und `varianten[olekOSE]` vorhanden ist, nimmt die UC-Erlöskarte `ops`, `kette`, `hdrg` und `basis` aus der Variante (Kopfzeile „Kette …“, H-DRG-Beträge mit/ohne Übernachtung, volle DRG, Zeile „Codes:“ in den Kodierhinweisen, `_zweigeBewerten` mit den Varianten-Kodes). Sonst wie bisher aus dem Eintrag. `variantenHinweis` als Zeile unter dem ℹ-Kasten. Erwartung Prüfstand 2027: Olekranon einfach + Zuggurtung → „Kette I21M · H-DRG I21M 1.861,67 / 3.227,63 € · I21Z ausstehend · Codes: 5-793.27“; + Schraube → dasselbe mit 5-793.17; + winkelstabile Platte → I31N 2.242,12 / 3.770,49 €, 5-793.k7. Olekranon Mehrfragment + Zuggurtung → I31N, 5-794.17. Mit Daten 2026 (ohne `varianten`) unverändert.

## 2. Beschriftung „Kontextprozeduren … anzeigen“ im OP-Bericht

Z. 2617: `hdrgZiel = hAus.hdrg || regel.hdrg[0]` zeigt bei einem Fall ohne Hybrid (z. B. Lapidus mit Spongiosa) „Kontextprozeduren I20M anzeigen“, weil `HDRG_REGELN.I20.hdrg[0]` I20M ist. 2027 bitte die Kontexttabelle des Zweigs benennen: „Kontextprozeduren des Zweigs I20E (I20-V33) anzeigen“ bzw. I20D (I20-V19), aus `HDRG_ZWEIGE.ketten[kette].zweige[].kontext` des ermittelten Zweigs (`r.zweig` aus `_zweigeBewerten`). Mit 2026-Daten unverändert.

## 3. Daten, die mit diesem Nachtrag neu in den Bucket gehen (kein Code)

- `opsteuerung.json` 2027 (md5 5bfb5340): Hinweistexte 2027 für 19 Eingriffe (Befund B; Vorschlag `vorschlag-hinweistexte-2027.md`, Quelle `hinweise_2027.json`), sonst unverändert gegenüber d32639de.
- `optexte.json` 2027 (md5 3095437b): nur `varianten`/`variantenHinweis` bei den beiden Olekranon-Einträgen.
- `katalog2027.json` Nachtrag 2 (md5 465d3f94): AKF08-Tabellen vollständig (Befund D), Flags unverändert.

Selbsttest mit diesen Dateien auf dem Prüfstand 2027: 0 Fehler, (20) 0, (20a) 9 Hinweise, (21) 299/299; OP-Bericht-Matrix 30 Fälle ohne Fehler, Hinweistexte gerendert mit „ausstehend“ statt fester Beträge.

Vollzugsmeldung bitte mit Commit und den vier Olekranon-Erwartungen aus Abschnitt 1.
