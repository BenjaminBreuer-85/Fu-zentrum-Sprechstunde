# Nachtrag zu Auftrag A (Endo): Scores im Endo-Brief ausblenden

Stand 14.12.2026, Wunsch des Autors. Bezug: `app.html` Commit 49ea002 (864.600 Byte, md5 1592ad28…).

## 1. Scores nur im Fuß-Zweig

Der Block „SCORES (nur Erhobenes wird gedruckt)“ (Z. 4206–4215, EFAS, EFAS Sport, FAOS, VAS Belastung) ist bei `pfad === "endo"` sichtbar, obwohl der Endo-Brief ihn nie ausgibt (die Score-Zeile Z. 3403 liegt im Fuß-Zweig). Bedingung Z. 4206 von `{!znaMode && <div …` auf `{!znaMode && pfad !== "endo" && <div …` ändern. Kommentar Z. 4203–4205 um „Im Endo-Brief ebenfalls nicht: Fuß-Scores.“ ergänzen. Sonst nichts; die Score-States bleiben, der Fuß-Brief bleibt zeichengleich.

## 2. BMI: keine Änderung, nur Bestätigung

Der Autor wünscht: BMI automatisch berechnen und angeben; bei BMI 30–40 und über 40 Empfehlung zu Gewichtsabnahme und Ernährungsberatung mit Hinweis auf das erhöhte Risiko. Das ist in 49ea002 bereits so:
- Berechnung aus Größe/Gewicht (`endoBmi`, Z. 2728), Anzeige in der Karte mit Klasse (Z. 4063–4072).
- Brief: Zeile „BMI 32,5 – Adipositas.“ (Z. 3130–3132).
- Brief, BMI ≥30 und <40 (Z. 3323–3325): „Aufgrund der Adipositas besteht ein erhöhtes Risiko für jegliche Komplikationen. Wir empfehlen vor dem Eingriff eine Ernährungsberatung und Gewichtsreduktion.“
- Brief, BMI ≥40 (Z. 3320–3322): „Aufgrund der schweren Adipositas besteht ein besonders hohes Risiko einer Komplikation. Wir empfehlen eine Ernährungsberatung, Gewichtsreduktion und eine Beratung in der bariatrischen Chirurgie.“ Dazu der EKIT-Satz `bmiKritisch` (Z. 3280).

Daran nichts ändern.

## Abnahme

Endoprothetik → Coxarthrose: kein Score-Block in der Karte. Fuß → Hallux valgus: Score-Block vorhanden, Brief mit FAOS-Wert zeichengleich zu 49ea002. ZNA: wie bisher ohne Scores. Selbsttest 0 Fehler. Version: `APP_VERSION` bleibt v2.9, `APP_STAND` Dezember 2026 (keine neue Funktion, nur Ausblendung).

Vollzugsmeldung mit Commit-Hash.
