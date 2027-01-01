# Vorschlag MICA: Knopf beim Hallux valgus in Brief und OP-Bericht

Stand 30.12.2026. Auftrag des Autors: „mache ebenfalls einen Button MICA als Option beim Hallux und recherchiere nach OP-Technik“. Nur Vorschlag, es wurde nichts geändert. Die Texte unten brauchen deine Durchsicht, weil sie eure Technik beschreiben müssen und nicht die der Literatur.

## Ausgangslage

- **Fußtrack:** MICA ist vorhanden, als Artikel „Minimal-invasive Korrektur (MICA)“ und als Begleiter mit zwei Varianten.
- **Clinic:** kein MICA, weder im Sprechstundenbrief noch im OP-Bericht. Die Kodeliste nennt den Kode schon: 5-788.5c „distale Osteotomie MT I (Chevron/MICA)“.
- **Kurzadresse:** In `kurzlinks.json` gibt es `chevron` und `chevron-akin`, aber kein `mica`.

## Recherche zur OP-Technik (nach Angaben aus PubMed)

**Was MICA ist.** Die dritte Generation der perkutanen Hallux-valgus-Korrektur: extraartikuläre Chevron-Osteotomie am Hals des Metatarsale I über eine Stichinzision mit der Fräse, Verschiebung des Köpfchens nach lateral, stabile Schraubenfixation, dazu bei Bedarf eine perkutane Akin-Osteotomie (Toepfer 2022; Lewis 2021).

**Ablauf nach der Originaltechnik von Redfern und Vernois, wie ihn Lewis 2021 beschreibt.** Osteotomie am Metatarsalehals, Verschiebung, Fixation mit zwei parallelen Schrauben, Abtragen der medialen Knochenkante und einer störenden Exostose. Akin-Osteotomie und laterales Release (Durchtrennung des lateralen Sesambein-Phalanx-Bandes) nur, wenn sie für die volle Korrektur nötig sind. Vollbelastung im flachen, steifen Schuh sofort.

**Schritt für Schritt (Flaherty und Chen 2024, JBJS Essential Surgical Techniques).**

1. Stichinzision lateral am Grundgelenk, laterales Release durch perkutane Fensterung der lateralen Kapsel.
2. Führungsdraht von der medialen Basis des Metatarsale I zur lateralen Seite des Halses, Zurückziehen bis kurz vor die Osteotomie.
3. Stichinzision medial am Metatarsalehals, Abschieben der Weichteile, Osteotomie mit der Fräse.
4. Verschieben des Köpfchens nach lateral mit einem Repositionshebel.
5. Vortreiben des Drahtes in das Köpfchen, Längenmessung, Aufbohren der nahen Kortikalis, kanülierte Schraube.
6. Akin: Draht von der medialen Basis des Grundglieds, Stichinzision, Osteotomie mit der Fräse unter Erhalt der lateralen Kortikalis, Schließen, kanülierte Schraube.
7. Abschlusskontrolle im Bildwandler, Hautnaht der Stichinzisionen.

Die Autoren nennen als Kniff: Gerät der Chevron-Schnitt quer, kommt eine zweite Schraube für die Rotationsstabilität dazu.

**Abwandlung „Drähte zuerst“ (Toepfer 2022).** Die Führungsdrähte werden vor der Osteotomie gelegt. Das erlaubt einen normalen C-Bogen und soll Fehllagen der Schrauben und Umstiege auf das offene Verfahren verringern.

**Mediale Kante.** Nach der Verschiebung steht am Schaft medial eine Knochenkante. Beschrieben sind das Abtragen mit der Fräse oder eine dorsal schließende Keilosteotomie, die das Fragment belässt (Ferreira 2022).

**Indikation nach der deutschsprachigen OP-Lehre (Altenberger 2018).** Hallux valgus bis zu einem Intermetatarsalwinkel von 20 Grad ohne Instabilität im TMT-I-Gelenk. Gegenanzeigen: symptomatische Arthrose im Grundgelenk, TMT-I-Instabilität. Eine Blutleere ist nicht nötig.

**Ergebnisse und Einordnung.**

- Größte Serie, ein Operateur, 292 Füße, zwei Jahre (Lewis 2021): Intermetatarsalwinkel von 15,3 auf 5,7 Grad, Hallux-valgus-Winkel von 32,9 auf 8,7 Grad. Komplikationen insgesamt 21,3 Prozent, Rückkehr in den OP 7,8 Prozent, tiefer Infekt 1,2 Prozent, Schraubenentfernung 6,3 Prozent, Verletzung der FHL-Sehne 1,5 Prozent, vermutlich beim lateralen Release.
- Systematische Übersicht zu Komplikationen, 766 Füße (Yang 2024): 21,3 Prozent, vergleichbar mit offenen Verfahren.
- Vergleich mit Scarf-Akin, gematchte Kohorte (Tay 2022): nach 6 und 24 Monaten kein Unterschied, am ersten Tag weniger Schmerz nach MICA.
- Metaanalyse minimalinvasiv gegen offen (Alimy 2023): kein Vorteil bei Klinik, Winkeln und Komplikationen. Die Autoren empfehlen die minimalinvasive Technik deshalb nicht vor der offenen.
- Lernkurve: stabile OP-Zeit nach etwa 38 bis 40 Eingriffen (Lewis 2023; Toepfer 2022). Die Strahlenbelastung ist höher als offen (Altenberger 2018; Altemeier 2026).

## Vorschlag 1: Sprechstundenbrief

Neuer Schlüssel `mica` in `opmethoden.json`, bei der Diagnose Hallux valgus hinter „Chevron + Akin“.

| Feld | Vorschlag |
|---|---|
| Knopf (`k`) | MICA |
| Empfehlungszeile (`t`) | Minimalinvasive Chevron- und Akin-Osteotomie (MICA) |
| im Satz (`b`) | eine minimalinvasive Chevron- und Akin-Osteotomie (MICA) |
| Risiken (`r`) | Infektion, Wundheilungsstörung, Nerven-/Gefäßverletzung, Sehnenverletzung, Rezidiv, Über-/Unterkorrektur, Pseudarthrose, störendes Implantat, Steifigkeit, Thrombose, Umstieg auf ein offenes Verfahren |
| Redression | ja, wie Chevron |
| Fußtrack-Ziel | Artikel und Begleiter `mica` |
| Kurzadresse | neu: `fuss-track.de/i/mica` |
| Aufklärung | Bezeichnung „Hallux valgus — MICA“, Risikogruppe wie Chevron |

Gegenüber „Chevron + Akin“ neu in den Risiken: Sehnenverletzung, störendes Implantat, Umstieg auf ein offenes Verfahren. „Weichteilkorrektur“ steht nicht in der Empfehlungszeile, weil das Release bei MICA nicht fest dazugehört.

**Fallsteuerung.** Kodes 5-788.5c, 5-93b.0 und 5-788.56, mit lateralem Release zusätzlich 5-788.40. Nach unserem Regelwerk 2027 in allen vier geprüften Fassungen (mit und ohne Akin, mit und ohne Release) Hybrid-DRG I20Q, 1.241,18 € ohne und 1.531,80 € mit Übernachtung, stationär I20F. Das ist dasselbe Ergebnis wie beim offenen Chevron. Mit zwei DMMO dazu I20N. Aufwertungen, Kontextkode und Merkblatt wie beim Chevron.

## Vorschlag 2: OP-Bericht

Neuer Knopf „MICA“ unter „Großzehe (1. Strahl)“, mit den Schaltern „+ Akin“ (voreingestellt an) und „+ laterales Release“ (voreingestellt aus). Kein AHL-Transfer, kein Rebalancing-Satz, weil die Kapsel nicht eröffnet wird.

**Text `mica`**

> Zunächst manuelle Mobilisierung des Großzehengrundgelenks. Unter BV-Kontrolle Festlegen der Osteotomiehöhe am Hals des Metatarsale I. Perkutanes Vorlegen von zwei Führungsdrähten von der medialen Basis des Metatarsale I nach distal lateral bis kurz vor die geplante Osteotomie, Lagekontrolle in zwei Ebenen. Stichinzision medial über dem Metatarsalehals, stumpfes Spreizen bis auf den Knochen, Abschieben der Weichteile mit dem minimalinvasiven Raspatorium. Mit der perkutanen Fräse extraartikuläre V-förmige Osteotomie unter fortlaufender Wasserkühlung und BV-Kontrolle. Verschieben des Köpfchens nach lateral über ein intramedullär eingebrachtes Repositionsinstrument um ca. ___ % der Schaftbreite, dabei Korrektur der Rotation. In Repositionsstellung Vortreiben der Führungsdrähte in das Köpfchen, Lagekontrolle in zwei Ebenen. Längenmessung, Aufbohren und Osteosynthese mit zwei kanülierten Schrauben, die proximale Schraube fasst die laterale Kortikalis des Schaftes. Entfernen der Drähte. Es handelt sich um eine belastungsstabile Osteosynthese. Abtragen der medialen Knochenkante am Schaft und der Pseudoexostose mit der Fräse über den vorhandenen Zugang, Ausspülen des Fräsmehls.

**Text `mica_akin`** (Schalter „+ Akin“)

> Es zeigt sich noch ein Hallux interphalangeus, daher Entschluss zur perkutanen Akin-Osteotomie. Stichinzision medial über der proximalen Metaphyse des Großzehengrundgliedes, Abschieben der Weichteile. Mit der perkutanen Fräse medial schließende Keilosteotomie unter Erhalt der lateralen Kortikalis, unter Wasserkühlung und BV-Kontrolle. Schließen der Osteotomie durch Korrektur der Zehe. Perkutane Osteosynthese mit einer kanülierten Schraube über einen Führungsdraht von proximal medial nach distal lateral. Die Osteosynthese ist übungsstabil.

**Text `mica_release`** (Schalter „+ laterales Release“)

> Stichinzision dorsal über dem ersten Intermetatarsalraum in Höhe des Gelenkspaltes. Perkutane Durchtrennung des lateralen Sesambein-Phalanx-Bandes und der lateralen Gelenkkapsel unter Varusstress, unter Schonung der Sehne des Musculus flexor hallucis longus.

**Text `mica_ende`** (immer am Schluss)

> Abschlusskontrolle unter BV in zwei Ebenen: regelrechte Korrektur, korrekte Lage der Implantate, kein Überstand der Schrauben im Gelenk. Spülung aller Zugänge. Freie Beweglichkeit der Großzehe im Grundgelenk.

Kodes im OP-Bericht: 5-788.5c und 5-93b.0, mit Akin 5-788.56, mit Release 5-788.40. Diagnose M20.1 wie beim Chevron.

## Bitte prüfen, bevor ich weitermache

Diese Punkte habe ich aus der Literatur gesetzt. Sie müssen zu eurem Vorgehen passen:

1. **Zahl der Schrauben am Metatarsale I:** zwei, wie in der Originaltechnik. Manche Serien nehmen eine.
2. **Reihenfolge:** Drähte vor der Osteotomie (nach Toepfer). In der Originaltechnik liegt die Osteotomie zuerst.
3. **Akin:** mit Schraube. Beschrieben ist auch die Akin-Osteotomie ohne Fixation (Ferreira 2024).
4. **Laterales Release:** als Schalter, nicht fest.
5. **Verschiebung:** als Prozent der Schaftbreite mit Leerstelle.
6. **Blutsperre:** Der Schalter im Kopf des OP-Berichts bleibt, wie du ihn stellst. Die Literatur operiert oft ohne.
7. **Implantate:** Der Text nennt keine Hersteller. Der Materialsatz für MICA fehlt noch und käme über die Zuordnungsdatei.

## Was die Umsetzung braucht

1. **Auftrag an die Code-Sitzung** (`app.html`): Knopf, Schalter, Kodes, Diagnose und Materialsatz im OP-Bericht; dazu die festen Listen im Code, die den Chevron kennen (Z. 2581 Zuordnung zur Steuerung, Z. 4593 Hinweis zu Vitamin D, Z. 5593 Chevron-Gruppe der Erlössimulation).
2. **Daten über die Bauketten:** `optexte.json` (vier Texte), `opmethoden.json`, `opsteuerung.json`, `diagnosen.json`, `aufklaerung.json`, `kurzlinks.json`.
3. **Reihenfolge:** erst Code pushen, dann Daten in den Bucket. Danach Gegenprobe mit allen Matrizen.

## Quellen (nach Angaben aus PubMed)

- Flaherty A, Chen J. Minimally Invasive Chevron Akin Osteotomy for Hallux Valgus Correction. JBJS Essent Surg Tech. 2024;14(1). [10.2106/JBJS.ST.22.00021](https://doi.org/10.2106/JBJS.ST.22.00021)
- Lewis TL, Ray R, Miller G, et al. Third-Generation Minimally Invasive Chevron and Akin Osteotomies (MICA) in Hallux Valgus Surgery: Two-Year Follow-up of 292 Cases. J Bone Joint Surg Am. 2021;103(13):1203-1211. [10.2106/JBJS.20.01178](https://doi.org/10.2106/JBJS.20.01178)
- Toepfer A, Strässle M. The percutaneous learning curve of 3rd generation minimally-invasive Chevron and Akin osteotomy (MICA). Foot Ankle Surg. 2022;28(8):1389-1398. [10.1016/j.fas.2022.07.006](https://doi.org/10.1016/j.fas.2022.07.006)
- Altenberger S, Kriegelstein S, Gottschalk O, et al. [The minimally invasive Chevron and Akin osteotomy (MICA)]. Oper Orthop Traumatol. 2018;30(3):148-160. [10.1007/s00064-018-0541-0](https://doi.org/10.1007/s00064-018-0541-0)
- Vernois J, Redfern DJ. Percutaneous Surgery for Severe Hallux Valgus. Foot Ankle Clin. 2016;21(3):479-493. [10.1016/j.fcl.2016.04.002](https://doi.org/10.1016/j.fcl.2016.04.002)
- Ferreira GF, Nunes GA, Mattos e Dinato MC, et al. Technique Tip: Medial prominence bone spur resection in the third-generation percutaneous Chevron-Akin Osteotomy Technique (PECA). Foot Ankle Surg. 2022;28(4):460-463. [10.1016/j.fas.2021.11.004](https://doi.org/10.1016/j.fas.2021.11.004)
- Ferreira GF, et al. Minimally invasive Chevron-Akin (MICA) osteotomies without Akin fixation in hallux valgus correction. Eur J Orthop Surg Traumatol. 2024. [10.1007/s00590-024-03924-8](https://doi.org/10.1007/s00590-024-03924-8)
- Yang C, Spacek AE, Elliott AD. Complication Rates of Minimally Invasive Chevron Osteotomy for Correction of Hallux Abductovalgus: A Systematic Review. J Am Podiatr Med Assoc. 2024;114(5). [10.7547/22-067](https://doi.org/10.7547/22-067)
- Tay AYW, Goh GS, Koo K, et al. Third-Generation Minimally Invasive Chevron-Akin Osteotomy for Hallux Valgus Produces Similar Clinical and Radiological Outcomes as Scarf-Akin Osteotomy at 2 Years. Foot Ankle Int. 2022;43(3):321-330. [10.1177/10711007211049193](https://doi.org/10.1177/10711007211049193)
- Alimy AR, Polzer H, Ocokoljic A, et al. Does Minimally Invasive Surgery Provide Better Clinical or Radiographic Outcomes Than Open Surgery in the Treatment of Hallux Valgus Deformity? Clin Orthop Relat Res. 2023;481(6):1143-1155. [10.1097/CORR.0000000000002471](https://doi.org/10.1097/CORR.0000000000002471)
- Lewis TL, et al. The Learning Curve of Third-Generation Percutaneous Chevron and Akin Osteotomy (PECA) for Hallux Valgus. J Foot Ankle Surg. 2023. [10.1053/j.jfas.2022.06.005](https://doi.org/10.1053/j.jfas.2022.06.005)
- Altemeier A, Ettinger S. MIS Hallux valgus. Orthopadie (Heidelb). 2026;55(12):995-1000. [10.1007/s00132-026-04865-2](https://doi.org/10.1007/s00132-026-04865-2)

## Nachtrag 01.01.2027: Antworten des Autors und Auftrag

Antworten auf die sieben Punkte („2 Schrauben, Drähte vor Osteotomie, Akin mit Schraube, laterales Release optional, Verschiebung ‚nach präoperativer Planung‘, Blutsperre default aus, Schrauben offen lassen, schreibe Auftrag“):

1. Zwei Schrauben am Metatarsale I: bleibt.
2. Drähte vor der Osteotomie: bleibt.
3. Akin mit Schraube: bleibt.
4. Laterales Release als Schalter, voreingestellt aus: bleibt.
5. Verschiebung: Im Text `mica` heißt es jetzt „… über ein intramedullär eingebrachtes Repositionsinstrument nach präoperativer Planung, dabei Korrektur der Rotation.“ statt „um ca. ___ % der Schaftbreite“. Alle anderen Sätze der vier Texte sind unverändert.
6. Blutsperre: Beim Wählen von MICA im OP-Bericht wird sie ausgeschaltet, der Schalter bleibt bedienbar.
7. Schrauben offen: kein Materialsatz. Der Brief zeigt keine Materialkosten, der OP-Bericht „Schrauben MICA, Datensatz ausstehend“.

Umgesetzt als `auftrag-fuss-mica-1.md` (Code) und über die Bauketten als Daten: diagnosen 655ac166, opmethoden b45d04af, opsteuerung 30ae25a0, optexte 71806b10, aufklaerung d8aac837. Die Daten gehen erst nach dem Code und der Gegenprobe auf den Mac.

Abweichungen vom Vorschlag oben:

- **Kein Kontextkode.** Der Eintrag in `OP_STEUERUNG` nennt den Sehnentransfer nicht, weil der AHL-Transfer bei MICA nicht zur Technik gehört. Die Karte zeigt die Lage „mit Kontextprozedur“ nur noch allgemein, ohne Namen.
- **Aufwertungen nur, soweit für die Kodes der MICA einzeln bestätigt:** DMMO oder Weil an 1 bis 2 Mittelfußknochen, Kleinzehen-Arthrodese an 2 bis 4 Gelenken, Akin mit Exostosenabtragung an MT II bis V, Patient unter 16, Diabetes mit Komplikation oder Rheuma. Nicht übernommen: „Hohmann an 3 Gelenken“ und „Sehnennaht am Fuß“ (kein Kode zum Prüfen) und „Winkelstabile Platte statt Schraube“ (passt nicht zur Technik).
- **Merkblatt:** Die App zeigt von sich aus das Merkblatt „Chevron-Osteotomie“, weil die Kodes dieselben sind.

Regelauswertung 2027 (nicht am Grouper geprüft): mit und ohne Akin, mit und ohne Release I20Q, stationär I20F; mit DMMO an 1 bis 2 Mittelfußknochen (5-788.52, 5-788.53) I20N; mit DMMO ab 3 Mittelfußknochen (5-788.54, 5-788.55) keine Hybrid-DRG; unter 16 Jahren I20N.

Am Prüfstand belegt (Matrizen mit Code 4d8a72ca, Selbsttest und Brief auch mit 8f6d5608): Mit den neuen Daten bleiben die 111 Fuß-Briefe mit Erlösteil und die 28 OP-Berichte zeichengleich; der Brief bietet MICA schon an und rechnet I20Q, mit DMMO I20N. Der Selbsttest meldet bis zum Code die fehlende Kurzadresse und vier Bausteine ohne Eintrag.
