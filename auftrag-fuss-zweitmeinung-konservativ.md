# Auftrag Fuß-Zweitmeinung 2 – Hinweis auf weitere Meinung auch bei konservativer Empfehlung

Stand: 24.12.2026 · Wunsch des Autors vom 24.12.2026 („Hinweis auf Zweitmeinung/clarmap auch bei kons. Empfehlung“) · Betrifft nur `app.html`, Fußbrief (Standard-Flow), Schlussabsatz Z. 4799–4817 (Stand bd080a0).

## Ausgangslage (bd080a0)

Der Schluss des Fußbriefs hat vier Zweige:

1. `istUcBrief` → Procedere (UC),
2. `nurDiagnostik` → „Nach erfolgter Diagnostik erfolgt eine erneute Vorstellung …“,
3. `opEmpfohlen && ops.length > 0` → „Nach gründlicher Abwägung bieten wir den oben genannten Eingriff an.“ und danach der Absatz „Gerne kann sich auch eine weitere Meinung eingeholt werden (… www.clarmap.de).“ mit „Der Eingriff ist elektiv.“ bzw. dem Satz zu § 27b SGB V beim diabetischen Fußsyndrom (Auftrag Fuß-Zweitmeinung, a6316d9),
4. sonst → „Nach gründlicher Abwägung raten wir zu konservativer weiterer Therapie.“ – ohne Hinweis auf eine weitere Meinung.

## Änderung

Im vierten Zweig (konservative Empfehlung) folgt auf den Satz ein eigener Absatz mit demselben Wortlaut wie im dritten Zweig, ohne „Der Eingriff ist elektiv.“ und ohne den Satz zu § 27b:

> Nach gründlicher Abwägung raten wir zu konservativer weiterer Therapie.
>
> Gerne kann sich auch eine weitere Meinung eingeholt werden (beispielsweise in einem anderen zertifizierten Fußzentrum, Sie finden die Einrichtung in Ihrer Nähe auf www.clarmap.de).

Der Zweig greift wie heute in beiden Fällen: keine OP-Methode gewählt, oder OP-Methode gewählt und Schalter „OP empfohlen“ aus („Operativ käme das o. g. Verfahren in Betracht …“). In beiden Fällen kommt der Absatz dazu.

Empfehlung zur Umsetzung: den Clarmap-Satz einmal als Variable führen und in Zweig 3 und 4 verwenden, damit der Wortlaut nicht auseinanderläuft. Die Ausgabe von Zweig 3 muss zeichengleich bleiben.

## Nicht ändern

- Zweig 1 (UC-Brief), Zweig 2 (nur Diagnostik), Zweig 3 (OP angeboten, einschließlich diabetischer Fuß).
- Endo-Brief (Z. 4400–4470): Zweitmeinungsabsatz mit www.endomap.de weiter nur bei `endoOpEmpfohlen` (Auftrag Endo-B).
- Kontroll-/Metallentfernungs-Flow (Z. 4182), ZNA, alle übrigen Texte.
- Keine Datenänderung, kein neues Feld.

## Erwartung

- Hallux valgus ohne OP-Methode: Brief endet (vor dem Online-Block) mit dem Satz zur konservativen Therapie und dem neuen Absatz.
- Hallux valgus, Chevron, Schalter „OP empfohlen“ aus: „Operativ käme das o. g. Verfahren in Betracht …“, dann der Satz zur konservativen Therapie und der neue Absatz; kein „Der Eingriff ist elektiv.“
- Hallux valgus, Chevron, OP empfohlen: zeichengleich wie bisher.
- Diabetisches Fußsyndrom ohne OP-Empfehlung: nur der Clarmap-Absatz, kein Satz zu § 27b.
- Nur weitere Diagnostik: unverändert, kein Absatz.
- UC-Brief und Endo-Brief: zeichengleich.
- Brief-Matrix der Gegenprobe (111 Fuß-Briefe, Referenz `sb_cbd08.json`): genau die 21 Briefe mit konservativer Empfehlung ändern sich, jeweils um diesen einen Absatz; die 90 Briefe mit OP-Angebot bleiben zeichengleich.

## Selbsttest

Keine neue Prüfung nötig. Der Selbsttest muss unverändert ohne Fehler laufen.
