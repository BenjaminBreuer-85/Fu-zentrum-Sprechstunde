# Nachtrag C.3 zur Umstellung 2027: Kontextkasten und Kopiertext folgen der Konstellation

Stand 19.12.2026, nach der Gegenprobe von 58c78b9 (C.2 abgenommen, siehe `gegenprobe-2026-12-18-etappe-c.md` Abschnitt 7). Zwei Stellen aus den Befunden 3 und 6 der Vollzugsmeldung, dieselbe Rechnung wie C.2 1a; kein neuer Datenstand nötig außer dem kürzeren Hebelnamen (unten).

## 1. Kontextprozeduren-Kasten (app.html 58c78b9, Z. 5202)

Die Zeile „Stationär: wird sie durchgeführt, wird sie beschrieben und kodiert; der Fall gruppiert dann nach I20F“ nennt die Basis-DRG des Zweigs ohne Kontext. Bitte die DRG aus `_zweigeBewerten(kette, kodes + hebel)` nehmen, wie in der Karte: Chevron + Akin → „… gruppiert dann nach I20E“, Lapidus (Spongiosa, AKF08) → I20D, MTP I → I20E, Chevron ohne Akin / Scarf / Youngswick → I20F. Ohne `hebel` (oder bei wirkungslosem Hebel wie `haglund_mini` 5-859.19) Basis-DRG des Zweigs mit Nennung der Kontexttabelle, wie in C.2 gelöst.

## 2. Kopiertext der OP-Bericht-Erlöskarte (Z. 7319)

„Gekürzte DRG (1N): … | Volle DRG (2N+): …“ bitte auf den Stand der Karte bringen: „mit Kontext: gekürzte DRG (1 Nacht) <DRG mit Kontext> | mit Kontext: volle DRG (2 Nächte) <DRG mit Kontext> | ohne Kontext: Hybrid <hdrg> bis 2 Nächte, volle DRG <zweig-drg> ab 3 Nächten“. Mit Daten 2026 unverändert (Matrizen zeichengleich).

## 3. Daten

`opsteuerung.json` 2027 (md5 8face809): nur `lapidus.hebelName` „Spongiosa (Entnahme MT I, Transplantation Tarsale)“ → „Spongiosa ans Tarsale“ (Befund 4; die Kodes stehen in der Karte ohnehin in Klammern). Liegt in `data/` und `04_Daten_2027_Entwurf/`; in den Bucket nach dem Push.

Erwartung Prüfstand 2027: Sprechstundenbrief Chevron + Akin, Kontextkasten „… gruppiert dann nach I20E“; Lapidus-Karte „Stationär mit Kontextprozedur Spongiosa ans Tarsale (5-783.0v + 5-784.0u): I20D ausstehend“; OP-Bericht Chevron + Akin Kopiertext mit I20E in beiden Kontextfeldern und I20F ab 3 Nächten. Selbsttest 0 Fehler, (21) 299/299. Vollzugsmeldung mit Commit.
