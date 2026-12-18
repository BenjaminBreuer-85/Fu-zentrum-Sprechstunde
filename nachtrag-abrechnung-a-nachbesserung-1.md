# Nachtrag an die Code-Sitzung: Etappe A, Nachbesserung 1 (app.html 0d27f37)

Stand 18.12.2026, Cowork-Sitzung, nach Gegenprobe des Commits 0d27f37 (`gegenprobe-2026-12-18-etappe-a.md`, Befunde A, C, D). Zeilenangaben auf app.html 0d27f37 (md5 5a46c6ab…, 876.798 Byte). Daten 2026 bleiben unverändert; mit ihnen müssen Briefe, OP-Berichte und Erlöskarten nach diesem Nachtrag zeichengleich zu f1cd8c3 sein (bis auf die Zeile „Abrechnungsjahr 2026“). Ein Commit, eine Vollzugsmeldung, APP_VERSION v2.12.

## 1. Gekürzte DRG nie als voller Betrag (Befund A)

Heute (Z. 167): `window._KZ = function(code){ var k=(window._KURZ||{})[code]; return k!=null?k:window._E(code); };` Fehlt der Kode in `_KURZ`, erscheint der volle DRG-Erlös als „Gekürzt: F13B ~12.130 €“ (2026 in vier Fällen der Matrix: F13B, F27B, I20A, I20B; mit dem Datenmodell 2027 ohne `_KURZ` in jeder Erlöskarte, z. B. „Gekürzt: I20E ~3.923 €“ neben „Volle DRG: I20E 3.923 €“).

Neu, Entscheidung D5 (Anzeigen lesen aus `_DRG`):
```
window._KZ = function(code){
  var k=(window._KURZ||{})[code]; if(k!=null) return k;          // 2026: gepflegter Wert hat Vorrang
  var voll=window._E(code); var g=(window.datenErloes().GVD||{})[code]||(window._DRG||{})[code];
  var ab=(window._DATA.opsteuerung.UGVD_ABSCHLAG||{})[code];
  if(voll==null||!g||g.ugvd==null||ab==null) return null;        // kein Rückfall auf den vollen Betrag
  return Math.round(voll-ab*g.ugvd);                              // ein Belegungstag: Abschlag für jeden Tag unter UGVD+1
};
```
Anzeige bei `null` wie f1cd8c3: nur der DRG-Name (Z. 6811 ff., Feld `kurz`: `kurzBetrag?(drgCode+" ~"+…):(drgCode||"—")` bleibt). Dieselbe Regel in `_fx` R2a (Z. 193–195): `var v=(window._KURZ&&…)?…:hb(code,"mit")` → statt `hb(code,"mit")` den Wert `window._KZ(code)`; ist er `null`, bleibt der Text unverändert (`return m0`). Für H-DRG-Kürzel (Eintrag in `_HDRG`) gilt R2a nicht; dort ist „~“ nicht in Gebrauch.

Erwartung 2026: Chevron „Gekürzt: I20E ~2.800 €“ (aus `_KURZ`), F13B/F27B/I20A/I20B nur der Name wie f1cd8c3 (Abschlag für diese vier fehlt in `UGVD_ABSCHLAG`, also `null`). Erwartung ohne `_KURZ` (Testdatei, 2026-Werte): I20E 3.923 − 985 × 1 = 2.938, F13B ohne Abschlag nur der Name.

## 2. Zahlformat der Hybrid-Pauschalen (Befund C)

Die Pauschalen 2027 haben zwei Nachkommastellen (836,40 / 685,80). `toLocaleString("de-DE")` ohne Optionen ergibt „836,4 €“. Ein Helfer `window._eurH = function(v){ return v.toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}); }` für alle Stellen, die `_H(code, weg)` ausgeben: Z. 4548, 4551 (Sprechstundenbrief), 6803, 6807 (OP-Bericht `hdrgTxt`, `hdrgOhneTxt`), 6915, 6916 (UC `_hE`, `_hEohne`), `_fx` Z. 171/178/179 (`{H:}`, `{HO:}`) und R2b/R3 (Z. 189–199), wenn der Kode in `_HDRG` steht. Ganze Beträge bleiben zeichengleich, wenn der Helfer nur für Werte mit Nachkommaanteil zwei Stellen erzwingt: `v%1===0 ? v.toLocaleString("de-DE") : v.toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2})` (2026: „1.007 €“ unverändert; 2027: „836,40 €“). DRG-Erlöse (`_E`) bleiben ganze Euro (Rundungsregel), unverändert.

## 3. Selbsttest-Prüfung „Jahr“ (Befund D, Auftrag A Punkt 1)

In `selbsttestPruefen` (Z. 11046 ff.) neue Prüfung Nr. 18, `art: "Fehler"`, Titel „Abrechnungsjahr: Konstante, Erlösdaten, Katalog“: Treffer, wenn `D["erloes"+ABRECHNUNGSJAHR]._ERLOES_META.jahr`, `D["katalog"+ABRECHNUNGSJAHR]._KATALOG_META.jahr` und `ABRECHNUNGSJAHR` nicht alle gleich sind oder ein Meta-Block fehlt; Trefferzeile z. B. „erloes: 2026 · katalog: 2026 · Konstante: 2027“. Die Prüfung „Literale“ entfällt; `scripts/check_single_source.py` bleibt Teil der Abnahme (Autorentscheidung 18.12.2026).

## 4. Nicht Teil dieses Nachtrags

Rangregel Calcaneoplastie gegen `basis` der Hybrid (Beobachtung aus Test 6, 2027 unkritisch), Kopiertext „Erlösübersicht“ (wird vom Prüfstand über die Zwischenablage gelesen, keine Codeänderung), Entfall des Altersfelds (D6, eigener Auftrag mit Etappe C).

## Abnahme (Cowork-Prüfstand)

(1) 111 Briefe und 30 OP-Berichte zeichengleich zu f1cd8c3; Erlöskarten (Sprechstundenbrief 88, OP-Bericht 27) zeichengleich bis auf „Abrechnungsjahr 2026“; insbesondere F13B/F27B/I20A/I20B in der Spalte „Gekürzt“ ohne Betrag. (2) Test-`erloes2026.json` (Format 2027, ohne `_KURZ`): „I20O 836,40 €“ / „685,80 € (I203)“, Gekürzt „I20E ~2.938 €“, F13B ohne Betrag. (3) Selbsttest: Prüfung 18 grün mit 2026-Daten; mit `ABRECHNUNGSJAHR = 2027` und 2026-Dateien unter 2027-Namen (Testkopie) rot mit Trefferzeile. (4) `check_single_source.py` 0 Treffer. (5) Konsole leer.

Vollzugsmeldung mit Commit-Hash und den Zeilennummern von `_KZ`, `_eurH` und Prüfung 18.
