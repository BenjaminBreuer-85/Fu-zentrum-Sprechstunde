# Nachtrag C.7a: zwei Korrekturen am Kopfbereich (Auftrag an Claude Code, 20.12.2026)

Grundlage: Commit 4bee776, Vollzugsmeldung zu C.7 mit zwei Beobachtungen; beide bestätigt (Gegenprobe Abschnitt 16, Screenshots 390 px und 1280 px). Ein kleiner Commit.

1. **Begleitung in eigener Zeile auf allen Breiten.** Die Desktop-Zeile (`@media (min-width: 640px)`) wird `grid-template-columns: auto auto auto` für Geschlecht · Seite · Alter; Begleitung behält `grid-area` Zeile 2 über alle Spalten (`2 / 1 / 3 / -1`), Breite 100 %. Am Handy bleibt es bei Zeile 1 Geschlecht/Alter, Zeile 2 Seite, Zeile 3 Begleitung. Damit bricht die Beschriftung nirgends um und der Platzhalter ist lesbar.
2. **Zusatz „ (aktiv)“ entfernen** bei Metallentfernung, Verlaufskontrolle und ZNA (Z. 4527–4529 in 4bee776); der aktive Chip ist über `GB(true)` markiert.

Gegenprobe (Cowork): Matrizen unverändert, Screenshots 390 px und 1280 px, Kontrollmodus.
