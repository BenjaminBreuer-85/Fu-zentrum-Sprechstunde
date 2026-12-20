# Auftrag Fuß-Zweitmeinung – diabetischer Fuß im Fußbrief

Stand: 20.12.2026 · Freigabe des Autors 20.12.2026 (`konzept-uc-struktur-2027.md`, Abschnitt 1) · Betrifft nur `app.html`, Fußbrief Z. 4624–4633 (Stand 80b2bdf), die Zeile `ab += "\n\nGerne kann sich auch eine weitere Meinung eingeholt werden (… www.clarmap.de). Der Eingriff ist elektiv.";`

## Änderung

Wenn `ops` (die gewählten OP-Methoden) `df_debridement` oder `df_amputation` enthält, lautet der Absatz an dieser Stelle:

> Gerne kann sich auch eine weitere Meinung eingeholt werden (beispielsweise in einem anderen zertifizierten Fußzentrum, Sie finden die Einrichtung in Ihrer Nähe auf www.clarmap.de). Für eine Amputation beim diabetischen Fußsyndrom besteht zudem ein gesetzlicher Anspruch auf eine unabhängige ärztliche Zweitmeinung (§ 27b SGB V); die dafür zugelassenen Ärztinnen und Ärzte finden Sie auf www.116117.de/zweitmeinung.

ohne den Satz „Der Eingriff ist elektiv.“ Für alle anderen Methoden bleibt der heutige Absatz unverändert. Bedingung und Stelle (nur bei `opEmpfohlen && ops.length > 0`) wie heute.

Nicht ändern: alles andere.

## Erwartung

- Diabetisches Fußsyndrom, Debridement, OP empfohlen: neuer Absatz, kein „elektiv“.
- Diabetisches Fußsyndrom, Amputation proximale Tibia, OP empfohlen: dasselbe.
- Hallux valgus, Chevron, OP empfohlen: unverändert (Clarmap-Satz plus „Der Eingriff ist elektiv.“).
- Brief-Matrix (111 Fälle): nur die DF-Fälle mit OP ändern sich.

Quelle: G-BA, Zweitmeinung bei planbaren Eingriffen, Liste mit „Amputation beim diabetischen Fußsyndrom“; Zweitmeiner unter www.116117.de/zweitmeinung (https://www.g-ba.de/themen/qualitaetssicherung/vorgaben-zur-qualitaetssicherung/zweitmeinung/).
