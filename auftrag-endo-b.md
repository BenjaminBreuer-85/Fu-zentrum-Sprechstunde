# Auftrag Endo-B – Aufklärungssatz und Zweitmeinung im Endo-Sprechstundenbrief

Stand: 20.12.2026 · Freigabe des Autors 20.12.2026 · Bezug: Commit 80b2bdf · Betrifft nur `app.html`, Endo-Brief, Block „Aufklärung“ (Z. 4297–4301 im Stand a47c2a1: `elines.push(gender ? dd + " wurde über Diagnose … hat eine Bedenkzeit erhalten." : "Es erfolgte die ausführliche Aufklärung … eine Bedenkzeit wurde eingeräumt.")`)

## Was sich ändert

1. **Aufklärungssatz** ohne „mündlich und schriftlich“ und ohne „Bedenkzeit“:
   - Herr/Frau: `dd + " wurde über Diagnose, Therapieoption, Risiken und Alternativen ausführlich aufgeklärt."`
   - ohne Geschlecht: `"Es erfolgte die ausführliche Aufklärung über Diagnose, Therapieoption, Risiken und Alternativen."`
2. **Nur wenn der Brief einen Eingriff empfiehlt** (siehe Bedingung): an den Aufklärungssatz anhängen ` Der Eingriff ist elektiv.` und als eigener Absatz:

   > Gerne kann sich auch eine weitere Meinung eingeholt werden, beispielsweise in einem anderen zertifizierten EndoProthetikZentrum (Sie finden die Einrichtung in Ihrer Nähe auf www.endomap.de). Für den Hüft- und Kniegelenkersatz besteht zudem ein gesetzlicher Anspruch auf eine unabhängige ärztliche Zweitmeinung (§ 27b SGB V); die dafür zugelassenen Ärztinnen und Ärzte finden Sie auf www.116117.de/zweitmeinung.

   Wortlaut genau so, in allen drei Geschlechtsformen gleich.
3. **Bedingung „Eingriff empfohlen“**: `!nurDiagnostik` und die Therapieempfehlung ist eine der Prothesen- oder Wechselempfehlungen (coxarthrose, gonarthrose, knie_uni, htep_schmerz/ktep_schmerz mit `endoSep === "aseptisch"`) und nicht der EKIT-Satz `nichtEmpfehlung` (also `ekitErg.erfuellt` oder kein `ekitGelenk`). Bei „nur Diagnostik“, bei der septischen Prothese (Empfehlung ist die Punktion) und bei nicht erfüllten Mindestvoraussetzungen bleibt es beim Aufklärungssatz allein – ohne „elektiv“ und ohne Zweitmeinungsabsatz. Das entspricht dem Fußbrief, wo der Clarmap-Satz nur bei `opEmpfohlen` steht (Z. 4631).

Nicht ändern: Fuß-, UC-, ME-, Kontroll- und ZNA-Brief; die EKIT-Logik; `endo.json`.

## Erwartete Briefe (Prüfstand)

- Coxarthrose, Herr, rechts, EKIT erfüllt: „… Der Patient wurde über Diagnose, Therapieoption, Risiken und Alternativen ausführlich aufgeklärt. Der Eingriff ist elektiv.“ + Leerzeile + Zweitmeinungsabsatz; kein „Bedenkzeit“, kein „mündlich und schriftlich“.
- Dasselbe mit „nur Diagnostik“: Aufklärungssatz ohne „elektiv“, kein Zweitmeinungsabsatz.
- H-TEP-Schmerz septisch: Aufklärungssatz ohne „elektiv“, kein Zweitmeinungsabsatz.
- Frau: „Die Patientin wurde …“; ohne Geschlecht: „Es erfolgte die ausführliche Aufklärung …“.
- Fußbriefe (111), Erlöskarten, OP-Berichte, UC-Berichte zeichengleich.

Vollzugsmeldung bitte mit Commit und Diff-Umfang; Gegenprobe folgt mit einer kleinen Endo-Matrix (fünf Diagnosen × mit/ohne nur Diagnostik).

Quellen: G-BA, Zweitmeinung bei planbaren Eingriffen (Liste mit „Eingriffe zum Hüftgelenkersatz“ und „Einsetzen einer Knieendoprothese“, Zweitmeiner unter www.116117.de/zweitmeinung): https://www.g-ba.de/themen/qualitaetssicherung/vorgaben-zur-qualitaetssicherung/zweitmeinung/ · G-BA-Patientenmerkblatt Zweitmeinungsverfahren, Stand Januar 2026 · EndoCert, „Klinik finden“ → EndoMap-Datenbank www.endomap.de (ClarCert): https://endocert.de/aktuelles/jahresbericht
