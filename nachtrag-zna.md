# Nachtrag ZNA (13.12.2026), Entscheidung des Autors nach der Handy-Abnahme

Bezug: Auftrag `auftrag-zna-begleiter-code.md`, Commit 8c224a6, Stand jetzt 5d1c87a.

1. **Feld „Hinweis für den Patienten“ entfällt** im ZNA-Block (Eingabefeld samt Einsatz im Brieftext). Der Kurzbrief besteht aus Anrede, dem Satz zur Vorstellung in der Notaufnahme mit `briefSatz` und Seite, dem Satz zur Patienten-App, der Codezeile und dem Grußblock.
2. **Sektion „Scores“ (EFAS, EFAS Sport, FAOS, VAS) wird im ZNA-Modus komplett ausgeblendet**, wie Diagnose, Anamnese und Untersuchung (`!znaMode`-Bedingung an der Sektion, Z. um 3600 im Stand 8c224a6: Block „SCORES (nur Erhobenes wird gedruckt)“). In den anderen Modi unverändert.
3. **Satz zur Patienten-App ergänzen** um den Unfalltag: „… begleitet Sie die kostenlose Patienten-App Fuss-Track in den nächsten Wochen Schritt für Schritt: Belastung, Übungen, Warnzeichen und wann eine Wiedervorstellung nötig ist. Geben Sie beim ersten Öffnen den Tag der Verletzung an, dann richtet sich der Plan danach. Scannen Sie dazu den Code oder geben Sie die Adresse im Browser ein; die App ist kostenlos, werbefrei und ohne Konto nutzbar.“ Grund: Der Nicht-OP-Begleiter berechnet die Stufe aus dem Unfalltag (`fusstrack.html` Z. 2243–2246), der beim ersten Öffnen abgefragt wird.

Nichts anderes. Gegenprobe: ZNA → Außenband → rechts: Vorschau ohne Hinweisfeld, keine Scores-Sektion sichtbar, Satz mit dem Unfalltag, Codezeile und QR wie bisher; Kontrolle- und ME-Modus sowie OP-Brief unverändert (89/111 Referenzfälle). Vollzugsmeldung mit Hash und Zeilen.
