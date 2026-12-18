#!/usr/bin/env python3
# Prueft, dass Abrechnungswerte nur aus den Daten kommen.
#
# Regeln fuer app.html:
#   (a) Betraege (1.234 € / 1234 €) in Zeichenketten des Codes.
#       Ausgenommen sind die Argumente von window._fx(...) — dort steht der
#       Betrag als Rueckfall im Text und wird zur Laufzeit neu gerechnet.
#   (b) DRG-Namen (Muster Buchstabe-Ziffer-Ziffer-Buchstabe) im Anzeigetext,
#       also zwischen > und < einer JSX-Zeile.
#   (c) Jahreszahlen in den Datennamen des Laders (katalog2026, erloes2026 …).
#       Erlaubt ist allein die Konstante window.ABRECHNUNGSJAHR.
#   (d) Feste Jahreszahlen im JSX-Anzeigetext und in JSX-Zeichenketten-Attributen
#       (Ueberschriften, Beschriftungen). Nur Bericht, kein Abbruch: Fundstellen
#       koennen zu einem noch offenen Auftrag gehoeren.
#
# Danach die Trefferliste der JSON-Dateien: dort gehoeren Betraege und
# DRG-Namen hin; die Liste zeigt nur, wo sie stehen.
#
# Aufruf: python3 scripts/check_single_source.py [pfad/zur/app.html]
import io, os, re, sys, json, glob

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ZIEL = sys.argv[1] if len(sys.argv) > 1 else os.path.join(WURZEL, "app.html")

BETRAG = re.compile(r"(?:\d{1,3}(?:\.\d{3})+|\d{3,6})\s*€")
DRGNAME = re.compile(r"\b[A-Z]\d{2}[A-Z]\b")
STRING = re.compile(r"\"(?:[^\"\\\n]|\\.)*\"|'(?:[^'\\\n]|\\.)*'")
FX = re.compile(r"window\._fx\(\s*(\"(?:[^\"\\]|\\.)*\"|'(?:[^'\\]|\\.)*')")
JSXTEXT = re.compile(r">([^<>\n]*)<")
CODEZEICHEN = (";", "//", "function", "var ", "=>")
JAHRNAME = re.compile(r"[\"'](?:katalog|erloes)(?:19|20)\d\d[\"']|[\"'][a-z_]*(?:19|20)\d\d\.json[\"']")
JAHRTEXT = re.compile(r"\b(?:19|20)\d\d\b")
JSXATTR = re.compile(r"\b([a-zA-Z][a-zA-Z0-9]*)=\"((?:[^\"\\\n]|\\.)*)\"")

def zeile(text, pos):
    return text.count("\n", 0, pos) + 1

quelle = io.open(ZIEL, encoding="utf-8").read()

# _fx-Argumente ausblenden, Laenge erhalten (Zeilennummern bleiben richtig)
maskiert = list(quelle)
for m in FX.finditer(quelle):
    a, b = m.span(1)
    for i in range(a, b):
        if maskiert[i] != "\n":
            maskiert[i] = " "
maskiert = "".join(maskiert)

treffer = {"a": [], "b": [], "c": [], "d": []}

for m in STRING.finditer(maskiert):
    if BETRAG.search(m.group(0)):
        treffer["a"].append((zeile(maskiert, m.start()), m.group(0).strip()[:100]))

for m in JSXTEXT.finditer(quelle):
    # JS-Ausdruecke in geschweiften Klammern sind kein Anzeigetext; was darin
    # steht, pruefen die Regeln (a) und (c) beziehungsweise die Helfer.
    text = re.sub(r"\{[^{}]*\}", "", m.group(1))
    if any(z in text for z in CODEZEICHEN):
        continue
    if DRGNAME.search(text):
        treffer["b"].append((zeile(quelle, m.start()), text.strip()[:100]))
    if JAHRTEXT.search(text):
        treffer["d"].append((zeile(quelle, m.start()), text.strip()[:100]))

# (d) auch in JSX-Attributen: titel="OPS-Code Zuordnung 2026" steht nicht
# zwischen > und <, ist aber genauso Anzeigetext.
for m in JSXATTR.finditer(quelle):
    if JAHRTEXT.search(m.group(2)):
        treffer["d"].append((zeile(quelle, m.start()), m.group(0).strip()[:100]))
treffer["d"].sort()

for m in JAHRNAME.finditer(quelle):
    treffer["c"].append((zeile(quelle, m.start()), m.group(0)))

name = os.path.basename(ZIEL)
titel = {"a": "Beträge in Zeichenketten des Codes (außer window._fx)",
         "b": "DRG-Namen im JSX-Anzeigetext",
         "c": "Jahreszahlen in Datennamen",
         "d": "Feste Jahreszahlen im JSX-Anzeigetext (nur Bericht)"}
summe = 0
for k in ("a", "b", "c"):
    print("(%s) %s: %d Treffer" % (k, titel[k], len(treffer[k])))
    for z, t in treffer[k]:
        print("    %s:%d  %s" % (name, z, t))
    summe += len(treffer[k])

print("(d) %s: %d Treffer" % (titel["d"], len(treffer["d"])))
for z, t in treffer["d"]:
    print("    %s:%d  %s" % (name, z, t))

print("")
print("JSON-Trefferliste (dort gehören die Werte hin):")
for pfad in sorted(glob.glob(os.path.join(WURZEL, "data", "*.json"))):
    roh = io.open(pfad, encoding="utf-8").read()
    print("    %-22s Beträge: %4d · DRG-Namen: %4d" %
          (os.path.basename(pfad), len(BETRAG.findall(roh)), len(DRGNAME.findall(roh))))

print("")
print("Ergebnis: %d Treffer in %s (zuzüglich %d Jahreszahlen aus (d), ohne Abbruch)"
      % (summe, name, len(treffer["d"])))
sys.exit(1 if summe else 0)
