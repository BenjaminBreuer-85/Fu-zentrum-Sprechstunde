# Nachtrag C.2 zur Umstellung 2027: stationäre Konstellation in der Sprechstundenbrief-Erlöskarte

Stand 18.12.2026, nach der Live-Gegenprobe (`gegenprobe-2026-12-18-etappe-c.md`, Abschnitt 6). Anlass vom Autor: Die Karte „Fallsteuerung – Chevron + Akin“ zeigt unter STATIONÄR „I20F · Liegezeit: 2 Tage“. Das passt nicht zusammen: ohne Kontextprozedur ist der Fall bei 2 Belegungstagen eine Hybrid-DRG, die volle DRG I20F gibt es erst ab 3 Belegungstagen; mit der typischen Kontextprozedur Sehnentransfer 5-854.2c verlässt der Fall die Hybrid, gruppiert dann aber über die I20E-Route (Akin 5-788.56 in I20-V34 zusammen mit 5-854.2c in I20-V35) nach I20E, nicht I20F. Der stationäre Block soll die Konstellation benennen, zu der die Zahl gehört.

## 1. Was die Karte zeigen soll (Sprechstundenbrief, Block STATIONÄR)

Statt einer Zeile „DRG · Liegezeit“ zwei beschriftete Konstellationen, beide aus `_zweigeBewerten`:

**a) „Stationär mit Kontextprozedur <hebelName> (<hebel>)“** — Kodes = Kodes der OP-Methode (wie für die Hybrid-Auswertung) plus `OP_STEUERUNG[k].hebel` (Fuß) bzw. `kontextOps[0]` (UC). Anzeige: DRG des Ergebnisses (`r.drg`), Betrag `{E:}`, „volle DRG ab 2 Belegungstagen (UGVD 1), 1 Belegungstag gekürzt“, Liegezeit 2 Tage wie bisher. Beispiel Chevron + Akin: „mit Sehnentransfer (5-854.2c): I20E ausstehend, volle DRG ab 2 Belegungstagen“. Lapidus: „mit Spongiosa (5-784.0u, AKF08): I20D ausstehend“. MTP I: „mit Spongiosa MTP I (5-784.0v): I20E“. Fibula: „mit Spongiosa (5-784.0r, AKF08): I13G/I13F/I13E je Variante“. Gibt es keinen `hebel`, lautet die Beschriftung „mit einer Kontextprozedur des Zweigs (<Kontexttabelle>)“ und die DRG ist die Basis-DRG des Zweigs (`r0.drg`).

**b) „Stationär ohne Kontextprozedur“** — „bis 2 Belegungstage Hybrid-DRG <hdrg> (<H:> mit Übernachtung), ab 3 Belegungstagen volle DRG <zweig-drg> (<E:>)“. Beispiel Chevron + Akin: „bis 2 Belegungstage I20Q 1.531,80 €, ab 3 Belegungstagen I20F ausstehend“.

Die Empfehlung („✓ EMPFOHLEN“) bezieht sich auf a) und b) getrennt; Materialkosten und DB-II-Block bleiben wie bisher am stationären Block. Der Hinweis „Hybrid-DRG nur, wenn keine Kontextprozedur erfolgt/kodiert wird“ kann entfallen, weil die Konstellationen das jetzt sagen.

## 2. OP-Bericht-Erlöskarte

Die Spaltenköpfe „Gekürzte DRG / Volle DRG“ in den Spalten 1 NACHT und 2 NÄCHTE gelten nur mit Kontextprozedur. Bitte die zweite Zeile je Spalte mit „mit Kontext:“ beschriften (wie in der UC-Karte „MIT Kontext / OHNE Kontext“), DRG wie unter 1a aus `_zweigeBewerten` mit `hebel`. Die 3+-NÄCHTE-Spalte bleibt (volle DRG des Zweigs, ohne Kontext).

## 3. Erwartung Prüfstand 2027 (Auswerter, `zweige_eval.py`)

| Eingriff | ohne Kontext (Hybrid / ab 3 Tagen) | mit Kontextprozedur (hebel) |
|---|---|---|
| chevron, youngswick, scarf | I20Q / I20F | 5-854.2c → I20E-Route nicht erfüllt → **I20F** |
| chevron_akin | I20Q / I20F | 5-854.2c → **I20E** (V34 ∧ V35) |
| lapidus | I20N / I20E | 5-784.0u (AKF08) → **I20D** |
| mtp1_arthrodese | I20N / I20E | 5-784.0v (V33) → **I20E** |
| fraktur_fibula_einfach | I13O / I13G | 5-784.0r (AKF08) → **I13G** |
| fraktur_fibula_mehrfragment | I13N / I13F | 5-784.0r (AKF08) → **I13F** (winkelstabil I13M / I13E) |
| cheilektomie, dmmo, weil, kleinzehen, ask_osg, arthrorise, haglund_mini | I20R bzw. I20Q / I20F | kein hebel → „mit einer Kontextprozedur des Zweigs (I20-V33)“: I20F |

Mit Konstante 2026 und 2026-Daten unverändert (Matrizen `sb_fall` zeichengleich zu f8c926f). Vollzugsmeldung bitte mit Commit und der Chevron-+-Akin-Karte im Wortlaut.
