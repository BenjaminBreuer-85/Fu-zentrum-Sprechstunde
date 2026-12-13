# Einzeiler-Auftrag: Fachrichtung und Alternative Anlässe als eine Auswahl (13.12.2026)

Befund des Autors am Handy (Stand 78512c1): „Fuß / Sprunggelenk“ bleibt aktiv, wenn Metallentfernung, Verlaufskontrolle oder ZNA gewählt ist; aus einem Modus kommt man nur durch erneutes Antippen desselben Chips heraus, nicht durch Antippen von „Fuß / Sprunggelenk“. Das ist nicht intuitiv.

Soll: Die vier Chips „Fuß / Sprunggelenk“ (Z. 3579), „Metallentfernung“, „Verlaufskontrolle“, „ZNA“ (Z. 3594–3596) verhalten sich wie eine Auswahl: immer genau einer aktiv, Klick auf einen anderen wechselt.

- „Fuß / Sprunggelenk“ ist aktiv (`GB(true)`) nur, wenn `pfad === "fuss"` und keiner der drei Modi gesetzt ist; Klick darauf setzt `setMeMode(false)`, `setKontrolleMode(false)`, `setZnaMode(false)` samt ihren Nebenzuständen (wie in `resetAll`, Z. 3529–3531: `MeBriefRegion/Impl/Zusatz`, `KontrolleType`, `ZnaZiel/ZnaSeite`), `setPfad("fuss")`; Diagnosen und Briefinhalt bleiben.
- Klick auf einen Modus-Chip setzt diesen Modus und löscht die beiden anderen (wie heute), zusätzlich bleibt `pfad` auf „fuss“; ein erneuter Klick auf den aktiven Modus-Chip tut nichts mehr (kein Abwählen; zurück geht es über „Fuß / Sprunggelenk“ oder „Neu“).
- Der Endoprothetik-Chip bleibt stillgelegt wie heute (Z. 3582); sobald er freigegeben wird, gehört er in dieselbe Auswahl (Z. 3581 setzt die Modi bereits zurück).
- Optik unverändert (gleiche Chips, gleiche Farben); nur die Überschriften „FACHRICHTUNG“ und „ALTERNATIVE ANLÄSSE“ bleiben als Zeilen bestehen.

Nichts anderes. Gegenprobe: Fuß → ME → Kontrolle → ZNA → Fuß: jeweils genau ein Chip aktiv, Blöcke wechseln, nach Klick auf „Fuß / Sprunggelenk“ sind alle drei Modus-Blöcke weg und die Diagnose-Sektion wieder da; Doppelklick auf ME lässt ME aktiv; 111 Brief-Referenzfälle unverändert. Vollzugsmeldung mit Hash und Zeilen.
