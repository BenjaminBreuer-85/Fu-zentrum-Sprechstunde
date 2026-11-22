# Auftrag an die Code-Sitzung: Arthroskopie im OP-Bericht nur einmal beschreiben

Stand 17.11.2026, vom Autor freigegeben mit der Reihenfolge ASK, AMIC, Broström. Betrifft `app.html` (d2bf9ac, f610a3af…) Z. 5964–6004 und 5551–5557 sowie `data/optexte.json` Schlüssel `ask_vorher_amic`.

## Befund

Fall des Autors: ASK + laterale Bandstabilisierung (Broström) + AMIC. Im Bericht stand die Arthroskopie zweimal. Ursache sind drei Stellen, die unabhängig voneinander einen Arthroskopie-Text einfügen:

1. Chip „ASK + Nanofrakturierung“ (`ask_nano`) fügt `buildAskOsg(...)` ein (Z. 5968 f., Funktion Z. 4668).
2. Schalter „+ ASK vorher“ (`askVorher`, ein gemeinsamer Zustand für Broström und AMIC, Z. 6487 und 6491) fügt beim Broström `T.ask_vorher_brostrom` ein (Z. 5972–5976), also eine zweite Arthroskopie mit Portalen und Stabilitätsprüfung.
3. Derselbe Schalter fügt beim AMIC `T.ask_vorher_amic` ein (Z. 5989). Dieser Datenschlüssel ist aber eine wortgleiche Kopie von `T.amic` (geprüft: identisch), und die Marker `§ZYSTE§`/`§SPONGIOSA§` werden in diesem Pfad nicht ersetzt. Ergebnis: Der AMIC-Text steht zweimal, einmal mit den rohen Markern im Bericht.

Dazu kommt: `osgOp` ist in Klick-Reihenfolge; wird AMIC vor ASK angeklickt, steht die Arthroskopie im Bericht hinter der Arthrotomie. Und 5-812.ek wird bei `ask_nano` (Z. 5551) und bei `askVorher` (Z. 5557) jeweils in die Kodeliste geschoben.

## Soll

Pro Bericht genau ein Arthroskopie-Absatz, immer vor den offenen OSG-Eingriffen.

1. Feste Reihenfolge der OSG-Bausteine vor dem Zusammenbau (Vorgabe des Autors): ask, ask_nano, amic, brostrom, arthrodese_osg, arthrodesenagel_retro (Sortierung von `osgOp` nach dieser Liste, nicht Klick-Reihenfolge). Dieselbe Reihenfolge für die Kodeliste (Z. 5549 ff.).
2. `var askSchonDa = osgOp.includes("ask") || osgOp.includes("ask_nano");`
   Wenn `askVorher && !askSchonDa && (brostrom || amic)`: genau einen Arthroskopie-Absatz vor dem ersten offenen Eingriff einfügen. Ist Broström gewählt, `T.ask_vorher_brostrom` (enthält den Instabilitätsbefund mit Dive-Through-Test, `§SIDE_GEN§` ersetzen), sonst `buildAskOsg(seiteGen, nanoSeite, askOsteo, false)`.
   Ist `askSchonDa`, fügt `askVorher` keinen Text mehr ein (der ASK-Chip hat Vorrang).
3. Z. 5989 (`amicParts.push(T.ask_vorher_amic)`) entfällt. Der Schlüssel `ask_vorher_amic` bleibt in `optexte.json`, bis dieser Code-Schritt live ist; die Cowork-Sitzung entfernt ihn danach (sonst stünde bis dahin „undefined“ im Bericht).
4. Kodeliste: 5-812.ek bei `askVorher` nur, wenn `!askSchonDa` (Z. 5557).
5. Oberfläche: Der Schalter „+ ASK vorher“ erscheint nicht, wenn `ask` oder `ask_nano` gewählt ist (sonst zwei Wege zum selben Absatz).

## Gegenprobe (Prüfstand)

- ask_nano + brostrom + amic, „ASK vorher“ an: ein Arthroskopie-Absatz (mit Nanofrakturierung), dann AMIC, dann Broström; kein `§ZYSTE§` im Text; 5-812.ek einmal.
- brostrom + amic, „ASK vorher“ an, kein ASK-Chip: ein Absatz `ask_vorher_brostrom`, dann AMIC, dann Broström.
- amic allein, „ASK vorher“ an: ein Absatz `buildAskOsg` ohne Nano, dann AMIC mit ersetzten Markern.
- Reihenfolge der Klicks (AMIC zuerst) ändert die Reihenfolge im Bericht nicht.
