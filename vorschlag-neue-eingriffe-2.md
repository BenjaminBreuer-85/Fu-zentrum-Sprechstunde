# Vorschlag neue Eingriffe, Fassung 2: Zadek, Charcot, hintere Arthroskopie

Stand 30.12.2026. Ersetzt die Abschnitte 1 und 3 in `vorschlag-neue-eingriffe-1.md` und ergänzt Abschnitt 4.
Dies ist ein Vorschlag. Geändert ist nichts, weder in der App noch in den Daten.

## Deine Vorgaben vom 30.12.2026

- Zadek: Kode 5-781.3t, Standard offen, zwei Schrauben, Keilgröße „nach präoperativer Messung“, Exostose zusätzlich als Schalter.
- Charcot mit Fusionsbolzen: Arthrodese des unteren Sprunggelenkes und der medialen Säule, Kodierung wie Triple-Arthrodese und TMT-I-Arthrodese, Zugang medial, Keilresektion nach präoperativer Messung, Standard mit Platte.
- Hintere Arthroskopie: Bauchlage.
- Nachtrag vom selben Tag: Der Fusionsbolzen-Eingriff umfasst alle Gelenke des unteren Sprunggelenkes, das Naviculocuneiforme-Gelenk und das TMT-I-Gelenk. Das Kalkaneokuboidgelenk wird über eine laterale Inzision versorgt.

---

## 1. Zadek-Osteotomie

**Brief, bei Haglund / Achillodynie** (unverändert gegenüber Fassung 1)

| Feld | Wortlaut |
|---|---|
| Knopf | Zadek-Osteotomie |
| Empfehlungszeile | Zadek-Osteotomie (dorsal schließende Calcaneusosteotomie) |
| im Satz | eine dorsal schließende Keilosteotomie des Fersenbeins (Zadek-Osteotomie) |
| Risiken | Infektion, Wundheilungsstörung, Pseudarthrose, Nervenverletzung (N. suralis), störendes Implantat, verbleibende Beschwerden, Thrombose |

**OP-Bericht:** Knopf „Zadek“ im Abschnitt Rückfuß. Standard ist der offene Text. Schalter „+ Exostosenabtragung“ und „perkutan“.

**Text `zadek_offen`** (Standard)

> Schrägverlaufende Hautinzision im Bereich des Fersenbeins lateral, hinter der Peronealsehnenloge. Präparation bis auf das Periost unter Schonung des Nervus suralis. Radiologisches Festlegen der Osteotomieebenen zwischen dem Ansatz der Achillessehne und der hinteren Gelenkfacette, die Keilspitze liegt an der plantaren Kortikalis. Einbringen zweier Hohmann-Hebel zum Schutz der Achillessehne und der plantaren Strukturen. Mit der oszillierenden Säge unter Wasserkühlung Entnahme eines dorsalbasigen Keils, Keilgröße nach präoperativer Messung, die plantare Kortikalis bleibt als Scharnier erhalten. Schließen der Osteotomie durch Dorsalextension des Fußes. Fixation mit 2 {IMPL:schraube_hcs_7_0} unter BV-Kontrolle lateral und axial, radiologisch und klinisch zeigt sich eine korrekte Lage der Schrauben und eine geschlossene Osteotomie. Glättung der Knochenkante.

**Text `zadek_exostose`** (Schalter „+ Exostosenabtragung“, wird angehängt)

> Zusätzlich Inzision am medialen Rand des Achillessehnenansatzes, stumpfes Spalten des Gewebes, subtile Präparation unter Schutz des Achillessehnenansatzes. Einsetzen eines Hakens und vorsichtige Abtragung der Exostose am Tuber calcanei. Nach Abtragung palpatorische und visuelle Prüfung, ausgiebige Spülung, Glättung von Kanten bis ein abgerundeter Calcaneus imponiert. Naht der Sehnenscheide.

Der Wortlaut folgt dem vorhandenen Text der Calcaneoplastie.

**Text `zadek_perkutan`** (Schalter „perkutan“, ersetzt den Standardtext)

> Unter BV seitlich Festlegen des Osteotomiekeils am Tuber calcanei zwischen dem Ansatz der Achillessehne und der hinteren Gelenkfacette, die Keilspitze liegt an der plantaren Kortikalis. Stichinzision lateral am Fersenbein, stumpfes Spreizen bis auf den Knochen unter Schonung des Nervus suralis. Mit der perkutanen Fräse dorsalbasige Keilosteotomie unter BV-Kontrolle und dauerhafter Wasserkühlung, Keilgröße nach präoperativer Messung, die plantare Kortikalis bleibt als Scharnier erhalten. Ausspülen des Fräsmehls. Schließen der Osteotomie durch Dorsalextension des Fußes. Fixation mit 2 {IMPL:schraube_hcs_7_0} über Stichinzisionen an der Ferse unter BV-Kontrolle lateral und axial, geschlossene Osteotomie, korrekte Lage der Schrauben.

**Kodes**

| Fall | Kodes |
|---|---|
| Zadek | 5-781.3t, 5-93b.0 |
| mit Exostosenabtragung | zusätzlich 5-782.at und 5-855.39, wie bei der Calcaneoplastie |

**Abrechnung nach unserer Regelauswertung 2027, nicht am Grouper geprüft**

| Fall | Ergebnis |
|---|---|
| Zadek allein | kein Hybrid-Fall. 5-781.3t steht nicht auf der Positivliste der Hybrid-Kette I20. Stationäre DRG offen; MDO und Dwyer führt die App mit I20C. |
| Zadek mit Exostosenabtragung | Hybrid-DRG I20N, 1.864,72 € ohne und 2.434,22 € mit Übernachtung. 5-782.at steht auf der Positivliste; zusammen mit 5-781.3t ergibt die Auswertung den Zweig I20E und die Stufe I20N. |

Der Schalter „+ Exostosenabtragung“ ändert also nach unserem Stand die Abrechnungsart. Das gehört in die Webgrouper-Stichprobe im Januar, bevor die App einen Betrag anzeigt. Kodiert wird, was durchgeführt und im Bericht beschrieben ist.

**Bitte prüfen:** Schraubentyp (übernommen ist die 7,0er Schraube der MDO), Zugang für die Exostose (medial wie bei der Calcaneoplastie oder über die laterale Inzision).

**Quellen (nach Angaben aus PubMed):** Black 2023, systematische Übersicht, 247 Füße, Pseudarthrose 1,2 Prozent, [10.1177/19386400231162411](https://doi.org/10.1177/19386400231162411). Bakaes 2024, perkutan gegen offen, [10.1177/24730114241241320](https://doi.org/10.1177/24730114241241320). Nordio 2020, perkutane Technik, [10.1016/j.fas.2019.10.011](https://doi.org/10.1016/j.fas.2019.10.011).

---

## 3. Charcot-Rekonstruktion mit Fusionsbolzen

**Brief, bei Diabetisches Fußsyndrom**

| Feld | Wortlaut |
|---|---|
| Knopf | Charcot-Rekonstruktion |
| Empfehlungszeile | Korrekturarthrodese des unteren Sprunggelenkes (Subtalar-, Talonavikular- und Kalkaneokuboidgelenk) und der medialen Fußsäule (Naviculocuneiforme- und TMT-I-Gelenk) bei Charcot-Arthropathie mit intramedullärem Fusionsbolzen und winkelstabiler Platte, ggf. Achillessehnenverlängerung |
| im Satz | eine Korrekturarthrodese des unteren Sprunggelenkes und der medialen Fußsäule mit intramedullärem Fusionsbolzen und Platte |
| Risiken | Infektion, Wundheilungsstörung, Pseudarthrose, Implantatversagen oder -lockerung, Korrekturverlust, erneute Ulzeration, Folgeeingriffe bis zur Amputation, Thrombose |

**OP-Bericht:** Knopf „Charcot-Rekonstruktion“. Zwei Zugänge: medial und lateral über dem Kalkaneokuboidgelenk. Die Platte steht im Standardtext. Schalter „+ lateraler Bolzen“ und „+ Achillessehnenverlängerung“.

**Text `charcot_bolzen`** (Standard, mit Platte)

> Korrekturarthrodese des unteren Sprunggelenkes (Subtalar-, Talonavikular- und Kalkaneokuboidgelenk) und der medialen Fußsäule (Naviculocuneiforme- und TMT-I-Gelenk) bei Charcot-Arthropathie.
> Medialer Zugang: Längsinzision von unterhalb der Innenknöchelspitze über das Talonavikulargelenk bis zur Basis des Metatarsale I. Schichtweise Präparation unter Schonung der Tibialis-posterior-Sehne, der Tibialis-anterior-Sehne und des neurovaskulären Bündels. Darstellung der zusammengebrochenen Gelenke der medialen Säule, ausgeprägte Destruktion mit Fragmentierung und Synovialitis. Débridement, Entnahme von Gewebeproben für Mikrobiologie und Histologie.
> Darstellung des Subtalargelenkes über den medialen Zugang oberhalb des Sustentaculum tali, Entknorpelung mit Meißel, scharfem Löffel und Kürette. Eröffnung und Entknorpelung des Talonavikulargelenkes. Entknorpelung des Naviculocuneiforme-Gelenkes und des TMT-I-Gelenkes. Resektion eines plantar und medial basierten Keils am Scheitel der Deformität nach präoperativer Messung bis in gut durchbluteten, tragfähigen Knochen. Setzen multipler Anbohrungen unter Wasserkühlung.
> Lateraler Zugang: Längsinzision über dem Kalkaneokuboidgelenk. Stumpfe Präparation unter Schutz der Peronealsehnen und Schonung des Nervus suralis, Entfernung der Kapsel vom Kalkaneokuboidgelenk und Entknorpelung mit Meißel, scharfem Löffel und Kürette, multiple Anbohrungen. Sicherstellung der kompletten Entknorpelung aller fünf Gelenke. Spülung.
> Über einen separaten Zugang am vorderen Beckenkamm Entnahme eines autologen kortikospongiösen Beckenkammspans, schichtweiser Verschluss der Entnahmestelle. Einbringen des zubereiteten Beckenkammspans in die Arthrodesezonen.
> Reposition des Vorfußes auf den Rückfuß, Wiederherstellung der Talus-Metatarsale-I-Achse seitlich und ap, Einstellung des Rückfußes, temporäre Transfixation mittels K-Drähten und BV-Kontrolle.
> Fixierung: Stichinzision plantar über dem Köpfchen des Metatarsale I, Einbringen des Führungsdrahtes retrograd durch das Metatarsale I, das Os cuneiforme mediale und das Os naviculare in den Taluskörper, Lagekontrolle in zwei Ebenen. Aufbohren, Längenmessung und Einbringen des intramedullären Fusionsbolzens, der Bolzenkopf liegt versenkt im Köpfchen. Je eine 7,0er {IMPL:schraube_hcs_7_0} für das Subtalargelenk von der Ferse in den Taluskörper und für das Kalkaneokuboidgelenk. Anlage einer winkelstabilen Platte plantar-medial über der medialen Säule, Retention mittels K-Drähten, sukzessives Besetzen der winkelstabilen Schrauben proximal und distal der Arthrodese nach entsprechender Messung unter BV-Kontrolle.
> Abschlusskontrolle in 4 Ebenen (Fuß ap, seitlich, OSG ap und Rückfuß axial): plantigrade Einstellung, wiederhergestellte Fußachsen, korrekte Lage der Implantate.

**Text `charcot_lateral`** (Schalter)

> Zusätzliche Stabilisierung der lateralen Säule. Stichinzision über dem Köpfchen des Metatarsale IV, Führungsdraht retrograd durch das Os cuboideum in den Calcaneus, Lagekontrolle, Aufbohren und Einbringen eines zweiten Bolzens entsprechend Längenmessung.

**Text `charcot_asv`** (Schalter)

> Perkutane Achillessehnenverlängerung in Dreifach-Hemisektion, danach Dorsalextension im oberen Sprunggelenk über die Neutralstellung möglich.

**Kodes, wie Triple-Arthrodese und TMT-I-Arthrodese**

| aus | Kodes |
|---|---|
| Triple-Arthrodese (Bestand) | 5-808.82, 5-93b.0, 5-784.1t, 5-783.2d |
| TMT-I-Arthrodese (Bestand) | 5-808.a4, 5-93b.e, 5-93b.0, 5-784.0u |
| Charcot-Rekonstruktion | 5-808.82, 5-808.a4, 5-93b.0, 5-93b.e, 5-784.1t, 5-783.2d, 5-784.0u |

**Abrechnung.** Kein Hybrid-Fall. Die App führt die Triple-Arthrodese mit I20B und die TMT-I-Arthrodese mit I20D. Für die Kombination ist I20B zu erwarten; das ist eine Erwartung, kein Grouper-Ergebnis. Offen bleibt, ob die Hauptdiagnose (Diabetes mit Charcot-Fuß) die Zuordnung ändert.

**Kodes und Gelenke.** 5-808.82 deckt die drei Gelenke des unteren Sprunggelenkes, 5-808.a4 das TMT-I-Gelenk. Das Naviculocuneiforme-Gelenk hat nach deiner Vorgabe (Kodierung wie Triple und TMT I) keinen eigenen Kode.

**Bitte prüfen**

1. Fixation von Subtalar- und Kalkaneokuboidgelenk: je eine 7,0er Schraube, wie im Triple-Text.
2. 5-784.1t und 5-783.2d gehören bei der Triple-Arthrodese zum Beckenkammspan. Der Satz dazu ist wörtlich aus dem Triple-Text übernommen. Ohne Beckenkammspan entfallen Satz und beide Kodes.
3. Lage der Platte: plantar-medial oder medial.

**Zur Literatur.** Mit der Platte als Standard folgt der Text der OP-Lehre von Mittlmeier 2015 (Kombination aus intramedullärem und extramedullärem Implantat, bei höherer Instabilität Einschluss des Rückfußes). Die Serie von Eschler 2014 mit dem Bolzen allein hatte sechs Revisionen bei sieben Patienten.

**Quellen (nach Angaben aus PubMed):** Mittlmeier 2015, [10.1007/s00064-014-0338-8](https://doi.org/10.1007/s00064-014-0338-8). Eschler 2014, [10.1016/j.injury.2013.10.037](https://doi.org/10.1016/j.injury.2013.10.037). Wukich 2022, [10.1053/j.jfas.2022.04.009](https://doi.org/10.1053/j.jfas.2022.04.009).

---

## 4. Hintere Arthroskopie mit Resektion des Os trigonum, Ergänzung

**Lagerung.** Wird der Knopf „Hintere ASK“ gewählt, stellt der OP-Bericht die Lagerung auf „Bauchlage“. Der Lagerungsschalter bleibt bedienbar. „Neu“ setzt ihn wie bisher auf Rückenlage.

Brieffelder und Diagnose stehen in `vorschlag-diagnosen-koehler-trigonum.md`, die OP-Texte in Fassung 1, Abschnitt 4. Beides bleibt unverändert.
