// GOÄ-Rechner für den Sprechstundenbrief (Referenz der Cowork-Sitzung, 31.12.2026).
// Reine Funktion ohne Seiteneffekte: goaeBerechne(eingabe, G) -> {zeilen, hinweise, summeGebuehren, summeAuslagen, gesamt}
// G ist der Inhalt von data/goae.json. Alle Zahlen und Regeln kommen aus G; hier steht kein Betrag.
//
// eingabe = {
//   beratung: "keine" | "kurz" | "ab10" | "ab20",
//   nr34Bestaetigt: bool,            // Voraussetzungen der Nr. 34 ausdrücklich bestätigt
//   ersterTermin: bool,              // erster Termin im Behandlungsfall (Monat, dieselbe Erkrankung)
//   behandlungsfallWahl: "sonder" | "beratung",  // nur wenn nicht erster Termin: Sonderleistungen (Voreinstellung) oder stattdessen Nr. 1 und 5
//   untersuchung: "keine" | "symptom" | "voll",
//   neuro: bool, brief: bool, scores: bool,
//   sono: ["Achillessehne rechts", ...],              // untersuchte Strukturen
//   duplex: bool,                                       // Duplex-Verfahren zusätzlich angewandt
//   massnahmen: [{id, variante, anzahl, ort}],          // aus G.MASSNAHMEN
//   auslagen: [{art, betrag}],                          // Euro
//   faktoren: {"255": 3.5}, begruendungen: {"255": "..."}
// }
function goaeBetrag(punkte, faktor, G){
  // Cent genau: Punktzahl x Punktwert (Cent) x Faktor, kaufmännisch gerundet
  var cent = punkte * G._GOAE_META.punktwertCent * faktor;
  return Math.round(cent + 1e-7) / 100;
}
function goaeBerechne(eingabe, G){
  var E = eingabe || {}, R = G.REGELN, Z = G.ZIFFERN, hinweise = [], roh = [];
  var mById = {}; G.MASSNAHMEN.forEach(function(m){ mById[m.id] = m; });
  function add(nr, anzahl, zusatz, quelle){ roh.push({nr: nr, anzahl: anzahl || 1, zusatz: zusatz || "", quelle: quelle || ""}); }
  var gewaehlt = (E.massnahmen || []).filter(function(x){ return mById[x.id]; });
  var hat = function(id){ return gewaehlt.some(function(x){ return x.id === id; }); };

  // 1 Untersuchung, Bericht, Tests
  if (E.untersuchung === "symptom") add("5");
  if (E.untersuchung === "voll") add("7");
  if (E.neuro) add("800");
  if (E.brief) add("75");
  if (E.scores) add("857");

  // 2 Sonographie: erste Struktur, dann höchstens drei weitere
  var sono = (E.sono || []).filter(Boolean);
  if (sono.length){
    add(R.sonoErste, 1, sono[0], "sono");
    var weitere = sono.slice(1, 1 + R.sonoWeitereMax);
    if (weitere.length) add(R.sonoWeitere, weitere.length, weitere.join(", "), "sono");
    if (sono.length > 1 + R.sonoWeitereMax)
      hinweise.push("Sonographie: mehr als " + (1 + R.sonoWeitereMax) + " Strukturen. Berechnet sind " + R.sonoErste + " und " + R.sonoWeitereMax + " mal " + R.sonoWeitere + "; der Mehraufwand kann über einen höheren Faktor mit Begründung berücksichtigt werden.");
  }
  if (E.duplex){
    if (sono.length) add(R.sonoDuplex, 1, "", "sono");
    else hinweise.push("Der Duplex-Zuschlag ist nur zusammen mit einer Ultraschalluntersuchung berechenbar.");
  }

  // 3 Maßnahmen
  var ohneNummer = [];
  gewaehlt.forEach(function(x){
    var m = mById[x.id];
    var v = m.varianten.filter(function(w){ return w.id === x.variante; })[0] || m.varianten[0];
    // Punktion schließt die Injektion am selben Ort ein
    var eingeschlossen = false;
    Object.keys(R.punktionSchliesstEin).forEach(function(pid){
      if (R.punktionSchliesstEin[pid].indexOf(x.id) < 0) return;
      gewaehlt.forEach(function(p){
        if (p.id === pid && p.ort && x.ort && p.ort.trim().toLowerCase() === x.ort.trim().toLowerCase()) eingeschlossen = true;
      });
    });
    if (eingeschlossen){ hinweise.push(m.label + " (" + x.ort + ") entfällt: Die Punktion am selben Ort schließt die Injektion ein."); return; }
    if (!v.ziffern.length && !m.auslage) ohneNummer.push(m.label);
    v.ziffern.forEach(function(nr){
      add(nr, m.anzahl ? Math.max(1, x.anzahl || 1) : 1, x.ort || "", x.id);
    });
  });
  ohneNummer.forEach(function(l){ hinweise.push(l + ": Nummer offen, kein Betrag berechnet."); });

  // 4 Ausschlüsse unter den Maßnahmen: von jeder Gruppe bleibt die höher bewertete Nummer
  R.exklusiv.forEach(function(gr){
    var da = gr.filter(function(nr){ return roh.some(function(z){ return z.nr === nr; }); });
    if (da.length < 2) return;
    var bleibt = da.slice().sort(function(a, b){ return Z[b].punkte - Z[a].punkte; })[0];
    roh = roh.filter(function(z){ return gr.indexOf(z.nr) < 0 || z.nr === bleibt; });
    hinweise.push("Nr. " + da.filter(function(n){ return n !== bleibt; }).join(", ") + " entfällt neben Nr. " + bleibt + ".");
  });

  // 5 Beratung: Nr. 34, Nr. 3 oder Nr. 1
  var istSonder = function(nr){ return parseInt(nr, 10) >= R.sonderAbNummer; };
  var andere = function(erlaubt){ return roh.filter(function(z){ return erlaubt.indexOf(z.nr) < 0; }); };
  var beratung = null;
  if (E.beratung === "ab20" && E.nr34Bestaetigt) beratung = "34";
  else if (E.beratung === "ab20" || E.beratung === "ab10"){
    var stoert = andere(R.nr3NurNeben);
    if (stoert.length){
      beratung = "1";
      hinweise.push("Nr. 3 entfällt neben Nr. " + stoert.map(function(z){ return z.nr.replace(/A$/, " analog"); }).filter(function(v, i, a){ return a.indexOf(v) === i; }).join(", ") + "; angesetzt ist Nr. 1. Der Zeitaufwand kann über einen höheren Faktor mit Begründung berücksichtigt werden.");
    } else beratung = "3";
    if (E.beratung === "ab20" && !E.nr34Bestaetigt) hinweise.push("Nr. 34 nicht angesetzt: Die Voraussetzungen sind nicht bestätigt.");
  } else if (E.beratung === "kurz") beratung = "1";
  if (beratung) roh.unshift({nr: beratung, anzahl: 1, zusatz: "", quelle: "beratung"});

  // 6 Nr. 1 und Nr. 5 neben Sonderleistungen nur am ersten Termin im Behandlungsfall.
  //   Der Arzt kann wählen: Sonderleistungen ansetzen (Voreinstellung) oder stattdessen Nr. 1 und 5.
  var faktorVon = function(nr){ var ra = G.RAHMEN[Z[nr].rahmen]; var f = (E.faktoren && E.faktoren[nr] != null) ? Number(E.faktoren[nr]) : ra.schwelle; return Math.min(Math.max(f, 1), ra.max); };
  var summeVon = function(liste){ return Math.round(liste.reduce(function(a, z){ return a + goaeBetrag(Z[z.nr].punkte, faktorVon(z.nr), G) * z.anzahl * 100; }, 0)) / 100; };
  var geld = function(v){ return v.toFixed(2).replace(".", ",") + " €"; };
  var sonder = roh.filter(function(z){ return istSonder(z.nr); });
  var alternative = null;
  if (sonder.length && !E.ersterTermin){
    var weg = roh.filter(function(z){ return R.einmalImBehandlungsfall.indexOf(z.nr) >= 0; });
    if (weg.length){
      var sEinmal = summeVon(weg), sSonder = summeVon(sonder);
      var nrWeg = weg.map(function(z){ return z.nr; }).join(" und ");
      var nrSonder = sonder.map(function(z){ return z.nr.replace(/A$/, " analog"); }).filter(function(v, i, a){ return a.indexOf(v) === i; }).join(", ");
      if (E.behandlungsfallWahl === "beratung"){
        roh = roh.filter(function(z){ return !istSonder(z.nr); });
        hinweise.push("Nr. " + nrSonder + " nicht angesetzt: Im Behandlungsfall ist stattdessen Nr. " + nrWeg + " gewählt (" + geld(sEinmal) + " statt " + geld(sSonder) + ").");
        alternative = {wahl: "sonder", betragGewaehlt: sEinmal, betragAndere: sSonder};
      } else {
        roh = roh.filter(function(z){ return R.einmalImBehandlungsfall.indexOf(z.nr) < 0; });
        hinweise.push("Nr. " + nrWeg + (weg.length > 1 ? " entfallen" : " entfällt") + ": neben Sonderleistungen nur einmal im Behandlungsfall berechenbar, und dies ist nicht der erste Termin.");
        if (sEinmal > sSonder) hinweise.push("Wahlmöglichkeit: Nr. " + nrWeg + " statt der Sonderleistungen ergäbe " + geld(sEinmal) + " statt " + geld(sSonder) + ".");
        alternative = {wahl: "beratung", betragGewaehlt: sSonder, betragAndere: sEinmal};
      }
    }
  }

  // 7 Hinweise zu Paaren
  R.hinweisPaare.forEach(function(p){
    var a = p.a.some(hat);
    if (!a) return;
    if (p.ohne){ if (!p.ohne.some(hat)) hinweise.push(p.text); return; }
    if (p.b.some(hat)) hinweise.push(p.text);
  });

  // 8 Zeilen mit Faktor und Betrag; gleiche Nummern zusammenfassen
  var zeilen = [], idx = {};
  roh.forEach(function(r){
    var z = Z[r.nr], ra = G.RAHMEN[z.rahmen];
    var f = (E.faktoren && E.faktoren[r.nr] != null) ? Number(E.faktoren[r.nr]) : ra.schwelle;
    if (!(f >= 1)) f = 1;
    if (f > ra.max){ f = ra.max; hinweise.push("Nr. " + r.nr.replace(/A$/, " analog") + ": Faktor auf den Höchstsatz " + String(ra.max).replace(".", ",") + " begrenzt."); }
    if (idx[r.nr] != null){
      var alt = zeilen[idx[r.nr]]; alt.anzahl += r.anzahl;
      if (r.zusatz) alt.zusatz = alt.zusatz ? alt.zusatz + "; " + r.zusatz : r.zusatz;
      alt.betrag = Math.round(alt.einzel * alt.anzahl * 100) / 100; return;
    }
    var einzel = goaeBetrag(z.punkte, f, G);
    var begr = (E.begruendungen && E.begruendungen[r.nr]) || "";
    idx[r.nr] = zeilen.length;
    zeilen.push({nr: r.nr, anzeigeNr: z.analog ? z.analog.nr + " analog" : r.nr, text: z.text, analog: z.analog || null,
      punkte: z.punkte, faktor: f, schwelle: ra.schwelle, max: ra.max, anzahl: r.anzahl, zusatz: r.zusatz,
      einzel: einzel, betrag: Math.round(einzel * r.anzahl * 100) / 100,
      begruendung: begr, begruendungFehlt: f > ra.schwelle && !begr.trim()});
  });
  zeilen.forEach(function(z){ if (z.begruendungFehlt) hinweise.push("Nr. " + z.anzeigeNr + ": Faktor über dem Schwellenwert, Begründung fehlt."); });

  var sg = Math.round(zeilen.reduce(function(a, z){ return a + z.betrag * 100; }, 0)) / 100;
  var ausl = (E.auslagen || []).filter(function(a){ return a && a.art && a.betrag > 0; });
  var sa = Math.round(ausl.reduce(function(a, x){ return a + x.betrag * 100; }, 0)) / 100;
  gewaehlt.forEach(function(x){ if (mById[x.id].auslage && !ausl.length) hinweise.push(mById[x.id].label + ": Auslagen (Art und Betrag) fehlen."); });
  return {zeilen: zeilen, alternative: alternative, auslagen: ausl, hinweise: hinweise.filter(function(v, i, a){ return a.indexOf(v) === i; }),
          summeGebuehren: sg, summeAuslagen: sa, gesamt: Math.round((sg + sa) * 100) / 100};
}
if (typeof module !== "undefined") module.exports = {goaeBerechne: goaeBerechne, goaeBetrag: goaeBetrag};
