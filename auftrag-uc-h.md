# Auftrag UC-H – UC-Sprechstundenbrief: Block „Empfehlung“ ohne Wirkung ausblenden

Stand: 26.12.2026 · Entscheidung des Autors 26.12.2026 („bleibe bei A bezüglich des UC-Briefes“; kein Ersatztext) · Grundlage: `pruefbericht-einheitlichkeit-2026-12-26.md`, Befund A6 · Betrifft nur `app.html`, Sprechstundenbrief, Pfad Unfallchirurgie (Stand 2c26ce8).

## Ausgangslage (2c26ce8)

Im Abschnitt „⑥ Abschluss & Empfehlung“ (Z. 6139 ff.) steht für alle Pfade derselbe Block „Empfehlung“:

- Z. 6140–6145: Überschrift „Empfehlung“ und die drei Schalter „✓ OP empfohlen“, „Konservativ empfohlen“, „🔍 Nur weitere Diagnostik“
- Z. 6146–6148: Schalter „⚠ Therapieversuch“
- Z. 6149–6151: Zeile „OP: …“ mit den gewählten Verfahren
- Z. 6152–6154: Hinweiskasten zu „Nur weitere Diagnostik“ („Bei diesem Modus wird im Brief nur die ausgewählte Diagnostik empfohlen …“)
- Z. 6155: Hinweis „Konservative Optionen werden automatisch aus dem Krankheitsbild übernommen.“

Im UC-Brief (`istUcBrief`, Z. 4534) wirkt keiner dieser Schalter: Die Empfehlung ergibt sich dort aus den Kriterien und dem gewählten Verfahren (`BRIEF_UC`). Geprüft am Beispiel Innenknöchelfraktur, Schrauben: Der Brief bleibt nach „Konservativ empfohlen“, „⚠ Therapieversuch“ und „🔍 Nur weitere Diagnostik“ zeichengleich. Der Hinweiskasten zu „Nur weitere Diagnostik“ beschreibt im UC-Pfad also ein Verhalten, das nicht eintritt. Die Chips unter „Weitere Diagnostik (optional)“ wirken dagegen auch im UC-Brief.

## Änderung

1. Im Pfad Unfallchirurgie (`pfad === "uc"`) wird der Block Z. 6140–6155 nicht angezeigt: Überschrift „Empfehlung“, die vier Schalter, die Zeile „OP: …“, der Hinweiskasten und der Hinweis zu den konservativen Optionen.
2. Kein Ersatztext, weder auf der Eingabeseite noch im Brief.
3. Der Abschnitt „⑥ Abschluss & Empfehlung“ bleibt mit dem Kasten „Weitere Diagnostik (optional)“ und allem, was darunter folgt.

## Nicht ändern

- Brieftext in allen Pfaden. Die Zustände `opEmpfohlen`, `nurDiagnostik`, `therapieversuch` bleiben bestehen; im UC-Brief dürfen sie weiterhin nichts bewirken. Bitte in der Rückmeldung nennen, ob einer dieser Zustände im UC-Pfad noch an anderer Stelle gelesen wird (zum Beispiel Erlöskarte, Aufklärung, Word-Export) und ob ein im Fuß-Pfad gesetzter Zustand beim Wechsel nach UC stehen bleibt.
- Fuß-Pfad: Block unverändert (alle vier Schalter wirken dort).
- Endoprothetik: Block unverändert. Dort wirkt „🔍 Nur weitere Diagnostik“; die drei übrigen Schalter ändern den Brief nicht (Beispiel Coxarthrose). Darüber entscheidet der Autor gesondert, nicht Teil dieses Auftrags.
- Metallentfernung, Verlaufskontrolle, ZNA, OP-Bericht, Daten.

## Erwartung

- UC, Abschnitt „⑥ Abschluss & Empfehlung“: Es erscheinen weder „Empfehlung“ noch einer der vier Schalter, weder die Zeile „OP: …“ noch die beiden Hinweise. Der Kasten „Weitere Diagnostik (optional)“ ist vorhanden; ein dort gewählter Chip (zum Beispiel „Pedobarographie / Fußdruckmessung“) erscheint wie bisher im Brief.
- UC-Briefe: alle 55 Fälle der Matrix zeichengleich (Referenz `ucbrief_c2c26.json`).
- Fuß-Briefe (111), Endo-Briefe (13), Briefe zur Metallentfernung (26), Verlaufskontrolle und ZNA zeichengleich; im Fuß- und Endo-Pfad ist der Block unverändert sichtbar.
- OP-Berichte Fuß (28) und UC (46) zeichengleich.
- Selbsttest ohne Fehler, keine neue Meldung.
- Stand 2026 (Rückfall) ebenso.
