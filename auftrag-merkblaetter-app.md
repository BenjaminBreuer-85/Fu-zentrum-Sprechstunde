# Auftrag an die Code-Sitzung: Merkblätter Fallsteuerung in der App

Stand 18.12.2026, Cowork-Sitzung, freigegeben vom Autor. Zeilenangaben auf app.html 0d27f37. Unabhängig von Nachbesserung 1 und Umbau-Hinweis; kann in einem eigenen Commit laufen. Daten 2026 unverändert; Briefe und OP-Berichte bleiben zeichengleich (die Links stehen nur in den Erlöskarten und in der OPS-Code Zuordnung, nicht in Brief- oder Berichtstexten, nicht im Word-Export, nicht in Kopiertexten).

## Worum es geht

Für die wichtigen Eingriffe gibt es ab 2027 je ein Merkblatt Fallsteuerung (DIN A4, 2 Seiten, PDF): Abrechnungswege ohne/mit Übernachtung/stationär, was den Erlös verändert, Verzweigungstabelle mit OPS-Kodes. Muster: `merkblatt_chevron_2027.pdf` (Chevron-Osteotomie, 5-788.5c). Die Blätter enthalten Beträge und den Hausnamen und gehören deshalb nicht ins öffentliche Repo, sondern in den privaten Bucket wie die übrigen Daten.

Die App soll die Blätter nur ausliefern und verlinken. Sie rechnet nichts daraus und liest nichts daraus. Die Pflege (neu bauen bei jeder Änderung der Abrechnungslogik) läuft außerhalb der App; die App prüft im Selbsttest nur, ob die Blätter zum geladenen Datenstand passen.

## 1. Ablage

Bucket `toolbox-data`, Unterordner `merkblaetter/`:
- `merkblaetter/merkblaetter.json` (Liste, siehe unten),
- `merkblaetter/merkblatt_chevron_2027.pdf` und später weitere Dateien mit demselben Namensschema `merkblatt_<eingriff>_<jahr>.pdf`.

Lokal gespiegelt in `data/merkblaetter/` (gitignored wie `data/*.json`; bitte `.gitignore` um `data/merkblaetter/` ergänzen und mit `git status` belegen, dass nichts davon getrackt wird). Upload in den Bucket macht der Autor, wie bei den anderen Dateien (erst Upload, dann Push).

Aufbau `merkblaetter.json`:
```
{
  "_kommentar": "Merkblätter Fallsteuerung. Nur Liste und Verweise; die App rechnet nichts daraus.",
  "jahr": 2027,
  "blaetter": [
    {
      "id": "chevron",
      "titel": "Chevron-Osteotomie · Abrechnung 2027",
      "datei": "merkblatt_chevron_2027.pdf",
      "ops": ["5-788.5c"],
      "eingriffe": ["chevron"],
      "jahr": 2027,
      "fassung": 9,
      "stand": "2026-12-18",
      "erloesStand": "Entwurf Cowork 17.12.2026 aus den amtlichen Quellen 2027; nicht aus index.html/app.html abgeleitet"
    }
  ]
}
```
`ops` sind die OPS-Kodes, bei denen das Blatt angeboten wird (führender Kode des Falls); `eingriffe` die Schlüssel aus `OP_STEUERUNG`/`EINGRIFF_MAP`, falls ein Fall über den Eingriffsschlüssel statt über den Kode läuft. `erloesStand` ist der Wert von `_ERLOES_META.stand` der Erlösdatei, mit der das Blatt gebaut wurde; er dient nur der Selbsttest-Prüfung (Punkt 5).

## 2. Laden

In `download(client)` (Z. 726 ff.) zusätzlich `merkblaetter/merkblaetter.json` laden. Fehlt die Datei oder der Ordner, läuft die App ohne Merkblätter weiter (kein DATEN-FEHLER, nur `console.info`); `window._MERKBLAETTER = null` oder die geladene Liste. Die Blätter gelten nur für `_MERKBLAETTER.jahr === window.ABRECHNUNGSJAHR`; bei anderem Jahr werden keine Links angezeigt (damit 2026 keine 2027-Blätter zeigt und umgekehrt).

Öffnen eines Blatts: `client.storage.from(CFG.bucket).download("merkblaetter/"+datei)` → Blob → `URL.createObjectURL` → `window.open` in neuem Fenster/Tab (am Handy öffnet das den PDF-Betrachter). Keine öffentlichen URLs, keine signierten Links mit langer Laufzeit; der Bucket bleibt privat.

## 3. Links in den Erlöskarten

Direkt unter der Zeile „Abrechnungsjahr …“ (und, wenn vorhanden, unter dem orangen Umbau-Hinweis):
- Sprechstundenbrief, Erlössimulation (Z. 4539),
- OP-Bericht, Erlöskarte (Z. 7956).

Nur wenn für den führenden OPS-Kode des Falls (bzw. den Eingriffsschlüssel) ein Blatt in der Liste steht. Darstellung: eine Zeile 11 px, Symbol „📄“, Text „Merkblatt Fallsteuerung: Chevron-Osteotomie · Abrechnung 2027 (PDF)“, als Link in Teal (`#006B6F`), darunter keine weitere Erklärung. Gibt es für den Fall mehrere Blätter (z. B. Chevron und Weil/DMMO im selben Fall), je Blatt eine Zeile. Kein Einfluss auf Berechnung, Kopiertext, Brief oder OP-Bericht.

## 4. OPS-Code Zuordnung

In `HDRGSearch` (Z. 8841 ff.): steht der gefundene Kode in `ops` eines Blatts, erscheint im Treffer-Kasten dieselbe Link-Zeile wie in Punkt 3. Unter dem Suchfeld (vor der Trefferliste, auch ohne Suche sichtbar) ein aufklappbarer Abschnitt „Merkblätter Fallsteuerung 2027“ mit allen Blättern der Liste: Titel als Link, dahinter klein „Fassung 9 · Stand 18.12.2026“. Fehlt die Liste, erscheint der Abschnitt nicht.

Nebenbefund, bitte mit erledigen: Die Überschriften „OPS-Code Zuordnung 2026“ (Z. 11707 und 11710) tragen eine feste Jahreszahl. Bitte auf `{window.ABRECHNUNGSJAHR}` bzw. `_ERLOES_META.jahr` umstellen, wie in der UC-Erlöskarte (Umbau-Hinweis, Punkt 2). Das Prüfskript `scripts/check_single_source.py` erfasst feste Jahreszahlen in JSX offenbar nicht; bitte prüfen, ob es sich um ein Suchmuster erweitern lässt, das `20\d\d` in JSX-Text findet, und die Fundstellen melden.

## 5. Selbsttest

Neue Prüfung 19 „Merkblätter“ in `selbsttestPruefen` (Z. 11046 ff.), hinter Prüfung 18 „Abrechnungsjahr“ aus Nachbesserung 1:
- Liste nicht geladen → Hinweis (nicht Fehler): „Keine Merkblätter geladen“.
- Je Blatt: Datei im Bucket vorhanden (HEAD/Download-Versuch ohne Öffnen) → sonst Fehler „Merkblatt <id>: Datei <datei> fehlt im Bucket“.
- Je Blatt: `jahr` gleich `ABRECHNUNGSJAHR` → sonst Hinweis.
- Je Blatt: `erloesStand` gleich `_ERLOES_META.stand` → sonst Hinweis „Merkblatt <id> beruht auf anderem Datenstand der Erlösdatei (Blatt: …, geladen: …); Blatt neu bauen“. Das ist die eigentliche Absicherung: Ändert sich die Erlösdatei, meldet der Selbsttest jedes Blatt, das nicht nachgezogen wurde.
- Je Blatt: jeder Kode in `ops` ist im Katalog (`_H(code, …)` bzw. Katalogtabelle) bekannt → sonst Hinweis.

## 6. Einstellungen

In den Einstellungen (Z. 11490) unter „Abrechnungsjahr“ und „Hinweis“ eine Zeile „Merkblätter: 1 Blatt (Chevron), Stand 18.12.2026“ bzw. „keine geladen“. Nur Anzeige.

## Abnahme

Die Live-App läuft noch mit `ABRECHNUNGSJAHR = 2026`; dort bleibt die Link-Zeile bis zur Umschaltung (Etappe C) unsichtbar, weil die Liste `jahr: 2027` trägt. Abnahme deshalb auf dem Prüfstand mit `ABRECHNUNGSJAHR = 2027` und der Testdatei 2027 (wie in der Gegenprobe Etappe A). `merkblaetter.json` und die PDF liegen in `Änderungen 2027/05_Merkblaetter/`; der Autor lädt beide in den Bucket-Ordner `merkblaetter/` und legt sie lokal in `data/merkblaetter/` ab.

Matrix wie Nachbesserung 1 (`sb_matrix.js`, `ob_matrix.js`): Briefe und Berichte zeichengleich; Erlöskarten weichen nur um die Link-Zeile ab, und nur bei Fällen mit 5-788.5c als führendem Kode. Selbsttest ohne `merkblaetter.json`: Prüfung 19 als Hinweis, 0 Fehler. Selbsttest mit Liste und fehlender PDF: Prüfung 19 Fehler mit Dateinamen. Selbsttest mit abweichendem `erloesStand`: Hinweis mit beiden Ständen. Am Handy prüfen: Chevron → Erlöskarte zeigt unter „Abrechnungsjahr“ die Link-Zeile, Tippen öffnet die PDF; OPS-Code Zuordnung → 5-788.5c zeigt den Link im Treffer; Abschnitt „Merkblätter Fallsteuerung 2027“ listet das Blatt.
