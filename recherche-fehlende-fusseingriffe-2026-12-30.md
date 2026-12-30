# Recherche: elektive Fußeingriffe, die in Brief und OP-Bericht noch fehlen

Stand 30.12.2026. Auftrag des Autors: „welche elektiven Fußeingriffe findest du, die aktuell noch nicht im Generator oder Sprechstundenbrief hinterlegt sind“. Es wurde nichts an den Apps geändert.

## Vorgehen

1. **Bestand gezählt.** Aus den Daten und dem Code der Clinic (`app.html` md5 b0a8734a, `opmethoden.json` 65158dc9, `diagnosen.json` fec338a7, `opsteuerung.json`, `optexte.json`) und aus Fußtrack (`infomaterial.json`, `phasen.json`, Stand 30.12.2026).
2. **Soll-Liste gebildet.** Systematisch nach Region, aus dem operativen Spektrum der Fuß- und Sprunggelenkchirurgie; für die neueren und die strittigen Verfahren mit PubMed-Suche (Übersichtsarbeiten ab 2018) belegt.
3. **Abgeglichen.** Jeder Kandidat per Stichwortsuche in Code und Daten geprüft.
4. **Eingeordnet.** Die Spalte „Einordnung“ ist meine Einschätzung der Häufigkeit, keine Zählung. Einzige harte Zahl: die Top-15-Liste eurer Abteilung 2026 (`top15-eingriffe-db-2026-10-27.md`).

Der Anforderungskatalog der D.A.F. für zertifizierte Zentren ließ sich nicht abrufen (gefunden wurde nur ein einseitiges Zertifikat ohne Eingriffsliste). Er wäre die beste Soll-Liste für ein ZFSmax und fehlt in diesem Abgleich.

## Bestand

**Sprechstundenbrief, Fuß:** 21 Diagnosen mit 58 Eingriffen. **OP-Bericht, Fuß:** Großzehe 6 Haupteingriffe mit Zusätzen, Kleinzehen 7 Eingriffe plus DMMO, Weil und Morton, Sprunggelenk 5 plus drei Prothesen, Rückfuß und Sehnen 19, Coalitio 2, Mittelfuß 5, diabetischer Fuß 2 mit Zusätzen, Metallentfernung. **Fußtrack:** 52 OP-Artikel, 48 Begleiter.

## Ergebnis in Kürze

- **Gruppe 1, sieben Eingriffe und zwei Sammelzeilen:** In Fußtrack oder im Brief vorhanden, aber nicht in allen drei Werkzeugen. Hier ist der Text oft schon da.
- **Gruppe 2, zwölf Eingriffe:** Fehlen in Brief und OP-Bericht ganz und kommen in einer Fußchirurgie regelmäßig vor. Darunter die Charcot-Rekonstruktion, die in eurer Top-15-Liste 2026 steht.
- **Gruppe 3, 23 Eingriffe:** Fehlen ganz, sind seltener oder speziell.
- Dazu drei Gruppen, die ich nur nenne: Kinderfuß, Tumor, Revisionen.

## Gruppe 1: vorhanden, aber nicht überall

| Eingriff | Brief | OP-Bericht | Fußtrack | Bemerkung |
|---|---|---|---|---|
| MICA (minimalinvasive Chevron-Akin-Osteotomie) | nein | nein | ja (Artikel und Begleiter) | Vorschlag liegt vor: `vorschlag-mica.md` |
| Moberg-Osteotomie | nein | nein | ja | in der Clinic nur als Hinweis „mit Moberg“ an der Begleiter-Variante der Cheilektomie |
| Akin-Osteotomie allein (Hallux valgus interphalangeus) | nein | nur als Zusatz „+ Akin“ | ja | |
| Schede-/McBride-Operation (Weichteileingriff) | nein | nein | ja | |
| Tarsaltunnel-Dekompression | nein | nein | ja | es fehlt auch die Diagnose im Brief |
| Teilprothese des Talus | nein | nein | ja | |
| Minimalinvasive Achillessehnennaht | nein | nein | ja | Clinic kennt nur die offene Naht |
| Strayer, Baumann (PMGR), offene plantare Fasziotomie, Youngswick, OATS, Bandplastik autolog | ja | nein | ja | sechs Eingriffe nur im Brief; für Strayer, Baumann und Fasziotomie liegen OP-Texte schon in den Daten |
| Hoffmann-Tillmann, subkapitale Osteotomie, AHL-Transfer, Zusätze zur Dwyer-Osteotomie (Steindler, Elevation MT I, Jones, Peronealsehnentransfer), Tenodese der Peronealsehnen | nein | ja (als Zusatz) | teils | nur im OP-Bericht |

## Gruppe 2: fehlt ganz, kommt regelmäßig vor

| Eingriff | Einordnung | Quelle (nach Angaben aus PubMed) |
|---|---|---|
| **Charcot-Rekonstruktion** (Korrekturarthrodese Mittel- und Rückfuß mit Bolzen, Platten oder Fixateur) | steht in eurer Top-15-Liste 2026; in der App nur der Befund „Charcot“ und der TTC-Nagel bei OSG-Arthrose | Chinnaswamy 2026, [10.1186/s13018-026-07144-0](https://doi.org/10.1186/s13018-026-07144-0); Wukich 2022, [10.1053/j.jfas.2022.04.009](https://doi.org/10.1053/j.jfas.2022.04.009) |
| **Zadek-Osteotomie** (dorsal schließende Calcaneusosteotomie bei Haglund und Ansatztendinopathie) | zunehmend, auch perkutan | Black 2023, [10.1177/19386400231162411](https://doi.org/10.1177/19386400231162411); Bakaes 2024, [10.1177/24730114241241320](https://doi.org/10.1177/24730114241241320) |
| **Schneiderballen (Bunionette):** Osteotomie des Metatarsale V, offen oder perkutan | häufig; es fehlt auch die Diagnose | Lewis 2024, [10.1177/24730114241263095](https://doi.org/10.1177/24730114241263095); Coll 2023, [10.1016/j.foot.2023.101982](https://doi.org/10.1016/j.foot.2023.101982) |
| **Naht der plantaren Platte** (Instabilität MTP II) | häufig als Zusatz zur Weil-Osteotomie; der OPS-Kode 5-788.70 steht schon in der Kodeliste | Baker 2022, [10.1053/j.jfas.2022.02.002](https://doi.org/10.1053/j.jfas.2022.02.002) |
| **Minimalinvasive Cheilektomie** | zunehmend | Fletcher 2024, [10.1016/j.fcl.2024.01.003](https://doi.org/10.1016/j.fcl.2024.01.003); Esser 2024, [10.5312/wjo.v15.i6.585](https://doi.org/10.5312/wjo.v15.i6.585) |
| **Hallux rigidus, gelenkerhaltend mit Ersatz:** Resektions- und Interpositionsarthroplastik (Keller-Brandes), Hemiprothese oder synthetisches Knorpelimplantat | gelegentlich; Arthrodese bleibt Standard | Artioli 2022, [10.1016/j.fas.2022.02.019](https://doi.org/10.1016/j.fas.2022.02.019); Anastasio 2024, [10.1016/j.fcl.2023.10.004](https://doi.org/10.1016/j.fcl.2023.10.004); Jeremic 2026, [10.1053/j.jfas.2026.03.003](https://doi.org/10.1053/j.jfas.2026.03.003) |
| **Hintere Arthroskopie des Rückfußes:** Os trigonum, hinteres Impingement, FHL-Tenolyse | regelmäßig, vor allem bei Sportlern | Anastasio 2024, [10.1177/03635465231198425](https://doi.org/10.1177/03635465231198425) |
| **Arthroskopische OSG-Arthrodese** | zunehmend; Clinic kennt nur die offene | Lorente 2023, [10.3390/jcm12103574](https://doi.org/10.3390/jcm12103574) |
| **Arthroskopischer Broström** | zunehmend; Clinic kennt offen, mit Internal Brace und „+ ASK vorher“ | Moorthy 2021, [10.1053/j.jfas.2020.10.001](https://doi.org/10.1053/j.jfas.2020.10.001) |
| **Endoskopische plantare Fasziotomie** | Alternative zur offenen, die im Brief steht | Ward 2025, [10.1177/19386400221129167](https://doi.org/10.1177/19386400221129167); Nayar 2023, [10.1007/s00402-022-04739-0](https://doi.org/10.1007/s00402-022-04739-0) |
| **Achillessehnenverlängerung** als eigener Eingriff (perkutan nach Hoke, Z-Plastik) | häufig, auch beim diabetischen Vorfußulkus; in der Clinic nur in einem Aufklärungssatz zur Prothese erwähnt | keine eigene Suche |
| **Tibialis-posterior-Transfer bei Fußheberschwäche** | regelmäßig in Zentren | Stevoska 2023, [10.1007/s00402-021-04162-x](https://doi.org/10.1007/s00402-021-04162-x) |

## Gruppe 3: fehlt ganz, seltener oder speziell

**Vorfuß**

| Eingriff | Quelle |
|---|---|
| Sesamoidektomie (tibial oder fibular) | Shimozono 2018, [10.1053/j.jfas.2018.03.044](https://doi.org/10.1053/j.jfas.2018.03.044) |
| Morbus Köhler II (Freiberg): Gelenkdébridement, dorsalextendierende Osteotomie, osteochondrale Transplantation | Tham 2026, [10.1016/j.fas.2025.12.008](https://doi.org/10.1016/j.fas.2025.12.008) |
| Hallux varus: Weichteil- oder knöcherne Korrektur | keine eigene Suche |
| Arthrodese des Großzehenendgelenks als eigener Eingriff | keine eigene Suche |
| Proximale Osteotomie des Metatarsale I (Basisosteotomie) | Ettinger 2025 (Übersicht zu den Verfahren), [10.3238/arztebl.m2025.0068](https://doi.org/10.3238/arztebl.m2025.0068) |
| Fehlstellung der Kleinzehe V (Digitus quintus varus superductus) | keine eigene Suche |
| Nagelkeilexzision und Matrixresektion (Emmert) | Morioka 2026, [10.1053/j.jfas.2026.08.021](https://doi.org/10.1053/j.jfas.2026.08.021) |
| Verlängerung bei Brachymetatarsie | keine eigene Suche |

**Mittelfuß, Rückfuß, Fußform**

| Eingriff | Quelle |
|---|---|
| Naviculocuneiforme Arthrodese, Arthrodese der medialen Säule | keine eigene Suche |
| Resektions-Interpositions-Arthroplastik TMT IV und V | keine eigene Suche |
| Rekonstruktion des Pfannenbandes, Rekonstruktion des Deltabandes | Chien 2023, [10.1177/10711007231178538](https://doi.org/10.1177/10711007231178538) |
| Tibialis-posterior-Sehne: Tendoskopie, Tenosynovektomie, Débridement | keine eigene Suche |
| Calcaneocuboid-Arthrodese, auch als Verlängerungsarthrodese | keine eigene Suche |
| Mittelfußkeilosteotomie beim Hohlfuß | keine eigene Suche |
| Partielle Fasziektomie bei Morbus Ledderhose | keine eigene Suche |
| Neurolyse des Baxter-Nervs, Neurolyse oder Neuromresektion am N. suralis und N. peroneus superficialis | keine eigene Suche |

**Sprunggelenk und Sehnen**

| Eingriff | Quelle |
|---|---|
| Rekonstruktion bei chronischer Syndesmoseninstabilität | Krähenbühl 2019, [10.1016/j.fas.2018.08.008](https://doi.org/10.1016/j.fas.2018.08.008) |
| Naht oder Rekonstruktion der Tibialis-anterior-Sehne | keine eigene Suche |
| Subtalare Arthroskopie, arthroskopische Subtalararthrodese | keine eigene Suche |
| Peronealsehnen-Tendoskopie, Resektion des Os peroneum | keine eigene Suche |
| Umkehrplastik und V-Y-Plastik bei chronischer Achillessehnenruptur | ESSKA-AFAS-Konsensus Teil 1, [10.1002/ksa.70772](https://doi.org/10.1002/ksa.70772) |
| Korrekturosteotomie der Fibula nach fehlverheilter Fraktur | keine eigene Suche |
| Distraktionsarthroplastik des Sprunggelenks | keine eigene Suche |

## Schon abgedeckt, obwohl es auf den ersten Blick fehlt

- **Kleine Amputationen:** Zehenamputation, Strahlresektion, transmetatarsale Amputation, Lisfranc und Chopart stehen als Zusatz „+ Teilamputation Knochen“ mit Höhenangabe beim Débridement des diabetischen Fußes. Ein eigener Eingriff ohne Débridement ist es nicht. Zur Einordnung: Greenfield 2026, [10.1016/j.jvs.2025.11.005](https://doi.org/10.1016/j.jvs.2025.11.005).
- **Perkutane Beugesehnentenotomie:** steht als „FDL-Tenotomie“ bei den Kleinzehen im OP-Bericht.
- **Ganglion und Exostose:** als Zusatzeingriff der Metallentfernung und als „Exostosenabtragung“ vorhanden.
- **Os tibiale externum, FDL- und FHL-Transfer, Arthrorise, Coalitio:** vorhanden.

## Nur genannt, nicht aufgeschlüsselt

- **Kinderfuß:** Klumpfuß (Achillotenotomie nach Ponseti, Tibialis-anterior-Transfer), Sichelfuß. In der App gibt es für Kinder nur Arthrorise und Coalitio.
- **Tumor:** Weichteiltumor, Knochenzyste mit Kürettage und Auffüllung, Biopsie.
- **Revisionen:** Re-Arthrodese bei Pseudarthrose, Korrektur nach Fehlheilung, Rezidiv-Hallux, Prothesenwechsel (der ist vorhanden).

## Fußtrack kennt Krankheitsbilder, für die der Brief keine Diagnose hat

Die Zuordnungstabelle in `opmethoden.json` verweist auf Fußtrack-Artikel zu Tarsaltunnelsyndrom, Ruptur der Tibialis-anterior-Sehne, Morbus Köhler I und II, Morbus Ledderhose, Baxter-Neuropathie und anderen. Im Sprechstundenbrief gibt es dafür keine wählbare Diagnose. Wer einen dieser Eingriffe ergänzt, braucht also zuerst die Diagnose.

## Was ein neuer Eingriff braucht

- **Nur Brief:** Eintrag in `opmethoden.json` (vier Textfelder), Steuerung in `opsteuerung.json`, Zuordnung zur Diagnose in `diagnosen.json`. Das sind Daten. Manche Sonderlogik hängt aber an festen Listen im Code.
- **OP-Bericht:** Knopf, Kodes, ICD, Materialsatz und der Einbau des OP-Textes stehen im Code. Das ist immer ein Auftrag an die Code-Sitzung, der Text selbst kommt über die Baukette.
- **Fußtrack:** Artikel und Begleiter als Datenarbeit.

## Vorschlag zur Reihenfolge

1. Gruppe 1 zuerst, weil die Inhalte schon da sind: MICA, die sechs Eingriffe, die nur im Brief stehen, dann Moberg, Akin allein und Tarsaltunnel.
2. Aus Gruppe 2 nach eurer Fallzahl: Charcot-Rekonstruktion, Schneiderballen, plantare Platte, Zadek, hintere Arthroskopie.
3. Gruppe 3 nur auf Zuruf.
