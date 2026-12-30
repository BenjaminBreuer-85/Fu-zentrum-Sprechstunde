# Vorschlag: zwei neue Diagnosen im Sprechstundenbrief

Stand 30.12.2026. Ersetzt die Abschnitte 4 und 8 in `vorschlag-neue-eingriffe-1.md`.
Dies ist ein Vorschlag. Geändert ist nichts, weder in der App noch in den Daten.

## Deine Vorgaben vom 30.12.2026

- Das Verfahren beim Morbus Köhler heißt Gauthier-Osteotomie.
- Kodierung und alles Weitere wie bei der Weil-Osteotomie.
- Morbus Köhler kommt als neue Diagnose in den Brief.
- Die Diagnose zur hinteren Arthroskopie heißt „Os trigonum“.

---

## A. Morbus Köhler II

Ich schlage als Knopf „Morbus Köhler II“ vor. Morbus Köhler I ist die Nekrose des Kahnbeins beim Kind, und Fußtrack führt beide getrennt.

### Diagnose (Gruppe Vorfuß, Schlüssel `morbus_koehler2`)

| Feld | Wortlaut |
|---|---|
| Knopf | Morbus Köhler II |
| Diagnosezeile | Morbus Köhler II (aseptische Osteonekrose des Metatarsaleköpfchens) |
| Beschwerden | im Bereich des Vorfußes über dem Grundgelenk der betroffenen Zehe, belastungsabhängig und beim Abrollen |
| Bildgebung | Abflachung und Sklerose des Metatarsale-__-Köpfchens, Stadium __ nach Smillie |
| Sonographie | Kleinzehengrundgelenke |
| Literatur | Seybold JD, Zide JR (2018) Treatment of Freiberg Disease. Foot Ankle Clin. https://doi.org/10.1016/j.fcl.2017.09.011 |

**Konservative Maßnahmen**

- Belassen des Befundes
- Belastungsreduktion
- Nutzung von Schuhen mit steifer Sohle und Abrollhilfe
- Einlagenversorgung mit retrocapitaler Abstützung
- Schmerztherapie
- Vorfußentlastungsschuh in der schmerzhaften Phase
- Physiotherapie

**Befunde (jeweils Befund vorhanden / nicht vorhanden)**

| Nr. | vorhanden | nicht vorhanden |
|---|---|---|
| 1 | Die Haut ist reizlos, die periphere Durchblutung, Motorik und Sensibilität sind intakt | Es zeigen sich Hautveränderungen |
| 2 | Auswahl „Betroffener Strahl“: II, III oder IV. Text: Druckschmerz über dem Metatarsale-II-Köpfchen (entsprechend III, IV) | |
| 3 | Schwellung des Grundgelenkes | Keine Schwellung des Grundgelenkes |
| 4 | Bewegungseinschränkung im Grundgelenk, betont in der Dorsalextension | Grundgelenk frei beweglich |
| 5 | Plantare Mehrbeschwielung unter dem betroffenen Köpfchen | Keine relevante Beschwielung |
| 6 | Wadenmuskelkontraktur: der vorhandene Auswahlblock, unverändert | |

**OP-Methode:** nur die Gauthier-Osteotomie.

**Fußtrack:** Die Diagnose verweist auf den vorhandenen Artikel „Morbus Köhler-Freiberg (Mittelfußkopf-Osteonekrose)“. Einen eigenen Patientenartikel zur Operation gibt es noch nicht, also zunächst kein QR-Code für den Eingriff.

### OP-Methode (Schlüssel `gauthier`)

| Feld | Wortlaut |
|---|---|
| Knopf | Gauthier-Osteotomie |
| Empfehlungszeile | Gauthier-Osteotomie (dorsalextendierende Keilosteotomie des Metatarsaleköpfchens) mit Gelenkdébridement, Fixierung mit Twist-Off-Schraube |
| im Satz | eine Gauthier-Osteotomie (aufrichtende Keilosteotomie des Mittelfußköpfchens) mit Gelenkdébridement |
| Risiken | Infektion, Pseudarthrose, Fortschreiten der Osteonekrose, Bewegungseinschränkung, Transfermetatarsalgie, Floating Toe, Materialversagen, Thrombose |
| Redressionsverband | ja, wie bei Weil |
| Zusatzauswahl | Strahl MT II bis MT V, wie bei Weil |

### OP-Text (Schlüssel `gauthier`, im OP-Bericht Knopf „Gauthier“ neben „Weil“)

> Dorsale Längsinzision über dem Grundgelenk der betroffenen Zehe. Spalten des Subcutangewebes unter subtiler Blutstillung und Schonung der Strecksehnen und des Gefäß-Nerven-Bündels. Beiseitehalten der Strecksehnen, Längsarthrotomie. Synovektomie, Entfernen freier Gelenkkörper und der dorsalen Osteophyten. Der dorsale Anteil des Köpfchens ist eingebrochen und nekrotisch, der plantare Knorpel ist erhalten. Dorsalbasige Keilosteotomie am Übergang von Köpfchen und Hals mit der oszillierenden Säge unter Wasserkühlung, Entnahme des Keils mit dem nekrotischen Areal, die plantare Kortikalis bleibt als Scharnier erhalten. Schließen der Osteotomie, damit dreht der erhaltene plantare Knorpel in die Belastungszone. BV-Kontrolle: regelrechte Stellung, Gelenkspalt wieder einsehbar. Osteosynthese mit einer {IMPL:schraube_twist_off_2_0}, Abdrehen des Inserters, Kontrolle des festen Sitzes. Bewegungsprüfung des MTP-Gelenkes, freie Dorsalextension. Kapselnaht.

Der Platzhalter für die Schraube ist derselbe wie im Weil-Text. Der Anfang und das Ende folgen dem vorhandenen Weil-Text.

### Kodierung und Abrechnung, wie Weil

| | Weil (Bestand) | Gauthier (Vorschlag) |
|---|---|---|
| OPS | 5-788.52 und 5-93b.0 | gleich |
| je weiterem Strahl | zusätzlich 5-93b.0, zwei Strahlen 5-788.53 | gleich |
| Hybrid-DRG | I20Q | I20Q |
| stationär | I20F | I20F |
| Merkblatt | dmmo | dmmo |
| Hinweise und Aufwertung | Bestand | wortgleich übernommen |

Geprüft mit unserer Regelauswertung 2027: 5-788.52 mit 5-93b.0 ergibt I20Q, 1.241,18 € ohne und 1.531,80 € mit Übernachtung. Das Gelenkdébridement wird wie bei Weil nicht eigens kodiert; mit 5-800.3q bliebe es ebenfalls bei I20Q.

**Für dich wichtig:** Morbus Köhler II trifft oft Jugendliche. Bei Patienten unter 16 Jahren ergibt derselbe Fall I20N, 1.864,72 € ohne Übernachtung. Dafür ist der neue Schalter „Patient unter 16 Jahre“ da.

---

## B. Os trigonum

### Diagnose (Gruppe Sprunggelenk, Schlüssel `os_trigonum`)

| Feld | Wortlaut |
|---|---|
| Knopf | Os trigonum |
| Diagnosezeile | Symptomatisches Os trigonum |
| Beschwerden | im Bereich des hinteren oberen Sprunggelenkes, verstärkt bei kräftiger Plantarflexion und beim Abstoßen |
| Bildgebung | Os trigonum, Größe __ mm, im MRT Knochenmarködem __, Flüssigkeit um die Sehne des M. flexor hallucis longus __ |
| Sonographie | Oberes Sprunggelenk |
| Literatur | Maquirriain J (2005) Posterior ankle impingement syndrome. J Am Acad Orthop Surg. https://doi.org/10.5435/00124635-200510000-00001 |

**Konservative Maßnahmen**

- Belassen des Befundes
- Schonung
- Belastungsreduktion
- Verzicht auf Belastungen in starker Spitzfußstellung
- Schmerztherapie
- Physiotherapie
- Infiltrationstherapie
- Bandage/Orthese

**Befunde**

| Nr. | vorhanden | nicht vorhanden |
|---|---|---|
| 1 | Die Haut ist reizlos, die periphere Durchblutung, Motorik und Sensibilität sind intakt | Es zeigen sich Hautveränderungen |
| 2 | Druckschmerz posterolateral zwischen Achillessehne und Peronealsehnen | Kein Druckschmerz posterolateral |
| 3 | Schmerzprovokation bei forcierter passiver Plantarflexion | Keine Schmerzprovokation bei forcierter Plantarflexion |
| 4 | Schmerz hinter dem Innenknöchel bei Beugung der Großzehe gegen Widerstand | Sehne des M. flexor hallucis longus unauffällig |
| 5 | Schwellung am hinteren oberen Sprunggelenk | Keine Schwellung |
| 6 | Eingabefeld „Beweglichkeit OSG (Ext/Flex)“, wie bei den anderen Sprunggelenk-Diagnosen | |
| 7 | Bandapparat instabil | Bandapparat stabil |

**OP-Methode:** nur die hintere Arthroskopie.

**Fußtrack:** Es gibt keinen Patientenartikel zum Os trigonum. Bis einer geschrieben ist, erscheint für diese Diagnose kein QR-Code.

### OP-Methode (Schlüssel `ask_hinten`)

| Feld | Wortlaut |
|---|---|
| Knopf | Hintere ASK (Os trigonum) |
| Empfehlungszeile | Hintere Arthroskopie des Rückfußes mit Resektion des Os trigonum, ggf. Tenolyse der Sehne des Musculus flexor hallucis longus |
| im Satz | eine Arthroskopie des Rückfußes über zwei hintere Zugänge mit Entfernung des Os trigonum |
| Risiken | Infektion, Nerven-/Gefäßverletzung (N. suralis, N. tibialis), Sehnenverletzung, verbleibende Beschwerden, Thrombose |

Die OP-Texte `ask_hinten_trigonum` und `ask_hinten_fhl` stehen unverändert in `vorschlag-neue-eingriffe-1.md`, Abschnitt 4.

### Kodierung und Abrechnung

5-782.bs. Nach unserer Regelauswertung 2027 Hybrid-DRG I20N, 1.864,72 € ohne und 2.434,22 € mit Übernachtung, stationär I20E. Das Alter ändert hier nichts. Der Kode für die Tenolyse ist weiter offen.

---

## Quellen (nach Angaben aus PubMed)

- Gauthier G, Elbaz R (1979) Freiberg's infraction: a subchondral bone fatigue fracture. A new surgical treatment. Clin Orthop Relat Res 142:93-95. 53 Fälle. PubMed führt keinen DOI: https://pubmed.ncbi.nlm.nih.gov/498654/
- Seybold JD, Zide JR (2018) Treatment of Freiberg Disease. Foot Ankle Clin. Zuerst konservativ mit guten Ergebnissen in den Stadien I bis III nach Smillie; alle Operationen tragen das Risiko einer steifen oder schwebenden Zehe und einer Transfermetatarsalgie. [10.1016/j.fcl.2017.09.011](https://doi.org/10.1016/j.fcl.2017.09.011)
- Alhadhoud MA et al. (2021) Surgical interventions of Freiberg's disease: A systematic review. Foot Ankle Surg. 50 Arbeiten, überwiegend Stufe IV bis V, Empfehlungsgrad C für gelenkerhaltende wie für gelenkopfernde Verfahren. [10.1016/j.fas.2020.08.005](https://doi.org/10.1016/j.fas.2020.08.005)
- Maquirriain J (2005) Posterior ankle impingement syndrome. J Am Acad Orthop Surg. Schmerz bei forcierter Plantarflexion, Os trigonum als häufigste Ursache, Diagnose vor allem klinisch, zuerst konservativ. [10.5435/00124635-200510000-00001](https://doi.org/10.5435/00124635-200510000-00001)

## Bitte prüfen

1. Knopf „Morbus Köhler II“ oder nur „Morbus Köhler“.
2. Diagnosezeile „Symptomatisches Os trigonum“ oder nur „Os trigonum“.
3. Twist-Off-Schraube bei der Gauthier-Osteotomie wie bei Weil, oder eine andere Fixierung.
4. Die Befundlisten: fehlt ein Befund, den du immer erhebst?

## Was nach der Freigabe folgt

1. Auftrag an die Code-Sitzung: Knopf „Gauthier“ mit Strahlwahl und Knopf „Hintere ASK“ im OP-Bericht, Strahlwahl für `gauthier` im Brief.
2. Daten durch mich: zwei Diagnosen, zwei OP-Methoden, zwei Steuerungseinträge, die OP-Texte über die Baukette.
3. Gegenprobe auf dem Prüfstand, danach Bucket.
