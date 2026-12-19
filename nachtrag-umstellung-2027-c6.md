# Nachtrag C.6 zur Umstellung 2027: Ziel-DRG je Kontextkode aus dem Auswerter (Auftrag an Claude Code, 19.12.2026)

Kleiner Code-Nachtrag, nur Anzeige. Keine Datenänderung, keine Änderung an Beträgen, Stufen oder Testfällen.

## Befund (Sichtprüfung Live-App 19.12.2026, Gegenprobe Abschnitt 12)

Im Sprechstundenbrief zeigt der Aufklapper der Erlöskarte unter „Führt aus Hybrid heraus“ die Kontexttabelle des Zweigs (2027: `I20-V19` im I20D-Zweig, `I20-V33` in den I20E/F-Zweigen) und hängt an jeden Kode „→ <DRG>“ an. Diese DRG kommt aus `hdrgZielDrg(k, hdrg, drg)` (app.html um Z. 1950 und Z. 5263): für 2027-Einträge hat `k` kein `drg`, die Funktion fällt auf die Zweig-DRG der Karte zurück. Beispiel MTP-I-Arthrodese (I20E-Zweig): hinter 5-788.54 und 5-788.55 steht „→ I20E“, obwohl der Auswerter mit diesen Kodes nach I20D gruppiert (V19 im I20D-Zweig) und der Hinweistext darunter genau das sagt. Der OP-Bericht-Generator (Z. 2719) hängt keine DRG an und ist nicht betroffen.

## Auftrag

1. Im Sprechstundenbrief für `ABRECHNUNGSJAHR >= 2027` die Ziel-DRG je Kontextkode aus dem Auswerter holen: `_zweigeBewerten(kette, fallMitKode)` mit den Fallkodes der Karte plus diesem einen Kode; `drg` des Ergebnisses anzeigen. Ergebnis je Liste einmal berechnen (Map Kode → DRG), nicht je Render.
2. 2026-Pfad (`k.drg`, `drgOhnePartner`) unverändert lassen; `hdrgZielDrg` bleibt für 2026.
3. Liefert der Auswerter für einen Kode weiterhin eine Hybrid (Kode steht in der Tabelle, nimmt den Fall aber nicht heraus, etwa weil der Fall in einem anderen Zweig liegt), diesen Kode nicht unter „Führt aus Hybrid heraus“ zeigen, sondern weglassen; die Gruppenzählung („Osteotomien und Arthroplastiken Vorfuß (15)“) entsprechend aus der gefilterten Liste bilden.
4. Selbsttest: keine neue Prüfung nötig. Gegenprobe durch Cowork: Prüfstand-Matrix 111 Erlöskarten gegen `sbfall_n3b.json` (nur die Pfeile hinter Kontextkodes dürfen sich ändern), Stichprobe MTP I (5-788.54 → I20D, 5-784.0v → I20E), Lapidus (5-808.a5 → I20D), Chevron (5-854.2c → I20F, mit Akin → I20E).

## Fundstellen

app.html (Stand b8edc1a): `hdrgZielDrg` Z. 1950–1956; Aufklapper Sprechstundenbrief Z. 5255–5266 (`→ {hdrgZielDrg(k, hdrg||hAus.hdrg, drg)}`); Listenaufbau 2027 Z. 2209–2215 (`erg.listen.kontext = window._HTABC(zw27.kontext).map(...)`); Auswerter `_zweigeBewerten` (Port von `zweige_eval.py`).

Vollzugsmeldung bitte wie gewohnt mit Commit-Hash; Deployment nur app.html (keine Daten).
