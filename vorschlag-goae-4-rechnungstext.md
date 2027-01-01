# Vorschlag GOÄ 4: Rechnungstext zum Kopieren

Stand 01.01.2027. Vorschlag, nichts ist gebaut. Anlass: Wunsch des Autors, neben dem Sprechstundenbrief einen Rechnungstext zu erzeugen, der in eine Briefvorlage kopiert wird, mit Posten, Steigerungsfaktor, Betrag je Posten und Gesamtsumme; dazu Textvorschläge für die Begründung höherer Faktoren.

Ich bin kein Jurist. Der Text ist ein Entwurf und nicht von einer Abrechnungsstelle geprüft.

## Was die GOÄ für die Rechnung verlangt

Belege in `recherche-goae-sprechstunde-2026-12-31.md`:

- **§ 12 Abs. 2:** Datum der Leistung; je Leistung Nummer, Bezeichnung (mit Mindestdauer, wenn die Legende eine nennt), Betrag und Steigerungssatz; bei Auslagen Art und Betrag.
- **§ 12 Abs. 3:** Liegt der Faktor über dem Schwellenwert, steht die Begründung in der Rechnung, schriftlich, je Leistung und auf den Einzelfall bezogen. Allgemeine Hinweise wie „zeitaufwendig“ genügen nicht.
- **§ 12 Abs. 4:** Bei Analogziffern eine verständliche Beschreibung, das Wort „entsprechend“ sowie Nummer und Bezeichnung der gleichwertigen Leistung.
- **§ 10:** Liegt eine einzelne Auslage über 25,56 €, gehört ein Beleg zur Rechnung.
- In der Rechnung zu nennen sind außerdem der Ort der Injektion und das untersuchte Organ beim Ultraschall.

## Vorschlag

Im Abschnitt „GOÄ (im Aufbau)“ kommt neben „Kopieren“ eine zweite Schaltfläche „Rechnungstext kopieren“. Sie erzeugt nur den Leistungsteil der Rechnung. Anschrift, Rechnungsnummer, Steuerhinweis und Zahlungsziel stehen in deiner Briefvorlage.

Aufbau:

1. Überschrift „Ärztliche Leistungen nach der Gebührenordnung für Ärzte (GOÄ)“.
2. „Leistungsdatum:“ mit dem Datum aus einem neuen Feld im Abschnitt, voreingestellt heute.
3. „Diagnose:“ mit der Diagnosezeile des Briefes. Die GOÄ verlangt sie nicht, Versicherer fragen aber danach. Die Zeile lässt sich in der Vorlage löschen.
4. Je Posten eine Zeile: Nummer, Bezeichnung, in Klammern der Zusatz (Ort, Organ, Bereiche), bei Analogziffern „entsprechend Nr. … (Bezeichnung)“, Anzahl wenn größer als 1, Faktor, Betrag.
5. Unter einem Posten über dem Schwellenwert eingerückt „Begründung: …“. Fehlt sie, steht dort „___“, und die Schaltfläche zeigt vor dem Kopieren, bei welcher Nummer sie fehlt.
6. „Summe Gebühren“, je Auslage eine Zeile „Auslagen nach § 10 GOÄ, Art: Betrag“, „Rechnungsbetrag“.

Nicht im Text: Hinweise, Prüflisten, der Vermerk „im Aufbau“, Maßnahmen ohne Nummer.

## Beispiel 1: Zweitmeinung

Mit dem Rechner erzeugt (Version 3, Katalog d50899ff).

```
Ärztliche Leistungen nach der Gebührenordnung für Ärzte (GOÄ)
Leistungsdatum: 04.01.2027
Diagnose: Haglund-Exostose mit insertionaler Achillodynie rechts

Nr. 1, Beratung, 3,5fach: 16,32 €
  Begründung: Beratung von 40 Minuten wegen Zweitmeinung mit Abwägung von Operation und konservativer Behandlung
Nr. 7, Vollständige körperliche Untersuchung der Stütz- und Bewegungsorgane, 2,3fach: 21,45 €
Nr. 800, Eingehende neurologische Untersuchung (Reflexe, Motorik, Sensibilität), 2,3fach: 26,14 €
Nr. 75, Ausführlicher schriftlicher Krankheits- und Befundbericht, 2,3fach: 17,43 €
Nr. 857, Orientierende Testuntersuchung (Fragebogen), 1,8fach: 12,17 €
Nr. 410, Ultraschalluntersuchung eines Organs (Achillessehne, Ansatz rechts), 2,3fach: 26,81 €
Nr. 420, Ultraschalluntersuchung weiterer Organe, je Organ (Achillessehne, Mittelteil rechts, Plantarfaszie rechts), 2 x 2,3fach: 21,44 €
Nr. 401, Zuschlag zur Ultraschalluntersuchung bei zusätzlicher Anwendung des Duplex-Verfahrens, 1,0fach: 23,31 €

Summe Gebühren: 165,07 €
Rechnungsbetrag: 165,07 €
```

## Beispiel 2: Injektion mit Auslage und Analogziffer

```
Ärztliche Leistungen nach der Gebührenordnung für Ärzte (GOÄ)
Leistungsdatum: 04.01.2027
Diagnose: Arthrose des oberen Sprunggelenks rechts

Nr. 1, Beratung, 2,3fach: 10,72 €
Nr. 5, Symptombezogene Untersuchung, 2,3fach: 10,72 €
Nr. 255, Injektion, intraartikulär oder perineural (oberes Sprunggelenk rechts), 3,0fach: 16,61 €
  Begründung: Zugang erschwert durch Osteophyten und engen Gelenkspalt, Ort: oberes Sprunggelenk rechts
Nr. 302 analog, Radiale Stoßwellentherapie, je Sitzung, entsprechend Nr. 302 (Punktion eines Schulter- oder Hüftgelenks), 2,3fach: 33,52 €

Summe Gebühren: 71,57 €
Auslagen nach § 10 GOÄ, Hyaluronsäure, 1 Fertigspritze: 44,95 €
Rechnungsbetrag: 116,52 €
```

Die Begründung in Beispiel 2 zeigt eine Korrektur am Katalog: Der bisherige Wortlaut „… am {Ort}“ ergab mit einem ausgeschriebenen Ort einen schiefen Satz. Neu: „Zugang erschwert durch {Befund}, Ort: {Ort}“.

## Begründungen vordefinieren

Das ist mit Auftrag GOÄ 2 schon beauftragt: Sobald der Faktor einer Zeile über dem Schwellenwert liegt, erscheinen die typischen Gründe für diese Ziffer als Chips, zum Beispiel bei der Beratung „Zeitaufwand“, „Fremdbefunde“, „Vorgeschichte“, „Verständigung“. Der gewählte Grund gibt den Satz vor, du trägst die Tatsache aus dem Fall ein. Alle Wortlaute stehen in `vorschlag-goae-2-texte.md`.

Neu in diesem Vorschlag, damit du den Satz frei anpassen kannst: eine kleine Schaltfläche „Text bearbeiten“. Sie übernimmt den fertigen Satz in das freie Textfeld, dort lässt er sich beliebig ändern.

Warum kein fertiger Standardsatz ohne Eintrag: Nach den Quellen vom 31.12. (BÄK-Merkblatt vom 22.10.2026, VG München 08.07.2021) trägt eine Begründung nur mit einer Tatsache aus dem Einzelfall, und immer gleiche Textbausteine werden nicht anerkannt. Der Vorschlag ist deshalb ein Satzgerüst, kein fertiger Satz.

## Nicht enthalten

- **Minderung nach § 6a:** Bei vorstationären, nachstationären und stationären Leistungen werden die Gebühren um 25 Prozent gemindert, und die Rechnung muss das ausweisen. Ob und wann ein Termin in deiner Sprechstunde als vorstationär gilt, ist weiter offen. Der Text rechnet ohne Minderung.
- **Steuerliche Pflichtangaben** der Rechnung. Sie gehören in die Vorlage.
