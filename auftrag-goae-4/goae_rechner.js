// GOÄ-Rechner für den Sprechstundenbrief, Version 4 (Referenz der Cowork-Sitzung, 01.01.2027).
// Reine Funktion ohne Seiteneffekte: goaeBerechne(eingabe, G) -> {zeilen, alternative, auslagen, hinweise, summeGebuehren, summeAuslagen, gesamt, luecken, belege, mass}
// G ist der Inhalt von data/goae.json. Alle Zahlen und Regeln kommen aus G; hier steht kein Betrag.
//
// eingabe = {
//   beratung: "keine" | "kurz" | "ab10" | "ab20",
//   nr34Bestaetigt: bool,            // Voraussetzungen der Nr. 34 ausdrücklich bestätigt
//   ersterTermin: bool,              // erster Termin im Behandlungsfall (Monat, dieselbe Erkrankung)
//   behandlungsfallWahl: "sonder" | "beratung",  // nur wenn nicht erster Termin: Sonderleistungen (Voreinstellung) oder stattdessen Nr. 1 und 5
//   untersuchung: "keine" | "symptom" | "voll",
//   neuro: bool, brief: bool, scores: bool,
//   sono: ["Achillessehne rechts", ...],              // untersuchte Strukturen (Namen für die Rechnung)
//   sonoAnzahl: 0..4,                                   // Auftrag GOÄ 3, optional: Zahl der berechneten Organe; ohne sie zählen die Namen
//   duplex: bool,                                       // Duplex-Verfahren zusätzlich angewandt
//   massnahmen: [{id, variante, anzahl, ort}],          // aus G.MASSNAHMEN
//   auslagen: [{art, betrag}],                          // Euro
//   faktoren: {"255": 3.5}, begruendungen: {"255": "..."}
//
//   Auftrag GOÄ 2 (alles optional; fehlt es, bleibt das Ergebnis wie in Version 1):
//   begruendungen: {"1": "freier Text"} oder {"1": {grund: "zeit", felder: {anlass: "..."}}}   // Grund aus G.BEGRUENDUNGEN
//   beratungMinuten: 35,                                // eingetragene Dauer der Beratung
//   neuroBereiche: ["reflexe", "motorik"],              // bei Nr. 800 untersuchte Bereiche aus G.PRUEFUNGEN.neuro.bereiche
//   dokumentiert: {                                     // was der Brief hergibt, unabhängig von Abwahlen
//     sono: [...], duplex: bool, score: bool, befund: true | false | null (null = nicht bekannt, keine Prüfung),
//     neuroBereiche: [...], massnahmen: ["verband"], voroperation: "Text", bildgebung: "MRT, Röntgen" }
// }
// Ergebnis zusätzlich: luecken, belege, mass = Listen von {id, nr, text}. Die Texte stehen in G.PRUEFUNGEN.texte.
// Je Zeile zusätzlich: grund, begruendungFehlend (Bezeichnungen der fehlenden Angaben).
function goaeBetrag(punkte, faktor, G){
  // Cent genau: Punktzahl x Punktwert (Cent) x Faktor, kaufmännisch gerundet
  var cent = punkte * G._GOAE_META.punktwertCent * faktor;
  return Math.round(cent + 1e-7) / 100;
}
// Gruppe des Begründungskatalogs für eine Ziffer, oder null.
function goaeGruende(nr, G){
  var B = G.BEGRUENDUNGEN;
  if (!B || !B.gruppen) return null;
  for (var i = 0; i < B.gruppen.length; i++) if (B.gruppen[i].ziffern.indexOf(nr) >= 0) return B.gruppen[i];
  return null;
}
// Begründung einer Zeile: freier Text, oder Grund aus dem Katalog mit den Angaben aus dem Fall.
// kontext liefert Werte für Felder mit "quelle"; eine eigene Angabe geht vor.
function goaeBegruendung(nr, eintrag, kontext, G){
  var leer = {text: "", frei: false, grund: "", fehlend: [], werte: {}, bedingung: ""};
  if (typeof eintrag === "string") return {text: eintrag, frei: true, grund: "", fehlend: [], werte: {}, bedingung: ""};
  if (!eintrag || !eintrag.grund) return leer;
  var gr = goaeGruende(nr, G);
  var g = gr ? gr.gruende.filter(function(x){ return x.id === eintrag.grund; })[0] : null;
  if (!g) return leer;
  var werte = {}, fehlend = [];
  g.felder.forEach(function(f){
    var v = eintrag.felder ? eintrag.felder[f.id] : null;
    v = v == null ? "" : String(v).trim();
    if (!v && f.quelle && kontext && kontext[f.quelle] != null) v = String(kontext[f.quelle]).trim();
    if (!v) fehlend.push(f.label);
    werte[f.id] = v;
  });
  var text = fehlend.length ? "" : g.text.replace(/\{(\w+)\}/g, function(_, k){ return werte[k]; });
  return {text: text, frei: false, grund: g.id, fehlend: fehlend, werte: werte, bedingung: g.bedingung || ""};
}
// Nennt eine freie Begründung eine Tatsache? Wörter mit Leerstamm und Füllwörter zählen nicht.
function goaeOhneTatsache(text, G){
  var B = G.BEGRUENDUNGEN;
  if (!B || !B.leerstaemme) return false;
  var woerter = String(text).toLowerCase().replace(/[^a-zäöüß0-9]+/g, " ").trim().split(" ").filter(Boolean);
  var rest = woerter.filter(function(w){
    if ((B.fuellwoerter || []).indexOf(w) >= 0) return false;
    return !B.leerstaemme.some(function(st){ return w.indexOf(st) === 0; });
  });
  return rest.length < (B.restMindest || 2);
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
  var PR = G.PRUEFUNGEN || null;
  var bereichLabel = function(id){ var b = PR && PR.neuro ? PR.neuro.bereiche.filter(function(x){ return x.id === id; })[0] : null; return b ? b.label : id; };
  var einzig = function(v, i, a){ return a.indexOf(v) === i; };
  var neuroGewaehlt = (E.neuroBereiche || []).filter(Boolean).filter(einzig);
  if (E.neuro) add("800", 1, neuroGewaehlt.map(bereichLabel).join(", "));
  if (E.brief) add("75");
  if (E.scores) add("857");

  // 2 Sonographie: erste Struktur, dann höchstens drei weitere
  //   Auftrag GOÄ 3: Mit E.sonoAnzahl zählt die gewählte Zahl der Organe; die Namen in E.sono
  //   benennen sie nur noch für die Rechnung. Ohne E.sonoAnzahl gilt wie bisher die Zahl der Namen.
  var sonoNamen = (E.sono || []).filter(Boolean);
  var sonoNachZahl = E.sonoAnzahl != null && E.sonoAnzahl !== "";
  var nSono = sonoNachZahl ? Math.max(0, Math.floor(Number(E.sonoAnzahl)) || 0) : sonoNamen.length;
  var sonoUntersucht = Math.max(nSono, sonoNamen.length);
  var sono = [];
  for (var si = 0; si < nSono; si++) sono.push(sonoNamen[si] || "");
  if (sono.length){
    add(R.sonoErste, 1, sono[0], "sono");
    var weitere = sono.slice(1, 1 + R.sonoWeitereMax);
    if (weitere.length) add(R.sonoWeitere, weitere.length, weitere.filter(Boolean).join(", "), "sono");
    if (sonoUntersucht > 1 + R.sonoWeitereMax && sono.length >= 1 + R.sonoWeitereMax)
      hinweise.push("Sonographie: mehr als " + (1 + R.sonoWeitereMax) + " Strukturen. Berechnet sind " + R.sonoErste + " und " + R.sonoWeitereMax + " mal " + R.sonoWeitere + "; der Mehraufwand kann über einen höheren Faktor mit Begründung berücksichtigt werden.");
  }
  if (E.duplex){
    if (sono.length) add(R.sonoDuplex, 1, "", "sono");
    else hinweise.push("Der Duplex-Zuschlag ist nur zusammen mit einer Ultraschalluntersuchung berechenbar.");
  }

  // 3 Maßnahmen
  var ohneNummer = [], ohneOrt = [];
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
    if (m.ort && !String(x.ort || "").trim()) ohneOrt.push(m.label);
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
  var minuten = (E.beratungMinuten != null && E.beratungMinuten !== "" && Number(E.beratungMinuten) > 0) ? Number(E.beratungMinuten) : null;
  var DOK = E.dokumentiert || null;
  var sonoBerechnet = Math.min(sono.length, 1 + R.sonoWeitereMax);
  var kontextVon = function(r){ return {
    beratungMinuten: minuten == null ? "" : String(minuten).replace(".", ","),
    sonoAnzahl: sonoUntersucht ? String(sonoUntersucht) : "", sonoListe: sonoNamen.join(", "), sonoBerechnet: sono.length ? String(sonoBerechnet) : "",
    voroperation: DOK && DOK.voroperation ? DOK.voroperation : "", bildgebung: DOK && DOK.bildgebung ? DOK.bildgebung : "",
    ort: r.zusatz || "" }; };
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
    var bg = goaeBegruendung(r.nr, E.begruendungen ? E.begruendungen[r.nr] : null, kontextVon(r), G);
    var begr = bg.text || "";
    idx[r.nr] = zeilen.length;
    zeilen.push({nr: r.nr, anzeigeNr: z.analog ? z.analog.nr + " analog" : r.nr, text: z.text, analog: z.analog || null,
      punkte: z.punkte, faktor: f, schwelle: ra.schwelle, max: ra.max, anzahl: r.anzahl, zusatz: r.zusatz,
      einzel: einzel, betrag: Math.round(einzel * r.anzahl * 100) / 100,
      begruendung: begr, begruendungFehlt: f > ra.schwelle && !begr.trim(),
      grund: bg.grund, begruendungFrei: bg.frei, begruendungFehlend: bg.fehlend, begruendungWerte: bg.werte, begruendungBedingung: bg.bedingung});
  });
  // Ist ein Grund gewählt und nur unvollständig, steht die Einzelheit in der Maßprüfung.
  zeilen.forEach(function(z){ if (z.begruendungFehlt && !z.grund) hinweise.push("Nr. " + z.anzeigeNr + ": Faktor über dem Schwellenwert, Begründung fehlt."); });

  var sg = Math.round(zeilen.reduce(function(a, z){ return a + z.betrag * 100; }, 0)) / 100;
  var ausl = (E.auslagen || []).filter(function(a){ return a && a.art && a.betrag > 0; });
  var sa = Math.round(ausl.reduce(function(a, x){ return a + x.betrag * 100; }, 0)) / 100;
  gewaehlt.forEach(function(x){ if (mById[x.id].auslage && !ausl.length) hinweise.push(mById[x.id].label + ": Auslagen (Art und Betrag) fehlen."); });

  // 9 Prüfungen (Auftrag GOÄ 2): dokumentiert und nicht berechnet, berechnet und Beleg prüfen, Faktoren.
  //   Nur mit G.PRUEFUNGEN; die Angaben zum Brief nur mit E.dokumentiert.
  var luecken = [], belege = [], mass = [];
  if (PR){
    var TX = PR.texte || {};
    var txt = function(key, w){ return String(TX[key] || key).replace(/\{(\w+)\}/g, function(_, k){ return w && w[k] != null ? w[k] : ""; }); };
    var auf = function(liste, id, nr, w){ liste.push({id: id, nr: nr || "", text: txt(id, w)}); };
    var hatZeile = function(nr){ return zeilen.some(function(z){ return z.nr === nr; }); };
    var undListe = function(a){ return a.length > 1 ? a.slice(0, -1).join(", ") + " und " + a[a.length - 1] : a.join(""); };
    var BR = PR.beratung || {}, NE = PR.neuro || null;
    var chipName = function(c){ return (BR.chipLabel && BR.chipLabel[c]) || c; };
    var chipVon = function(min){ return min >= ((BR.chipAb || {}).ab20 || 20) ? "ab20" : (min >= ((BR.chipAb || {}).ab10 || 10) ? "ab10" : "kurz"); };

    // 9a Lücken
    if (DOK){
      var dokSono = (DOK.sono || []).filter(Boolean);
      if (sonoNachZahl){ if (dokSono.length > nSono) auf(luecken, "luecke_sono_zahl", R.sonoErste, {n: dokSono.length, m: nSono}); }
      else dokSono.forEach(function(s){ if (sono.indexOf(s) < 0) auf(luecken, "luecke_sono", R.sonoErste, {struktur: s}); });
      if (DOK.duplex && !E.duplex) auf(luecken, "luecke_duplex", R.sonoDuplex);
      if (DOK.score && !E.scores) auf(luecken, "luecke_score", "857");
      var dokBereiche = (DOK.neuroBereiche || []).filter(Boolean).filter(einzig);
      if (NE && !E.neuro && dokBereiche.length >= NE.mindest) auf(luecken, "luecke_neuro", NE.ziffer, {n: dokBereiche.length, liste: dokBereiche.map(bereichLabel).join(", ")});
      (DOK.massnahmen || []).forEach(function(id){ if (mById[id] && !hat(id)) auf(luecken, "luecke_massnahme", "", {label: mById[id].label}); });
      if (DOK.befund === true && (!E.untersuchung || E.untersuchung === "keine")) auf(luecken, "luecke_untersuchung", "");
    }
    if (E.beratung === "kurz" && minuten == null && E.ersterTermin) auf(luecken, "luecke_beratung_dauer", "");
    if (minuten != null && E.beratung && E.beratung !== "keine"){
      var soll = chipVon(minuten), rang = {kurz: 0, ab10: 1, ab20: 2};
      if (rang[soll] > rang[E.beratung]) auf(luecken, "luecke_beratung_chip", "", {min: kontextVon({}).beratungMinuten, chip: chipName(E.beratung)});
      if (rang[soll] < rang[E.beratung]) auf(belege, "beleg_beratung_chip", "", {min: kontextVon({}).beratungMinuten, chip: chipName(E.beratung)});
    }

    // 9b Belege
    if (PR.voll && hatZeile(PR.voll.ziffer)) auf(belege, "beleg_voll", PR.voll.ziffer);
    if (NE && hatZeile(NE.ziffer)){
      if (neuroGewaehlt.length < NE.mindest) auf(belege, "beleg_neuro_zahl", NE.ziffer, {n: neuroGewaehlt.length, mindest: NE.mindest, alle: NE.bereiche.map(function(b){ return b.label; }).join(", ")});
      if (DOK){
        var nichtImBrief = neuroGewaehlt.filter(function(b){ return (DOK.neuroBereiche || []).indexOf(b) < 0; });
        if (nichtImBrief.length) auf(belege, "beleg_neuro_brief", NE.ziffer, {liste: nichtImBrief.map(bereichLabel).join(", ")});
      }
    }
    if (DOK){
      if (hatZeile(R.sonoDuplex) && !DOK.duplex) auf(belege, "beleg_duplex", R.sonoDuplex);
      if (hatZeile("857") && !DOK.score) auf(belege, "beleg_score", "857");
      if (sonoNachZahl){ if (nSono > (DOK.sono || []).filter(Boolean).length) auf(belege, "beleg_sono_zahl", R.sonoErste, {m: nSono, n: (DOK.sono || []).filter(Boolean).length}); }
      else sono.forEach(function(s){ if ((DOK.sono || []).indexOf(s) < 0) auf(belege, "beleg_sono", R.sonoErste, {struktur: s}); });
      // befund === null heißt: für diesen Anlass nicht bekannt, keine Prüfung
      ["5", "7"].forEach(function(nr){ if (hatZeile(nr) && DOK.befund === false) auf(belege, "beleg_untersuchung", nr, {nr: nr}); });
      var nichtGenannt = gewaehlt.filter(function(x){ return (DOK.massnahmen || []).indexOf(x.id) < 0; }).map(function(x){ return mById[x.id].label; }).filter(einzig);
      if (nichtGenannt.length) auf(belege, "beleg_massnahme", "", {liste: nichtGenannt.join(", ")});
    }
    // Die Rechnung muss die untersuchten Organe nennen.
    var sonoBenannt = sono.slice(0, 1 + R.sonoWeitereMax).filter(Boolean).length, sonoZeilen = Math.min(sono.length, 1 + R.sonoWeitereMax);
    if (sonoNachZahl && sonoBenannt < sonoZeilen) auf(belege, "beleg_sono_namen", R.sonoErste, {k: sonoBenannt, m: sonoZeilen});
    ohneOrt.filter(einzig).forEach(function(l){ auf(belege, "beleg_ort", "", {label: l}); });
    if ((E.auslagen || []).some(function(a){ return a && (!!String(a.art || "").trim()) !== (a.betrag > 0); })) auf(belege, "beleg_auslage", "");

    // 9c Maß
    var ueber = zeilen.filter(function(z){ return z.faktor > z.schwelle; });
    ueber.forEach(function(z){
      if (z.grund && z.begruendungFehlend.length){ auf(mass, "mass_unvollstaendig", z.nr, {nr: z.anzeigeNr, liste: z.begruendungFehlend.join(", ")}); return; }
      if (z.begruendungFrei && z.begruendung.trim() && goaeOhneTatsache(z.begruendung, G)) auf(mass, "mass_leer", z.nr, {nr: z.anzeigeNr});
      if (z.grund && z.begruendungBedingung === "sonoMehr" && sonoUntersucht <= sonoBerechnet) auf(mass, "mass_bedingung_sonoMehr", z.nr, {nr: z.anzeigeNr});
      if (z.grund && z.grund === BR.zeitGrund && BR.zeitAb && BR.zeitAb[z.nr] != null){
        var m = parseFloat(String(z.begruendungWerte[BR.zeitFeld] || "").replace(",", "."));
        if (m > 0 && m < BR.zeitAb[z.nr]) auf(mass, "mass_zeit_knapp", z.nr, {nr: z.anzeigeNr, min: String(m).replace(".", ","), ab: BR.zeitAb[z.nr]});
      }
    });
    var nachText = {};
    ueber.forEach(function(z){ var k = z.begruendung.trim().toLowerCase().replace(/\s+/g, " "); if (k) (nachText[k] = nachText[k] || []).push(z.anzeigeNr); });
    Object.keys(nachText).forEach(function(k){ if (nachText[k].length > 1) auf(mass, "mass_doppelt", "", {liste: undListe(nachText[k])}); });
    var steigerbar = zeilen.filter(function(z){ return z.max > z.schwelle; });
    if (steigerbar.length >= (PR.alleUeberSchwelleAb || 3) && steigerbar.every(function(z){ return z.faktor > z.schwelle; })) auf(mass, "mass_alle", "", {n: steigerbar.length});
    // Auslöser: nur ein Hinweis, den Faktor setzt der Arzt. Für Nr. 1 neben Sonderleistungen steht der Hinweis schon in den Hinweisen.
    zeilen.forEach(function(z){
      if (z.faktor > z.schwelle || !BR.zeitAb || BR.zeitAb[z.nr] == null) return;
      if (minuten != null && BR.ausloeser && BR.ausloeser[z.nr] != null && minuten >= BR.ausloeser[z.nr]) auf(mass, "mass_ausloeser_zeit", z.nr, {nr: z.anzeigeNr, min: kontextVon({}).beratungMinuten});
      if (DOK && DOK.voroperation && String(DOK.voroperation).trim()) auf(mass, "mass_ausloeser_vorgeschichte", z.nr, {nr: z.anzeigeNr});
    });
  }
  return {zeilen: zeilen, alternative: alternative, auslagen: ausl, hinweise: hinweise.filter(function(v, i, a){ return a.indexOf(v) === i; }),
          summeGebuehren: sg, summeAuslagen: sa, gesamt: Math.round((sg + sa) * 100) / 100,
          luecken: luecken, belege: belege, mass: mass};
}
// Rechnungstext (Auftrag GOÄ 4): nur der Leistungsteil nach § 12 GOÄ, zum Einfügen in eine Briefvorlage.
// erg = Ergebnis von goaeBerechne; angaben = {datum: "TT.MM.JJJJ", diagnose: "..."}; Wortlaut aus G.RECHNUNG.
// Ergebnis: {text, fehlt: [Nummern ohne Begründung], beleg: bool, hinweise: [Texte für die Anzeige neben der Schaltfläche]}
function goaeRechnungText(erg, angaben, G){
  var W = G.RECHNUNG, A = angaben || {};
  if (!W) return {text: "", fehlt: [], beleg: false, hinweise: []};
  var fuell = function(vorlage, w){ return String(vorlage).replace(/\{(\w+)\}/g, function(_, k){ return w[k] != null ? w[k] : ""; }); };
  var geld = function(v){ return (Math.round(v * 100) / 100).toFixed(2).replace(".", ",") + " €"; };
  var fach = function(f){ return Number(f).toFixed(1).replace(".", ","); };
  var z = [W.titel], fehlt = [];
  if (A.datum) z.push(fuell(W.datum, {datum: A.datum}));
  if (A.diagnose && String(A.diagnose).trim()) z.push(fuell(W.diagnose, {diagnose: String(A.diagnose).trim()}));
  z.push("");
  erg.zeilen.forEach(function(r){
    var bez = r.text + (r.zusatz ? fuell(W.zusatz, {zusatz: r.zusatz}) : "");
    if (r.analog) bez += fuell(W.analog, {nr: r.analog.nr}) + (r.analog.bezeichnung ? fuell(W.analogBezeichnung, {bezeichnung: r.analog.bezeichnung}) : "");
    z.push(fuell(W.zeile, {nr: r.anzeigeNr, bezeichnung: bez, anzahl: r.anzahl > 1 ? fuell(W.anzahl, {n: r.anzahl}) : "", faktor: fach(r.faktor), betrag: geld(r.betrag)}));
    if (r.faktor > r.schwelle){
      var b = (r.begruendung || "").trim();
      if (!b) fehlt.push(r.anzeigeNr);
      z.push(fuell(W.begruendung, {text: b || W.begruendungLeer}));
    }
  });
  z.push("");
  z.push(fuell(W.summe, {betrag: geld(erg.summeGebuehren)}));
  erg.auslagen.forEach(function(a){ z.push(fuell(W.auslage, {art: a.art, betrag: geld(a.betrag)})); });
  z.push(fuell(W.gesamt, {betrag: geld(erg.gesamt)}));
  var beleg = erg.auslagen.some(function(a){ return a.betrag > W.belegAb; });
  var hinweise = [];
  if (!erg.zeilen.length && !erg.auslagen.length) hinweise.push(W.hinweisLeer);
  if (fehlt.length) hinweise.push(fuell(W.hinweisFehlt, {liste: fehlt.join(", ")}));
  if (beleg) hinweise.push(W.hinweisBeleg);
  return {text: z.join("\n"), fehlt: fehlt, beleg: beleg, hinweise: hinweise};
}
if (typeof module !== "undefined") module.exports = {goaeRechnungText: goaeRechnungText, goaeBerechne: goaeBerechne, goaeBetrag: goaeBetrag, goaeGruende: goaeGruende, goaeBegruendung: goaeBegruendung, goaeOhneTatsache: goaeOhneTatsache};
