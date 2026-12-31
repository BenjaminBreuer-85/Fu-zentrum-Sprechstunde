# Auftrag Alter 2: Auswahl „16 Jahre oder älter / unter 16 Jahre“ zusätzlich im Kopf

Stand: 31.12.2026 · Vorgabe des Autors 31.12.2026 („im Brief-Generator sollte es rein, damit hier die Erlössimulation stimmt“; „mach ihn auch in den Kopf mit default 16 Jahre oder älter“) · Ergänzt `auftrag-alter-schalter.md` (Commit b1dafb9) · Betrifft `app.html` (Zeilenangaben auf md5 22acfeeb, Commit 5df6ed5).

## Ausgangslage (22acfeeb)

Der Schalter „Patient unter 16 Jahre“ (`Unter16Schalter`, Z. 2287 bis 2298) steht nur im Erlösteil: im Sprechstundenbrief in der aufgeklappten „Erlössimulation“ (Z. 6312), in der Karte des UC-Briefs (Z. 4142) und der Metallentfernung (Z. 5995); im OP-Bericht in den Karten „Fallsteuerung“ (Z. 10099, Z. 10616) und im `MEPicker` (Z. 8007).

Am Prüfstand nachgestellt (Hallux valgus, Chevron): Der Block „Erlössimulation“ ist beim Öffnen zugeklappt, der Schalter ist dann nicht zu sehen. Bei einem Kind bleibt die Simulation auf I20Q 1.241,18 €, bis jemand den Block aufklappt und den Schalter setzt (dann I20N 1.864,72 €).

## Änderung

1. **Auswahl im Kopf des Sprechstundenbriefs** (`.sb-kopf`, Z. 5658 bis 5661). Neues Feld mit der Überschrift „ALTER“ im Stil von „GESCHLECHT“ und „SEITE“ und zwei Chips im selben Stil (`GB`): „16 Jahre oder älter“ und „unter 16 Jahre“. Voreinstellung „16 Jahre oder älter“.
2. **Derselbe Zustand.** Die Auswahl liest und setzt `unter16` (Z. 3549). Es entsteht kein neuer Zustand. Der Schalter im Erlösteil bleibt, wo er ist, und zeigt immer dasselbe wie der Kopf.
3. **Sichtbarkeit wie beim Schalter im Erlösteil.** Die Auswahl erscheint nur im Format 2027 und nur, wenn die Kette des angezeigten Falls nach dem Alter fragt (`ketteFragtNachAlter`, Z. 2269). Maßgeblich ist dieselbe Kette, die der Erlösteil verwendet (Fuß: `hAus.kette`; UC-Brief: `d.kette`; Metallentfernung: `meKette()`), unabhängig davon, ob der Block „Erlössimulation“ aufgeklappt ist. Ohne solchen Fall gibt es das Feld nicht, und der Kopf sieht aus wie heute, ohne Lücke.
4. **Raster.** Am Handy steht „ALTER“ in einer eigenen Zeile nach „SEITE“ und vor „BEGLEITUNG“. Ab 640 px steht es neben oder unter Geschlecht und Seite, die Begleitung bleibt in ihrer eigenen Zeile über die volle Breite. Kein Überlauf bei 375 px.
5. **OP-Bericht.** Dieselbe Auswahl im Kopf des OP-Berichts (Z. 9623 ff.), mit dem Zustand `unter16` des OP-Berichts (Z. 8051) und der Kette des angezeigten Falls (`erloesData.auswertung.kette`, `ucErloesData.kette`, `meKette()`).
6. **Zurücksetzen.** Unverändert: „↺ Neu“ stellt `unter16` auf aus, der Kopf zeigt dann wieder „16 Jahre oder älter“.

## Nicht ändern

- Brieftexte und OP-Berichtstexte in allen Pfaden. Das Alter steht weiterhin in keinem Text.
- Die Auswertung (`alterJahreWert`, aus 40, an 15), das Regelwerk und alle Daten.
- Der Zusatz „Alter unter 12 Jahren“ bei der Coalitio (`coalU12`) bleibt ein eigener Schalter.
- GOÄ-Abschnitt, Endoprothetik, Startseite und übriges Layout.

## Erwartung

Fall ohne Altersbedingung oder ohne Erlösteil (zum Beispiel vor der Wahl der OP-Methode, Endoprothetik, Verlaufskontrolle, ZNA):

- Kein Feld „ALTER“. Kopf im Seitentext und im Bild gleich zum Stand 22acfeeb, bei 375 px und 1400 px.

Alle Matrizen mit Voreinstellung zeichengleich zum Stand 22acfeeb: Fuß-Briefe 111 und ihre Erlöskarten 111, UC-Briefe 53, OP-Berichte Fuß 28, UC-OP-Berichte 46, Metallentfernung 26 mit Karten 108, Verlaufskontrolle und ZNA 26, Endoprothetik 13. Auf der Eingabeseite kommt bei Fällen mit Altersbedingung nur das Feld „ALTER“ dazu.

Sprechstundenbrief, Hallux valgus, Chevron-Osteotomie:

- Nach der Wahl der OP-Methode steht im Kopf „ALTER“ mit „16 Jahre oder älter“ gewählt. Die Erlössimulation ist zugeklappt.
- Antippen von „unter 16 Jahre“: Nach dem Aufklappen zeigt die Erlössimulation „I20N 1.864,72 € (I202)“, und der Schalter dort zeigt „✓ Patient unter 16 Jahre“.
- Schalter in der Erlössimulation wieder aus: Im Kopf ist „16 Jahre oder älter“ gewählt, die Simulation zeigt „I20Q 1.241,18 € (I205)“.
- Der Brieftext ist in allen drei Schritten zeichengleich.
- „↺ Neu“: Feld weg (kein Fall), nach erneuter Wahl wieder „16 Jahre oder älter“.

Weitere Fälle mit Feld: Juvenil PPV mit Arthrorise, Weil-Osteotomie, Metallentfernung. OP-Bericht mit denselben Eingriffen: Feld im Kopf, dieselbe Hybrid-DRG wie im Brief.

Stand 2026 (Rückfall): kein Feld, alles zeichengleich.

Selbsttest ohne Fehler, (15) „Reset unvollständig“ bleibt 0.

Deployment: nur `app.html`. Dieser Auftrag ist unabhängig von Auftrag GOÄ 2 und kann davor oder danach gebaut werden.
