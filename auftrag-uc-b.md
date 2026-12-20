# Auftrag UC-B an die Code-Sitzung: UC-OP-Berichte, kleine Nachbesserungen zu Stufe A (20.12.2026)

Grundlage: `konzept-uc-op-berichte.md`, `vorschlag-uc-op-texte-stufe-a.md`; app.html Commit 86daafb. Drei kleine Punkte, ein Commit, eine Vollzugsmeldung. Keine Änderung an Fuß-Logik, Ketten oder Beträgen. Daten: `optexte.json` liegt nach Stufe A (Punkt 1 und 3) als 9b293d27 im Bucket; Punkt 2 (neuer Baustein `fraktur_fibula_schr`) wird von Cowork erst ausgeliefert, wenn dieser Auftrag live ist, sonst meldet Selbsttest (16) einen Fehler.

## 1. BAUSTEIN_INDEX: neuer UC-Baustein

In `BAUSTEIN_INDEX`, Sektion „Unfallchirurgie“ (Z. 5843 ff.), hinter `klav_wsp` die Zeile `{ key: "fraktur_fibula_schr", titel: "Fibula distal (Zugschrauben)" }`. Sonst nichts; `UC_TEXT_MAP` und `T_STAND` kommen aus den Daten. Bis die Daten da sind, meldet (16) „im BAUSTEIN_INDEX, aber nicht in optexte.T“ für diesen Schlüssel; das ist erwartet und verschwindet mit dem Bucket-Upload von Punkt 2. Alternativ (sauberer): die Prüfung (16) nur in die Richtung „T ohne Index“ hart werten und „Index ohne T“ als Hinweis führen.

## 2. Kopiertext der Erlösübersicht für Einträge ohne Hybrid

`ucErloesText` (Z. 7656–7667) baut für Duokopf, TFNA, Humerus subcapital und Humerusschaft heute den Hybrid-Satz („mit Kontextprozedur: DRG I47B … / ohne: H-DRG — — ohne / — mit Übernachtung bis 2 Nächte“). Neu: wenn `d.hasHDRG` falsch ist und der Eintrag keine Kette hat (`!d.kette`), nur

```
ERLÖSÜBERSICHT – <label>
Keine Hybrid-DRG. Stationär: DRG <basis> <basisE> ab 2 Belegungstagen, 1 Belegungstag gekürzt.
<hint>
```

Einträge mit Kette, deren Hybrid durch den Check ausgeschlossen ist, behalten den bisherigen Satz mit dem Ausschlussgrund.

## 3. Diagnosekodes im UC-Bericht

Z. 7152–7163: Radiusköpfchen (`radius_prox_*`) bekommt `S52.1` + Seite (heute kein Kode), Humerus subcapital `S42.2`, Humerusschaft `S42.3` (heute nur im Kodierhinweis als Text). Fibula Mehrfragment weiter `S82.6`; bei gesetztem Syndesmose-Toggle der Fuß-Sektion keine Änderung in diesem Auftrag.

## Gegenprobe (Cowork)

Prüfstand mit 86daafb-Nachfolger und `optexte.json` 55499f30 (Punkt 1–3): Selbsttest (16) 0, 21 UC-Berichte (`probe_uc_texte.js`) gegen `uc_texte_sa.json`, Kopiertext Duokopf/TFNA/Humerus (`probe_uc_copy.js`), 111 Erlöskarten und 30 OP-Berichte unverändert, Rückfall 2026 unverändert.
