# Vorschlag – Entscheidungskriterien im UC-Brief, Paket 1: Humerus proximal, Metacarpale V, Klavikula

Stand: 27.12.2026 · Auftrag des Autors 27.12.2026 („ok“ zu den drei Kriterien mit der deutlichsten Literatur) · Grundlage: `pruefung-uc-entscheidungskriterien-teil2.md`, Abschnitte 11, 14 und 16 · Noch nichts geändert. Dieser Text ist ein Vorschlag zur Freigabe.

Alle drei Änderungen sind reine Datenänderungen (`diagnosen.json` über `bau_uc_daten.py`), ohne Code. Quellen nach Angaben aus PubMed.

## Was beim Streichen eines Chips zu beachten ist

Ohne gewählten Chip schreibt der Brief bei diesen Diagnosen heute den allgemeinen Satz „Es besteht eine stabile Fraktur ohne relevante Dislokation. Wir empfehlen [konservativer Weg].“ Fällt ein Chip zur Dislokation weg, wird auch eine dislozierte Fraktur konservativ empfohlen. Dann stimmt „ohne relevante Dislokation“ nicht mehr. Deshalb schlage ich dort einen eigenen ersten Satz vor.

## 1. Proximale Humerusfraktur

**Literatur:** Für dislozierte Frakturen mit Beteiligung des chirurgischen Halses kein Vorteil der Operation über zwei Jahre (Rangan 2015, PROFHER, [DOI](https://doi.org/10.1001/jama.2015.1629)); Cochrane mit hoher bis moderater Sicherheit ebenso (Handoll 2022, [DOI](https://doi.org/10.1002/14651858.CD000434.pub5)). Keine ausreichende Evidenz für Patienten unter 60 Jahren, Hochrasanztraumen, Luxationsfrakturen und isolierte Tuberculum-Frakturen.

| | heute | Vorschlag |
|---|---|---|
| Chip 1 | Dislokation > 1 cm oder > 45° | entfällt |
| Chip 2 | Tuberculum majus > 5 mm | bleibt |
| Chip 3 | Luxationsfraktur | bleibt |
| Chip 4 | Hoher funktioneller Anspruch („einem hohen funktionellen Anspruch bei dislozierter Fraktur“) | Disloziert bei hohem funktionellem Anspruch („einer Dislokation bei hohem funktionellem Anspruch“) |
| Satz ohne Chip | Es besteht eine stabile Fraktur ohne relevante Dislokation. | Es besteht eine proximale Humerusfraktur ohne Luxation des Humeruskopfes. |
| Satz mit Chip | Es besteht eine instabile Fraktur mit … | Es besteht eine proximale Humerusfraktur mit … |

Brief ohne Chip, neu:

> Es besteht eine proximale Humerusfraktur ohne Luxation des Humeruskopfes. Wir empfehlen die konservative Behandlung im Gilchrist-Verband für zwei bis drei Wochen mit frühzeitigen Pendelübungen und anschließender krankengymnastischer Beübung. Röntgenkontrollen erfolgen nach einer Woche und nach sechs Wochen. …

Brief mit Chip 4, neu:

> Es besteht eine proximale Humerusfraktur mit einer Dislokation bei hohem funktionellem Anspruch. Wir empfehlen die operative Versorgung mittels einer winkelstabilen Plattenosteosynthese des proximalen Humerus. …

Der heutige Satz mit Chip 4 lautet „Es besteht eine instabile Fraktur mit einem hohen funktionellen Anspruch bei dislozierter Fraktur.“

## 2. Fraktur Metacarpale V

**Literatur:** Halsfrakturen mit bis zu 70° Kippung lassen sich zu 90 % erfolgreich funktionell behandeln; die Operation brachte außer dem Aussehen keinen Vorteil (Boeckstyns 2021, [DOI](https://doi.org/10.1177/1753193420968040)). Randomisierte Studie bei 30° bis 70°: konservativ und Drahtfixation gleichwertig (Zawam 2024, [DOI](https://doi.org/10.1007/s00068-023-02417-3)).

| | heute | Vorschlag |
|---|---|---|
| Chip 1 | Palmarkippung > 30° | entfällt |
| Chip 2 | Rotationsfehler | bleibt |
| Chip 3 | Verkürzung > 5 mm | bleibt (nicht geprüft) |
| Chip 4 | Offene Fraktur / Bissverletzung | bleibt |
| Satz ohne Chip | Es besteht eine stabile Fraktur ohne relevante Dislokation. | Es besteht eine geschlossene Fraktur ohne Rotationsfehler und ohne relevante Verkürzung. |

Brief ohne Chip, neu:

> Es besteht eine geschlossene Fraktur ohne Rotationsfehler und ohne relevante Verkürzung. Wir empfehlen die konservative Behandlung in einer Unterarmschiene mit Einschluss der Finger IV und V in Intrinsic-plus-Stellung für drei bis vier Wochen. Eine Röntgenkontrolle erfolgt nach einer Woche. …

Nicht Teil des Vorschlags: der konservative Weg selbst (Schiene für drei bis vier Wochen). Die Übersicht beschreibt die funktionelle Behandlung ohne Reposition.

## 3. Klavikulafraktur

**Literatur:** Kein Zusammenhang zwischen Verkürzung und Pseudarthrose oder Schulterfunktion (Malik 2019, 16 Arbeiten, [DOI](https://doi.org/10.1016/j.jse.2018.12.017)); Verkürzung allein ist keine belegte Operationsindikation (Woltz 2017, [DOI](https://doi.org/10.1007/s00402-017-2734-7)).

| | heute | Vorschlag |
|---|---|---|
| Chip 1 | Verkürzung > 2 cm | entfällt |
| Chip 2 | Dislokation um Schaftbreite | bleibt |
| Chip 3 | Drohende Hautperforation | bleibt |
| Chip 4 | Lateral instabil | bleibt |
| Satz ohne Chip | Es besteht eine stabile Fraktur ohne relevante Dislokation. | unverändert |

Die vollständig dislozierte Fraktur bleibt über „Dislokation um Schaftbreite“ ein Operationsgrund; dafür gibt es eine randomisierte Studie (Canadian Orthopaedic Trauma Society 2007, [DOI](https://doi.org/10.2106/JBJS.F.00020)).

## Alternative je Diagnose

Jeder der drei Chips kann als Hausregel bleiben. Dann ändert sich nichts.

## Umsetzung (nach Freigabe)

Die Änderungen lassen sich unabhängig von den Hüftfrakturen ausliefern (sie brauchen keinen Code) oder zusammen mit ihnen in einer Datenlieferung. Vor der Auslieferung prüfe ich alle 55 UC-Briefe auf dem Prüfstand.
