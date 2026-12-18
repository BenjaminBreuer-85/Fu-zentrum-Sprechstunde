# Gegenprobe 18.12.2026: Merkblätter in der App (f8c926f) und Nachbesserung 1

Geprüft: Repo-Stand f8c926f (app.html md5 d1ea31d7…, 890.290 B, v2.14; Commits seit 0d27f37: 7182779 „Gekürzte DRG ohne vollen Betrag, Hybrid-Pauschalen mit zwei Stellen“, 26015e8, 6f75a7d „Gekürzte DRG je Spalte aus der Zahl der Belegungstage“, f8c926f „Merkblätter Fallsteuerung: ausliefern, verlinken, prüfen“), dazu `scripts/check_single_source.py` und `.gitignore`. Nicht enthalten: Umbau-Hinweis (`window.UMBAU_HINWEIS` fehlt in f8c926f, Auftrag `nachtrag-abrechnung-hinweis-umbau.md` ist noch offen).

Prüfstände: `f8c926f` = Repo-Stand mit den Daten von 0d27f37 und `data/merkblaetter/` (15 PDFs, `merkblaetter.json` mit 15 Einträgen, Stand 18.12.); `t27b` = dieselbe Kopie mit `ABRECHNUNGSJAHR = 2027` und den B1-Entwurfsdateien `erloes2027.json` / `katalog2027.json` (LBFW null). Skripte wie bisher: `sb_matrix.js` (111 Briefe), `sb_fall.js` (111 Erlöskarten), `ob_matrix.js` (30 Berichte mit Erlöskarte), `selbsttest.js`.

## 1. Betrieb 2026 (Repo-Stand): keine Nebenwirkung

- Sprechstundenbrief: 111 Briefe zeichengleich zu 0d27f37; 111 Erlöskarten zeichengleich (dort gibt es keine Gekürzt-Zeile).
- OP-Bericht: 30 Berichtstexte zeichengleich. Erlöskarten in 5 von 30 Fällen anders, alle in der Spalte „Gekürzt“ und alle wie in Nachbesserung 1 erwartet: F13B und F27B jetzt ohne Betrag (kein Abschlag in `UGVD_ABSCHLAG`), vorher „~12.130 €“ bzw. „~8.102 €“ (Befund A der Gegenprobe Etappe A behoben); I20A und I20B jetzt mit echtem Abschlag je Spalte (I20A 8.955 − 2 × 1.209 = 6.537 € bei einem, 7.746 € bei zwei Belegungstagen; vorher „~8.955 €“). Das ist Commit 6f75a7d, der über Nachbesserung 1 hinausgeht (Abschlag × fehlende Tage statt × UGVD); die Rechnung stimmt mit dem Fallpauschalenkatalog überein. Keine Merkblatt-Zeile in keinem Fall (Liste trägt Jahr 2027), kein „Merkblatt“ in Brief-, Berichts- oder Kopiertexten.
- `check_single_source.py`: 0 Treffer; Regel (d) meldet 3 feste Jahreszahlen im UC-Modul (Z. 8244, 8265, 8630) ohne Abbruch; diese gehören zum offenen Auftrag Umbau-Hinweis, Punkt 2.
- Selbsttest: 0 Fehler; 18 = 0; 19 = 0; 19a = 15 Hinweise „Merkblatt …: Jahr 2027 · Konstante 2026“ (einer je Blatt; verschwindet mit der Umschaltung); sonst die bekannten Hinweise 4a 14 und 7a 15. Konsole nur Babel.

Freigabe für den Push aus meiner Sicht: ja (app.html, .gitignore, scripts/check_single_source.py). Vorher in den Bucket: `merkblaetter/merkblaetter.json` in der Fassung mit 15 Einträgen (die Code-Sitzung hat mit der ersten Fassung mit einem Eintrag getestet; die App verarbeitet 15 ohne Befund) und alle 15 PDFs aus `data/merkblaetter/`. Dann am Handy prüfen (Chevron → Erlöskarte, OPS-Code Zuordnung → Abschnitt Merkblätter; im Betrieb 2026 darf beides noch nicht erscheinen).

## 2. Teststand 2027 (B1-Daten): ein Blocker für Etappe C

**Befund A (Blocker): Format von `_HTAB` passt nicht zum Code.** Mit `katalog2027.json` stürzt der OP-Bericht bei jedem Fußfall ab: `TypeError: tab.indexOf is not a function` (app.html Z. 1672 `inPositivliste`, ebenso Z. 1690 `kontextZuHdrg` und Z. 1705 `inKontextliste`). Der Code erwartet `_HTAB[name]` als Kodeliste; die B1-Datei liefert `_HTAB[name] = {name, art, codes, verwendung, quelle}`; der Umbauplan (Abschnitt 2.1) hatte `{name, ops}` genannt. Drei Schreibweisen, keine passt zur anderen. Die Abnahme der Code-Sitzung hat das nicht gesehen, weil ihre „Testdateien 2027“ Kopien der 2026-Daten ohne `_HTAB` waren. Vorschlag (Entscheidung D9, Umbauplan): B1-Format bleibt (`codes`, mit den Metadaten, die auch der Merkblatt-Generator und die UC-Tabellen nutzen); der Code liest `_HTAB[name].codes` an den drei Stellen und überall, wo `_HTAB` künftig gelesen wird (Beidseits D7, OPS-Zuordnung Z. 8734). Auf dem Teststand `t27b` habe ich das als Testpatch (`(tab.codes||tab)`) eingesetzt, nur um die Merkblatt-Funktion prüfen zu können; der Repo-Stand ist unverändert.

Mit Testpatch:
- Selbsttest 2027: 0 Fehler; 18 = 0; 19 = 0 (alle 15 Dateien); 19a = 1 Hinweis „Merkblatt lapidus: OPS-Kode 5-808.a4 steht nicht im Katalog“ (richtig: der Kode ist weder AOP noch Hybrid; die Verknüpfung des Lapidus-Blatts läuft über den Eingriffsschlüssel, der Hinweis bleibt als Erinnerung stehen); 7b = 5 Kontextkodes aus `HDRG_REGELN` 2026 ohne Flag 4 im Katalog 2027 (5-788.60, 5-810.4k, 5-810.9k, 5-812.3k, 5-812.9k; erwartet, Kontextlisten 2027 kommen mit `opsteuerung.json` 2027 in Etappe C).
- OP-Bericht, 30 Fälle, 0 Fehler: Merkblatt-Zeile in 11 Fällen, jeweils das passende Blatt (Chevron; Lapidus bei Lapidus, Chevron + Lapidus und TMT 1; MTP-I; Cheilektomie; Chevron + MT 2 zwei Zeilen Chevron und Weil/DMMO; ASK + Nanofrakturierung; Calcaneoplastie und Haglund + AS-Refix; Weber B einfach und Mehrfragment). Keine Zeile bei Scarf (kein Blatt), Brostrom, AMIC, Arthrodesen, TEP, MDO, Coalitio, Diabetischer Fuß und bei der Metallentfernung Metatarsale (Befund D).
- Sprechstundenbrief Chevron: Zeile „📄 Merkblatt Fallsteuerung: Chevron-Osteotomie · Abrechnung 2027 (PDF)“ unter „Abrechnungsjahr 2027“, wie beschrieben.

**Befund B (Etappe C, Anzeige):** Mit `lbfw: null` zeigt die Erlöskarte „Volle DRG I20E 0 €“ und „Gekürzte DRG I20E ~-985 €“. Entscheidung D4 verlangt „ausstehend“, wenn der LBFW fehlt; `_E` rechnet stattdessen `bwr × null = 0`. Gehört in die Umschaltung (Etappe C): `_E` und `_KZT` liefern `null`, wenn `lbfw` null ist, Anzeige „ausstehend“.

**Befund C (erwartet):** H-DRG-Spalten der Chevron-Karte zeigen „—“, weil `HDRG_REGELN` 2026 die Kürzel 2027 nicht kennt; kommt mit `opsteuerung.json` 2027 (Etappe C).

**Befund D (klein):** Metallentfernung Metatarsale im OP-Bericht ohne Merkblatt-Zeile, obwohl das Blatt `me_zusatz` den Eingriffsschlüssel `metallentfernung` und 5-787.1v trägt. Vermutlich wird die Zeile nur mit Erlöskarte gezeigt und die ME-Fälle haben keine (AOP). Wenn die Zeile auch dort erscheinen soll, kleiner Nachtrag; sonst bleibt es so.

## 3. Rückmeldung an die Code-Sitzung

Die vier Abweichungen vom Auftrag sind richtig und bleiben so: Fehlermeldung nennt den Ort (lokal/Bucket); Prüfung 19 (Fehler: Dateien) und 19a (Hinweis: Jahr, Erlösstand, Kodes) getrennt; bei falschem Jahr keine Folgeprüfungen; lokal ohne leeres Vorfenster. Die Matrix-Skripte liegen bewusst außerhalb des Repos (Prüfstand der Cowork-Sitzung); die Matrix ist hiermit gefahren.

Offen bei der Code-Sitzung, in dieser Reihenfolge: (1) Auftrag Umbau-Hinweis (`nachtrag-abrechnung-hinweis-umbau.md`) inklusive der drei Jahreszahlen im UC-Modul; (2) `_HTAB`-Zugriff über `.codes` (Befund A) als Teil von Etappe C, zusammen mit Befund B; (3) optional Befund D. Den Prüfstand auf localhost:8011 kann die Code-Sitzung beenden; der Teststand 2027 ist hier reproduziert (`pruefstand/t27b`).

Am Handy prüfen: Chevron im Sprechstundenbrief → Erlöskarte zeigt im Betrieb 2026 keine Merkblatt-Zeile; Einstellungen zeigen „Merkblätter · keine geladen“; Selbsttest 0 Fehler.
