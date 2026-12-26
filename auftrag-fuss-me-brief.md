# Auftrag Fuß-ME-Brief – Brief zur Metallentfernung an den Fußbrief angleichen

Stand: 26.12.2026 · Freigabe des Autors 26.12.2026 (Punkte a bis d) · Grundlage: `pruefbericht-einheitlichkeit-2026-12-26.md`, Befund A5 · Betrifft nur `app.html`, Sprechstundenbrief, Anlass Metallentfernung, Z. 4140–4183 (Stand b94ccc9).

## Ausgangslage (b94ccc9)

Der Brief setzt die Region aus `REGION_LBL` überall mit festem Artikel ein („Versorgung der Metatarsale“, „über der Kalkaneus“, „an der Tarsale“) und in den Kopfzeilen ohne Präposition („Metallentfernung distalen Tibia rechts“). Er endet mit „… bieten wir den oben genannten Eingriff an. Der Eingriff ist elektiv.“ ohne den Hinweis auf eine weitere Meinung.

## Änderungen

### a) Schluss wie im Fußbrief

Statt der Zeile „Nach gründlicher Abwägung bieten wir den oben genannten Eingriff an. Der Eingriff ist elektiv.“ zwei Absätze:

> Nach gründlicher Abwägung bieten wir den oben genannten Eingriff an.
>
> Gerne kann sich auch eine weitere Meinung eingeholt werden (beispielsweise in einem anderen zertifizierten Fußzentrum, Sie finden die Einrichtung in Ihrer Nähe auf www.clarmap.de). Der Eingriff ist elektiv.

Der Satz kommt aus derselben Variable wie im Fußbrief (`clarmapSatz`, heute erst im Standard-Flow definiert; bitte so anordnen, dass beide Stellen sie lesen).

### b) Region in drei Formen

| Schlüssel | Genitiv („Versorgung …“) | nach „über“ | Ort („Metallentfernung …“, „Osteosynthese …“) |
|---|---|---|---|
| `metatarsale` | des Metatarsale | dem Metatarsale | am Metatarsale |
| `tarsale` | der Fußwurzel | der Fußwurzel | an der Fußwurzel |
| `calcaneus` | des Calcaneus | dem Calcaneus | am Calcaneus |
| `tibia` | der distalen Tibia | der distalen Tibia | an der distalen Tibia |
| `fibula` | der distalen Fibula | der distalen Fibula | an der distalen Fibula |

Verwendung:

- „Diagnosen: Störendes Implantat, Zustand nach Osteosynthese {Ort} {Seite}“
- „Elektive operative Option: Metallentfernung {Ort} {Seite}{, Zusatz}“
- „… ein Zustand nach osteosynthetischer Versorgung {Genitiv} vor ___ Monaten.“ (der freie Text `meBriefOS` ersetzt wie bisher den Teil ab „osteosynthetischer“)
- „Reizlose Narbe über {nach über}. …“
- „Operativ kann die Metallentfernung ({Implantat}) {Ort}{ sowie Zusatz} vorgenommen werden.“

### c) Zwei Fehler

- Seite „Bds.“: heute „Beidseitigseitig besteht …“. Neu: „Beidseits besteht ein Zustand nach …“. „Rechtsseitig“ und „Linksseitig“ bleiben.
- Implantat Platte: „(winkelstabile Platte)“ statt „(winkelstabiler Platte)“.

### d) Angleichung

- „Bildgebung:“ steht in einer eigenen Zeile, der Befund in der Zeile darunter (wie „Klinische Untersuchung:“).
- Risiken: „Infektion, Nerven-/Gefäßverletzung, Weichteilirritation über der Narbe, Implantatunvollständigkeit bei gebrochenen Schrauben, Rezidiv der Beschwerden“.

## Nicht ändern

Alle anderen Briefe, die Erlössimulation der Metallentfernung, die Chips und Felder der Brief-Parameter, die Daten.

## Erwartung

Herr, rechts, Metatarsale, Schraube, sonst leer:

```
Diagnosen: Störendes Implantat, Zustand nach Osteosynthese am Metatarsale rechts

Elektive operative Option: Metallentfernung am Metatarsale rechts

Der Patient stellte sich in unserer Sprechstunde vor.
Rechtsseitig besteht ein Zustand nach osteosynthetischer Versorgung des Metatarsale vor ___ Monaten.

Aktuell berichtet der Patient über lokale Beschwerden über dem Implantat, Weichteilirritation und implantatassoziierte Symptome.

Klinische Untersuchung:
Reizlose Narbe über dem Metatarsale. Druckschmerz über dem Implantat. Keine Zeichen einer Infektion. Periphere Durchblutung, Motorik und Sensibilität intakt.

Bildgebung:
Komplette knöcherne Konsolidierung, keine Hinweise auf Infekt oder Implantatlockerung.

Der Patient wurde über die konservativen Optionen (Belassen des Materials) und den möglichen Eingriff aufgeklärt. Operativ kann die Metallentfernung (Schraube(n)) am Metatarsale vorgenommen werden.

Es bestehen bei operativem Vorgehen gewisse Risiken (unter anderem: Infektion, Nerven-/Gefäßverletzung, Weichteilirritation über der Narbe, Implantatunvollständigkeit bei gebrochenen Schrauben, Rezidiv der Beschwerden).

Nach gründlicher Abwägung bieten wir den oben genannten Eingriff an.

Gerne kann sich auch eine weitere Meinung eingeholt werden (beispielsweise in einem anderen zertifizierten Fußzentrum, Sie finden die Einrichtung in Ihrer Nähe auf www.clarmap.de). Der Eingriff ist elektiv.
```

Weitere Fälle:

- Frau, links, Tibia distal, Platte: „… Osteosynthese an der distalen Tibia links“, „Linksseitig besteht ein Zustand nach osteosynthetischer Versorgung der distalen Tibia …“, „Reizlose Narbe über der distalen Tibia.“, „Metallentfernung (winkelstabile Platte) an der distalen Tibia“.
- Bds., Calcaneus, Schraube: „Beidseits besteht ein Zustand nach osteosynthetischer Versorgung des Calcaneus …“, „über dem Calcaneus“, „am Calcaneus“.
- Tarsale: „der Fußwurzel“, „über der Fußwurzel“, „an der Fußwurzel“.
- Fuß-, UC- und Endo-Briefe, Verlaufskontrolle und ZNA zeichengleich. Selbsttest ohne Fehler.
