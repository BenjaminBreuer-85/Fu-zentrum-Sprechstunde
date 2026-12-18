# Nachtrag an die Code-Sitzung: Hinweis „Umbau Abrechnung 2027“ in der App

Stand 18.12.2026, Cowork-Sitzung, Entscheidung des Autors. Kann mit Nachbesserung 1 (`nachtrag-abrechnung-a-nachbesserung-1.md`) in einem Commit laufen. Zeilenangaben auf app.html 0d27f37. Daten 2026 unverändert; Briefe und OP-Berichte bleiben zeichengleich (der Hinweis steht nur in den Erlöskarten und in den Einstellungen, nicht in Brief- oder Berichtstexten).

## 1. Konstante

Neben `window.ABRECHNUNGSJAHR = 2026;` (Z. 140):
```
// Hinweis zum laufenden Umbau der Abrechnung; leer = kein Hinweis. Wird mit der
// Umschaltung auf 2027 (Etappe C) nach der Gegenprobe wieder geleert.
window.UMBAU_HINWEIS = "Umbau auf die Abrechnung 2027 läuft (Dezember 2026). Angaben zu Hybrid-DRG, Erlösen und Fallsteuerung können vorübergehend fehlerhaft oder unvollständig sein; vor der Abrechnung gegen die amtlichen Unterlagen prüfen.";
```

## 2. Anzeige

Direkt unter jeder Zeile „Abrechnungsjahr …“ ein Kasten, nur wenn `window.UMBAU_HINWEIS` nicht leer ist:
- Sprechstundenbrief, Erlössimulation (Z. 4539),
- OP-Bericht, Erlöskarte (Z. 7956),
- UC-Erlöskarte (dort fehlt die Zeile „Abrechnungsjahr“ bisher; bitte beides ergänzen, Kopf der UC-Erlöskarte unter „Traumatologische H-DRGs 2026 – Erlössteuerung“, wobei die feste „2026“ in dieser Überschrift gegen `{JAHR}`-Logik bzw. `_ERLOES_META.jahr` zu tauschen ist – das Prüfskript hat Jahreszahlen in JSX offenbar nicht erfasst),
- Einstellungen (Z. 11490), dort als Zeile „Hinweis“ unter „Abrechnungsjahr“.

Gestaltung wie die bestehenden Warnkästen in Orange (Vorbild Beidseits-Kasten Z. 7954: Rahmen `rgba(230,81,0,.4)`, Hintergrund `rgba(230,81,0,.04)`, Schrift 11 px `#BF360C`), Text „⚠ “ + `window.UMBAU_HINWEIS`. Kein Einfluss auf Berechnung, Kopiertexte, Brief oder OP-Bericht; nicht im Word-Export.

## 3. Selbsttest

Keine Prüfung nötig. In der Vollzugsmeldung bitte bestätigen, dass der Hinweis mit leerer Konstante vollständig verschwindet (Prüfstand mit `window.UMBAU_HINWEIS = ""`).

## Abnahme

Matrix wie Nachbesserung 1; Erlöskarten weichen zusätzlich nur um die Hinweiszeile ab. Am Handy prüfen: Chevron → Erlöskarte zeigt den orangen Kasten unter „Abrechnungsjahr 2026“; Einstellungen zeigen die Zeile „Hinweis“.
