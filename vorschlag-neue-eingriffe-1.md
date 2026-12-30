# Vorschlag neue Eingriffe 1: Zadek, MICA, Charcot, hintere Arthroskopie, plantare Fasziotomie, SPLATT, arthroskopische OSG-Arthrodese, Morbus Köhler II, Chopart

Stand 30.12.2026. Auftrag des Autors vom 30.12.2026. Nur Vorschlag, es wurde nichts geändert.

## Vorab

**Was die Texte sind.** Entwürfe im Stil der vorhandenen OP-Texte, aus der Literatur und aus euren bestehenden Texten gebaut. Sie beschreiben noch nicht eure Technik. Jeder Abschnitt endet mit „Bitte prüfen“.

**Was ich zu den Kodes weiß.** Unser Katalog (`katalog2027.json`) enthält nur die Kodes aus AOP- und Hybrid-Katalog mit Text. Für rein stationäre Eingriffe (Zadek, Charcot, arthroskopische Arthrodese) habe ich die amtlichen Kodetexte nicht. Dort steht „Kode offen“. Die Hybrid-Ergebnisse stammen aus unserem Regelwerk 2027 und sind nicht mit dem Grouper bestätigt.

**Zwei Eingriffe brauchen erst eine Diagnose im Brief:** hintere Arthroskopie (hinteres Impingement, Os trigonum) und Morbus Köhler II. Den Diagnose-Entwurf mit Befunden liefere ich nach deiner Freigabe.

**Knöpfe im OP-Bericht sind Code.** Jeder neue Knopf und Schalter dort ist ein Auftrag an die Code-Sitzung. Die Einträge im Brief sind überwiegend Daten.

## Übersicht

| Eingriff | Brief | OP-Bericht | Abrechnung nach unserem Stand |
|---|---|---|---|
| Zadek-Osteotomie | neu bei Haglund / Achillodynie | neuer Knopf im Rückfuß, Schalter offen oder perkutan | stationär, erwartet wie MDO und Dwyer; Kode offen |
| MICA | neu bei Hallux valgus | neuer Knopf Großzehe | I20Q 1.241,18 € ohne Übernachtung; siehe `vorschlag-mica.md` |
| Charcot-Rekonstruktion mit Fusionsbolzen | neu bei Diabetisches Fußsyndrom | neuer Knopf, vier Schalter | stationär; Kodes und DRG offen |
| Hintere Arthroskopie mit Os trigonum | neu, braucht Diagnose | neuer Knopf Sprunggelenk, Schalter FHL-Tenolyse | I20N 1.864,72 € ohne Übernachtung |
| Plantare Fasziotomie offen | vorhanden | neuer Knopf, Text liegt schon in den Daten | kein Hybrid, in der App I59Z |
| Plantare Fasziotomie endoskopisch | neu bei Plantarfasciitis | Schalter am selben Knopf | Kode offen |
| SPLATT | nicht im Brief | neuer Schalter bei Dwyer | ändert die DRG der Dwyer-Osteotomie nicht |
| Arthroskopische OSG-Arthrodese | neu bei OSG-Arthrose | Schalter „arthroskopisch“ an „Arthrodese OSG“ | stationär, erwartet wie offen ohne Spongiosa (in der App I13E) |
| Morbus Köhler II | neu, braucht Diagnose | neuer Knopf Kleinzehen oder Vorfuß | Osteotomie mit Schraube I20Q |
| Chopart-Amputation | vorhanden als Zusatz „mit mediotarsaler Amputation“ | eigener Text statt des allgemeinen Teilamputationstextes | wie bisher 5-865.4, F27A |

---

## 1. Zadek-Osteotomie

**Brief, bei Haglund / Achillodynie**

| Feld | Vorschlag |
|---|---|
| Knopf | Zadek-Osteotomie |
| Empfehlungszeile | Zadek-Osteotomie (dorsal schließende Calcaneusosteotomie) |
| im Satz | eine dorsal schließende Keilosteotomie des Fersenbeins (Zadek-Osteotomie) |
| Risiken | Infektion, Wundheilungsstörung, Pseudarthrose, Nervenverletzung (N. suralis), störendes Implantat, verbleibende Beschwerden, Thrombose |

**OP-Bericht, Text `zadek_perkutan`**

> Unter BV seitlich Festlegen des Osteotomiekeils am Tuber calcanei zwischen dem Ansatz der Achillessehne und der hinteren Gelenkfacette, die Keilspitze liegt an der plantaren Kortikalis. Stichinzision lateral am Fersenbein, stumpfes Spreizen bis auf den Knochen unter Schonung des Nervus suralis, Ablösen der Weichteile mit dem Mini-Inv Rasp. Mit der perkutanen Fräse dorsalbasige Keilosteotomie unter BV-Kontrolle und dauerhafter Wasserkühlung, die plantare Kortikalis bleibt als Scharnier erhalten. Keilbasis dorsal ca. ___ mm. Ausspülen des Fräsmehls. Schließen der Osteotomie durch Dorsalextension des Fußes, unter BV vollständiger Schluss des Keils. Vorlegen von zwei Führungsdrähten über die Ferse, Lagekontrolle seitlich und axial. Nach Stichinzision und stumpfem Spreizen Überbohren und Osteosynthese mit zwei kanülierten Kompressionsschrauben entsprechend Längenmessung, gute Kompression. Abschlusskontrolle seitlich und axial, geschlossene Osteotomie, korrekte Implantatlage.

**Text `zadek_offen`**

> Schräg verlaufende Inzision lateral am Fersenbein hinter der Peronealsehnenloge, Präparation auf das Fersenbein unter Schonung des Nervus suralis. Festlegen der Osteotomieebenen unter BV. Mit der oszillierenden Säge unter Wasserkühlung Entnahme eines dorsalbasigen Keils von ca. ___ mm, die plantare Kortikalis bleibt als Scharnier erhalten. Schließen der Osteotomie durch Dorsalextension des Fußes. Unter BV-Kontrolle seitlich und axial Vorlegen von zwei Drähten über die Ferse, Überbohren und Einbringen von zwei Kompressionsschrauben entsprechend Längenmessung. Stabile Osteosynthese, geschlossene Osteotomie.

**Kodes und Abrechnung.** Kalkaneusosteotomie aus der Gruppe 5-781, sechste Stelle t, dazu 5-93b.0. Welche fünfte Stelle für den dorsalen Keil gilt, ist offen. Erwartung: stationär, keine Hybrid-DRG, wie MDO und Dwyer.

**Bitte prüfen:** offen oder perkutan als Standard, Zahl und Art der Schrauben, Keilgröße als Leerstelle, ob ihr die Exostose zusätzlich abtragt.

**Quellen (nach Angaben aus PubMed):** Black 2023, systematische Übersicht, 247 Füße, Pseudarthrose 1,2 Prozent, [10.1177/19386400231162411](https://doi.org/10.1177/19386400231162411). Bakaes 2024, perkutan gegen offen, [10.1177/24730114241241320](https://doi.org/10.1177/24730114241241320). Nordio 2020, perkutane Technik, 26 Patienten, [10.1016/j.fas.2019.10.011](https://doi.org/10.1016/j.fas.2019.10.011). Toepfer und Waizy 2025, perkutane Calcaneusosteotomien, [10.1016/j.fcl.2024.11.003](https://doi.org/10.1016/j.fcl.2024.11.003).

---

## 2. MICA

Liegt vollständig vor in `vorschlag-mica.md`: Brieffelder, vier Textbausteine, Kodes, Quellen. Offen sind dort sieben Punkte zu eurer Technik.

---

## 3. Charcot-Rekonstruktion mit Fusionsbolzen

**Brief, bei Diabetisches Fußsyndrom**

| Feld | Vorschlag |
|---|---|
| Knopf | Charcot-Rekonstruktion |
| Empfehlungszeile | Korrekturarthrodese des Mittelfußes bei Charcot-Arthropathie mit intramedullärer Stabilisierung, ggf. zusätzliche Plattenosteosynthese, ggf. Achillessehnenverlängerung, befundbezogenes Vorgehen |
| im Satz | eine Korrekturarthrodese des Mittelfußes mit intramedullärer Stabilisierung der medialen Fußsäule |
| Risiken | Infektion, Wundheilungsstörung, Pseudarthrose, Implantatversagen oder -lockerung, Korrekturverlust, erneute Ulzeration, Folgeeingriffe bis zur Amputation, Thrombose |

**OP-Bericht:** Knopf „Charcot-Rekonstruktion“ mit den Schaltern „+ lateraler Bolzen“, „+ winkelstabile Platte“, „+ Achillessehnenverlängerung“, „+ Spongiosa“.

**Text `charcot_bolzen`**

> Mediale Längsinzision über der medialen Fußsäule vom Talushals bis zur Basis des Metatarsale I. Schichtweise Präparation unter Schonung der Sehne des Musculus tibialis anterior und des Musculus tibialis posterior. Darstellung der zusammengebrochenen Gelenke der medialen Säule, ausgeprägte Destruktion mit Fragmentierung und Synovialitis. Débridement, Entnahme von Gewebeproben für Mikrobiologie und Histologie. Entknorpelung der beteiligten Gelenkflächen, Resektion eines plantar und medial basierten Keils am Scheitel der Deformität bis in gut durchbluteten, tragfähigen Knochen. Schachbrettartiges Eröffnen der Flächen, Setzen multipler Anbohrungen unter Wasserkühlung. Reposition des Vorfußes auf den Rückfuß, Wiederherstellung der Talus-Metatarsale-I-Achse seitlich und ap, temporäre Transfixation mit K-Drähten unter BV-Kontrolle. Stichinzision plantar über dem Köpfchen des Metatarsale I, Einbringen des Führungsdrahtes retrograd durch das Metatarsale I, das Os cuneiforme mediale und das Os naviculare in den Taluskörper, Lagekontrolle in zwei Ebenen. Aufbohren, Längenmessung und Einbringen des intramedullären Fusionsbolzens, der Bolzenkopf liegt versenkt im Köpfchen.

**Text `charcot_lateral`** (Schalter)

> Zusätzliche Stabilisierung der lateralen Säule. Stichinzision über dem Köpfchen des Metatarsale IV, Führungsdraht retrograd durch das Os cuboideum in den Calcaneus, Lagekontrolle, Aufbohren und Einbringen eines zweiten Bolzens entsprechend Längenmessung.

**Text `charcot_platte`** (Schalter)

> Zusätzliche Abstützung der medialen Säule mit einer winkelstabilen Platte, plantar-medial angelegt, Besetzen mit winkelstabilen Schrauben proximal und distal der Arthrodese.

**Text `charcot_asv`** (Schalter)

> Perkutane Achillessehnenverlängerung in Dreifach-Hemisektion, danach Dorsalextension im oberen Sprunggelenk über die Neutralstellung möglich.

**Text `charcot_ende`**

> Abschlusskontrolle in 4 Ebenen (Fuß ap, seitlich, OSG ap und Rückfuß axial): plantigrade Einstellung, wiederhergestellte Fußachsen, korrekte Lage der Implantate.

**Wichtiger Befund der Literatur.** Eine Serie (Eschler 2014, sieben Patienten) kommt zu dem Schluss, dass der Bolzen allein an der medialen Säule für die knöcherne Heilung nicht ausreicht; sechs von sieben Patienten wurden revidiert. Die OP-Lehre derselben Arbeitsgruppe (Mittlmeier 2015) empfiehlt die Kombination aus intramedullärem und extramedullärem Implantat und bei höherer Instabilität den Einschluss des Rückfußes. Deshalb die Schalter für Platte und lateralen Bolzen. Ob die Platte voreingestellt an sein soll, entscheidest du.

**Kodes und Abrechnung.** Offen. Die Arthrodese zählt nach Gelenken (Talonavikular 5-808.80, Tarsometatarsal und Fußwurzel 5-808.a4 bis a8), dazu Osteosynthese, Keilresektion und gegebenenfalls Spongiosa. Die Charcot-Fälle stehen in eurer Top-15-Liste 2026; am sichersten übernehmen wir Kodes und DRG aus zwei oder drei abgerechneten Fällen.

**Bitte prüfen:** Zugang und Reihenfolge, Bolzen retrograd oder antegrad, Standard mit oder ohne Platte, Hersteller wird im Text nicht genannt.

**Quellen (nach Angaben aus PubMed):** Mittlmeier 2015, OP-Technik, [10.1007/s00064-014-0338-8](https://doi.org/10.1007/s00064-014-0338-8). Eschler 2014, [10.1016/j.injury.2013.10.037](https://doi.org/10.1016/j.injury.2013.10.037). Wukich 2022, systematische Übersicht intramedulläre Fixation, [10.1053/j.jfas.2022.04.009](https://doi.org/10.1053/j.jfas.2022.04.009). Chinnaswamy 2026, [10.1186/s13018-026-07144-0](https://doi.org/10.1186/s13018-026-07144-0).

---

## 4. Hintere Arthroskopie mit Resektion des Os trigonum

**Brief:** braucht die neue Diagnose „Hinteres Impingement / Os trigonum“.

| Feld | Vorschlag |
|---|---|
| Knopf | Hintere ASK (Os trigonum) |
| Empfehlungszeile | Hintere Arthroskopie des Rückfußes mit Resektion des Os trigonum, ggf. Tenolyse der Sehne des Musculus flexor hallucis longus |
| im Satz | eine Arthroskopie des Rückfußes über zwei hintere Zugänge mit Entfernung des Os trigonum |
| Risiken | Infektion, Nerven-/Gefäßverletzung (N. suralis, N. tibialis), Sehnenverletzung, verbleibende Beschwerden, Thrombose |

**OP-Bericht:** Knopf im Abschnitt Sprunggelenk, Schalter „+ FHL-Tenolyse“. Lagerung über den vorhandenen Schalter „Bauchlage“.

**Text `ask_hinten_trigonum`**

> Einzeichnen der Landmarken: Achillessehne, Außen- und Innenknöchelspitze. Posterolaterales Portal unmittelbar lateral der Achillessehne in Höhe der Außenknöchelspitze, Stichinzision nur der Haut, stumpfes Spreizen in Richtung des ersten Zwischenzehenraumes bis auf den Knochen. Einführen der Optik. Posteromediales Portal in gleicher Höhe medial der Achillessehne, stumpfes Eingehen im rechten Winkel zur Optik, Vorschieben des Instruments am Schaft der Optik entlang. Mit dem Shaver Entfernen des Fettgewebes hinter dem Subtalargelenk, die Öffnung des Shavers zeigt dabei nach lateral. Darstellen des Processus posterior tali und der Sehne des Musculus flexor hallucis longus als mediale Begrenzung; medial der Sehne wird nicht gearbeitet. Es zeigt sich ein großes Os trigonum mit Reizung der umgebenden Weichteile. Lösen des Os trigonum vom Ligamentum talofibulare posterius, vom Retinaculum der FHL-Sehne und aus der Synchondrose, Entfernen in toto. Glätten der Resektionsfläche mit der Fräse. Dynamische Kontrolle in maximaler Plantarflexion: kein knöchernes Impingement mehr. Spülung, Hautnaht der Portale.

**Text `ask_hinten_fhl`** (Schalter)

> Die Sehne des Musculus flexor hallucis longus zeigt eine Einengung im Sehnenfach mit Tenosynovialitis. Spalten des Retinaculums nach distal unter Sicht, Tenosynovektomie. Bei Bewegung der Großzehe gleitet die Sehne frei.

**Kodes und Abrechnung.** 5-782.bs (partielle Resektion, endoskopisch, Talus). Nach unserem Regelwerk Hybrid-DRG I20N, 1.864,72 € ohne und 2.434,22 € mit Übernachtung, stationär I20E. Das deckt sich mit der Liste, die du am 29.12. hochgeladen hast. Der Kode für die Tenolyse ist offen.

**Bitte prüfen:** Resektion in toto oder mit der Fräse, FHL-Tenolyse als Schalter oder fest.

**Quellen (nach Angaben aus PubMed):** van Dijk 2006, Technik der Zwei-Portal-Rückfußendoskopie, [10.1016/j.fcl.2006.03.002](https://doi.org/10.1016/j.fcl.2006.03.002). Anastasio 2024, systematische Übersicht, Komplikationen 5,0 Prozent, [10.1177/03635465231198425](https://doi.org/10.1177/03635465231198425).

---

## 5. Plantare Fasziotomie, offen und endoskopisch

**Offen.** Im Brief vorhanden. Der OP-Text `fasziotomie_offen` liegt in den Daten, ist aber im OP-Bericht nicht angeschlossen. Vorschlag: Knopf „Plantare Fasziotomie“ im Abschnitt Rückfuß, der den vorhandenen Text einfügt. Keine Textänderung.

**Endoskopisch, Brief bei Plantarfasciitis**

| Feld | Vorschlag |
|---|---|
| Knopf | Endoskopische plantare Fasziotomie |
| Empfehlungszeile | endoskopische plantare Fasziotomie |
| im Satz | eine endoskopische partielle Durchtrennung der chronisch entzündeten Plantarfaszie |
| Risiken | Infektion, Nerven-/Gefäßverletzung (R. calcaneus N. tibialis), Rezidiv, Schwächung des Längsgewölbes, Schmerzen am äußeren Fußrand, Thrombose |

**OP-Bericht:** Schalter „endoskopisch“ am Knopf „Plantare Fasziotomie“.

**Text `fasziotomie_endo`**

> Stichinzision medial an der Ferse in Höhe des Vorderrandes des Tuber calcanei, plantar des Musculus abductor hallucis. Stumpfes Spreizen bis auf die Plantarfaszie, Schaffen eines Arbeitsraumes plantar der Faszie mit dem stumpfen Trokar, Vorschieben quer zum lateralen Fußrand und laterale Gegeninzision. Einführen der Optik, Darstellen der Plantarfaszie in ganzer Breite. Die Faszie zeigt sich am Ansatz verdickt und derb. Unter Sicht quere Durchtrennung der medialen zwei Drittel der Plantarfaszie mit dem Hakenmesser, bis die Muskulatur des Musculus flexor digitorum brevis sichtbar wird. Das laterale Drittel bleibt zur Erhaltung der Stabilität des Längsgewölbes erhalten. Klinische Prüfung durch Dorsalextension der Großzehe, deutlich reduzierte Spannung. Spülung, Hautnaht der Zugänge.

**Kodes und Abrechnung.** Offen 5-851.5a wie bisher, kein Hybrid, in der App I59Z. Für die endoskopische Durchtrennung kenne ich keinen eigenen Kode aus unseren Daten. In Frage kommen 5-851.5a wie offen oder 5-851.xa „Sonstige“; der zweite führt nach unserem Regelwerk in I20S. Das muss ein Kodierer oder der Grouper klären.

**Bitte prüfen:** ein Portal oder zwei, Anteil der durchtrennten Faszie.

**Quellen (nach Angaben aus PubMed):** Ward 2025, systematische Übersicht endoskopisch, Komplikationen 8,9 Prozent, [10.1177/19386400221129167](https://doi.org/10.1177/19386400221129167). Nayar 2023, Netzwerk-Metaanalyse der operativen Verfahren, [10.1007/s00402-022-04739-0](https://doi.org/10.1007/s00402-022-04739-0).

---

## 6. SPLATT beim Cavovarus, als Schalter

**OP-Bericht:** neuer Schalter „+ SPLATT“ bei der Dwyer-Osteotomie, neben Steindler, Elevation MT I, Jones und Peronealsehnentransfer. Im Brief stehen diese Zusätze bisher nicht; dort ändert sich nichts.

**Text `dwyer_splatt`**

> Inzision über dem Ansatz der Tibialis-anterior-Sehne am Os cuneiforme mediale. Darstellen der Sehne, Längsspaltung in zwei Hälften, Ablösen der lateralen Hälfte am Ansatz und Armieren mit einer Durchflechtungsnaht. Zweite Inzision ventral am distalen Unterschenkel proximal des Retinaculum extensorum, Darstellen der Sehne, Durchziehen der abgelösten Hälfte nach proximal und Fortführen der Spaltung bis an den Muskel-Sehnen-Übergang. Dritte Inzision über dem Os cuboideum. Subkutanes Durchziehen der lateralen Sehnenhälfte unter dem Retinaculum zum Os cuboideum. Bohrkanal im Os cuboideum, Einziehen der Sehne mit dem Shuttlefaden, Einstellen der Vorspannung in Neutralstellung des Fußes und Fixation mit einer Tenodeseschraube. Stabile Fixation, ausgeglichener Zug beider Sehnenanteile, der Fuß steht in Neutralstellung ohne Supination.

**Kodes und Abrechnung.** 5-854.2b (Transposition, Fußwurzel). Die Dwyer-Osteotomie bleibt stationär in der I20C. Der Kode ist eine Kontextprozedur der Hybrid-Kette; das spielt hier keine Rolle, weil die Dwyer-Osteotomie keine Hybrid-DRG hat. Die App empfiehlt den Schalter nicht, sie bietet ihn nur an.

**Bitte prüfen:** Fixation am Os cuboideum mit Tenodeseschraube oder an die Peroneus-brevis-Sehne.

**Einordnung (nach Angaben aus PubMed):** Belegt ist der Transfer vor allem beim spastischen Klumpfuß des Kindes (Hochstetter-Owen 2023, [10.1302/2633-1462.45.BJO-2023-0005.R1](https://doi.org/10.1302/2633-1462.45.BJO-2023-0005.R1)). Für den Cavovarus des Erwachsenen habe ich keine Übersichtsarbeit gefunden; allgemeine Übersicht zu Sehnentransfers am Fuß: Cantarelli Rodrigues 2025, [10.1148/rg.240117](https://doi.org/10.1148/rg.240117).

---

## 7. Arthroskopische OSG-Arthrodese

**Brief, bei OSG-Arthrose**

| Feld | Vorschlag |
|---|---|
| Knopf | OSG-Arthrodese arthroskopisch |
| Empfehlungszeile | Arthroskopische OSG-Arthrodese (=Versteifung) mit Schraubenosteosynthese |
| im Satz | eine arthroskopische Versteifung des oberen Sprunggelenkes |
| Risiken | Infektion, Pseudarthrose, Anschlussarthrose, Materialversagen, Nerven-/Gefäßverletzung, Umstieg auf ein offenes Verfahren, Thrombose |

**OP-Bericht:** Schalter „arthroskopisch“ am Knopf „Arthrodese OSG“. Der Text der offenen Arthrodese wird dort dynamisch im Code gebaut; der neue Text käme als eigener Baustein.

**Text `arthrodese_osg_ask`**

> Anlage des anteromedialen Portals medial der Tibialis-anterior-Sehne, Auffüllen des Gelenkes, Einführen der Optik. Anlage des anterolateralen Portals unter Sicht und Diaphanoskopie unter Schonung des Nervus peroneus superficialis. Diagnostischer Rundgang: fortgeschrittene Arthrose mit großflächigem Knorpelverlust an Tibia und Talus, Synovialitis. Partielle Synovektomie, Abtragen der ventralen Osteophyten. Vollständige Entknorpelung der Gelenkflächen von Tibia und Talus einschließlich der medialen und lateralen Gelenkrinne mit Kürette, Shaver und Fräse bis in den blutenden subchondralen Knochen, die Kontur der Gelenkflächen bleibt erhalten. Anfrischen mit multiplen Anbohrungen. Ausspülen des Abriebs. Einstellen des Fußes in Neutralstellung, leichtem Rückfußvalgus und Außenrotation entsprechend der Gegenseite. Unter BV-Kontrolle perkutanes Vorlegen der Führungsdrähte von der distalen Tibia in den Talus, Lagekontrolle in zwei Ebenen. Stichinzisionen, Überbohren und Osteosynthese mit ___ kanülierten Kompressionsschrauben entsprechend Längenmessung, gute Kompression. Abschlusskontrolle in 4 Ebenen, korrekte Stellung, korrekte Implantatlage, das Subtalargelenk ist frei.

**Kodes und Abrechnung.** In der App für die offene Arthrodese: 5-808.70 und 5-93b.0, mit Spongiosa I13D, ohne Spongiosa I13E. Arthroskopisch ohne Spongiosa wäre das die I13E. Ob die arthroskopische Arthrodese einen eigenen Kode hat, ist offen.

**Bitte prüfen:** Zahl und Lage der Schrauben, Fibula belassen oder nicht.

**Quellen (nach Angaben aus PubMed):** Leucht und Veljkovic 2022, Technik, [10.1016/j.fcl.2021.11.008](https://doi.org/10.1016/j.fcl.2021.11.008). Lorente 2023, Metaanalyse arthroskopisch gegen offen: Fusionsrate nicht signifikant verschieden, kürzerer Aufenthalt und weniger Komplikationen arthroskopisch, [10.3390/jcm12103574](https://doi.org/10.3390/jcm12103574).

---

## 8. Morbus Köhler II

**Zur Bezeichnung.** Einen Eingriff nach „Uhthoff“ beim Morbus Köhler habe ich in PubMed nicht gefunden. Die Suche nach dem Autor Uhthoff ergibt am Fuß nur Arbeiten zum Klumpfuß. Der Entwurf unten beschreibt deshalb die in der Literatur geführte gelenkerhaltende Operation, die dorsalextendierende Keilosteotomie des Metatarsaleköpfchens (Gauthier). Meinst du ein anderes Verfahren, ersetze ich den Abschnitt.

**Brief:** braucht die neue Diagnose „Morbus Köhler II (Freiberg)“.

| Feld | Vorschlag |
|---|---|
| Knopf | Osteotomie MT-Köpfchen (Köhler II) |
| Empfehlungszeile | Gelenkdébridement und dorsalextendierende Keilosteotomie des Metatarsaleköpfchens |
| im Satz | ein Gelenkdébridement mit einer aufrichtenden Keilosteotomie des Mittelfußköpfchens |
| Risiken | Infektion, Wundheilungsstörung, Pseudarthrose, Bewegungseinschränkung, Transfermetatarsalgie, Fortschreiten der Arthrose, Nervenreizung, Thrombose |

**Text `koehler2_osteotomie`**

> Dorsale Längsinzision über dem Grundgelenk der betroffenen Zehe, Darstellen und Weghalten der Strecksehnen, Längsarthrotomie. Synovektomie, Entfernen freier Gelenkkörper und der dorsalen Osteophyten. Der dorsale Anteil des Köpfchens ist eingebrochen und nekrotisch, der plantare Knorpel ist erhalten. Dorsalbasige Keilosteotomie am Übergang von Köpfchen und Hals mit der oszillierenden Säge unter Wasserkühlung, Entnahme des Keils mit dem nekrotischen Areal, die plantare Kortikalis bleibt als Scharnier erhalten. Schließen der Osteotomie, damit dreht der erhaltene plantare Knorpel in die Belastungszone. Osteosynthese mit einer Schraube von dorsal proximal nach plantar distal, stabile Fixation. Prüfung der Beweglichkeit, freie Dorsalextension im Grundgelenk. Kapselnaht.

**Kodes und Abrechnung.** 5-788.52 (Osteotomie, ein Metatarsale II bis V) mit 5-93b.0: nach unserem Regelwerk I20Q, 1.241,18 € ohne Übernachtung. Ohne Osteosynthesekode I20R. Der zusätzliche Kode für das Gelenkdébridement (5-800.3q) ändert daran nichts.

**Quellen (nach Angaben aus PubMed):** Tham 2026, Metaanalyse osteochondrale Transplantation gegen dorsalextendierende Keilosteotomie, [10.1016/j.fas.2025.12.008](https://doi.org/10.1016/j.fas.2025.12.008).

---

## 9. Chopart-Amputation beim diabetischen Fuß

**Bestand.** Die Höhe „Rückfuß, mediotarsal (Chopart)“ gibt es schon als Zusatz zum Débridement: Kode 5-865.4, DRG F27A, im Brief „mit mediotarsaler Amputation“. Der OP-Bericht fügt dafür den allgemeinen Text zur Teilamputation ein, der zu einer Absetzung am Metatarsale passt und nicht zur Chopart-Linie.

**Vorschlag:** eigener Text für diese Höhe und zwei Schalter für die Sehnenbalancierung. Am Brief und an der Abrechnung ändert sich nichts.

**Text `df_chopart`**

> Fischmaulförmige Inzision mit langem plantarem Lappen, die dorsale Inzision liegt in Höhe der Chopart-Gelenklinie. Durchtrennen der Strecksehnen, die Sehne des Musculus tibialis anterior wird lang abgesetzt und angeschlungen. Unterbindung der Arteria dorsalis pedis, Kürzen der Nerven unter Zug. Eröffnen des Talonavikular- und des Kalkaneokuboidgelenkes von dorsal, Exartikulation unter schrittweisem Ablösen des plantaren Lappens vom Knochen. Abrunden der vorspringenden Kanten am Processus anterior calcanei und am Taluskopf. Die Weichteile der Absetzungsebene sind gut durchblutet. Resektat zur Histologie, Proben aus der Absetzungsebene zur Mikrobiologie. Ausgiebige Spülung, Blutstillung. Der plantare Lappen lässt sich spannungsfrei nach dorsal adaptieren.

**Text `df_chopart_ta`** (Schalter „+ Refixation Tibialis anterior“)

> Zur Vermeidung der Spitzfußstellung transossäre Refixation der Sehne des Musculus tibialis anterior am Talushals unter Vorspannung in Neutralstellung des Stumpfes.

**Text `df_chopart_as`** (Schalter „+ Achillessehnentenotomie“)

> Perkutane Tenotomie der Achillessehne, danach Dorsalextension des Stumpfes über die Neutralstellung möglich.

**Kodes.** 5-865.4 wie bisher. Die Kodes für Sehnenrefixation und Tenotomie sind offen.

**Einordnung (nach Angaben aus PubMed):** Wundheilungsstörungen nach klassischer Chopart-Amputation 46 Prozent, nach modifizierter 28 Prozent, nach Lisfranc 20 Prozent (van der Wal 2023, [10.1097/MD.0000000000033188](https://doi.org/10.1097/MD.0000000000033188)). Zum Nutzen der Sehnenbalancierung lässt die Datenlage keine Aussage zu (Schade und Roukis 2010, [10.1177/1938640010379635](https://doi.org/10.1177/1938640010379635)).

**Bitte prüfen:** Knorpel am Stumpf belassen oder abtragen, Balancierung als Schalter oder fest.

---

## Was nach der Freigabe folgt

1. Texte einzeln von dir korrigiert oder bestätigt.
2. Kodes klären: Zadek, Charcot, endoskopische Fasziotomie, arthroskopische Arthrodese, Tenolyse und Sehnenkodes bei Chopart.
3. Diagnose-Entwürfe für hinteres Impingement und Morbus Köhler II.
4. Ein Auftrag an die Code-Sitzung je Abschnitt des OP-Berichts, dazu das Datenpaket über die Bauketten.
5. Gegenprobe mit allen Matrizen.

---

## Nachtrag 30.12.2026

Nach deiner Rückmeldung vom 30.12.2026:

- Abschnitt 8: Das Verfahren heißt Gauthier-Osteotomie. Kodierung, Schraube und Steuerung wie bei der Weil-Osteotomie. Die neue Diagnose im Brief heißt „Morbus Köhler II“.
- Abschnitt 4: Die neue Diagnose im Brief heißt „Os trigonum“.

Die Abschnitte 4 (Brieffelder) und 8 sind ersetzt durch `vorschlag-diagnosen-koehler-trigonum.md`. Die OP-Texte `ask_hinten_trigonum` und `ask_hinten_fhl` aus Abschnitt 4 gelten weiter.

- Abschnitte 1 (Zadek) und 3 (Charcot) sind nach deinen Vorgaben vom 30.12.2026 ersetzt durch `vorschlag-neue-eingriffe-2.md`. Abschnitt 4 ist dort um die Bauchlage ergänzt.
