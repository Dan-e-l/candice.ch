# 🍵 Grundkenntnistest Kanton Zürich – Lern-App

Inoffizielle Lern-App für den **Grundkenntnistest (GKT)** im Einbürgerungsverfahren des Kantons Zürich.
Deutsch mit englischer Hilfe, Schweizer Plakat-Stil, «spill the tea»-Ton.

**👉 App öffnen:** https://dan-e-l.github.io/candice.ch/

## Auf iPhone & Mac installieren
- **iPhone / iPad:** Link in Safari öffnen → Teilen → *Zum Home-Bildschirm*
- **Mac:** Link in Safari öffnen → Ablage → *Zum Dock hinzufügen*

Danach läuft die App offline als eigenständiges Fenster (Progressive Web App).

## Inhalt
- **Alle 350 offiziellen Fragen** wörtlich aus der Fragenliste des Gemeindeamts Kanton Zürich (PDF vom 15.05.2025),
  nach den 5 Themen und den Ebenen Bund / Kanton / Gemeinde.
- **Englische Hilfe** zu allen 350 Fragen und Antworten (EN-Knopf blendet sie ein/aus)
- **Entdecken:** Weg zur Einbürgerung, wichtige Zahlen, Themenübersicht, Gewaltenteilung, Initiative vs. Referendum,
  Zeitstrahl, Schweiz & Kanton Zürich, 3 Säulen, Festkalender, Zuordnungsspiel «Wer ist wer?», Eselsbrücken, Notruf
- **Karten:** Karteikarten mit Gewusst / Nochmal, Fortschritt pro Thema
- **Quiz:** Probeprüfung (50 Fragen, nach Themen gewichtet), Normal, ⚡ Blitz (60 s), Fehler wiederholen, Rangliste
- **Lernliste:** Volltextsuche über alle Fragen mit Antworten

## Quellen
1. Kanton Zürich – [Grundkenntnistest](https://www.zh.ch/de/migration-integration/einbuergerung/grundkenntnistest.html):
   [Fragenliste](https://www.zh.ch/content/dam/zhweb/bilder-dokumente/themen/migration-integration/einbuergerung/gkt/grundkenntnistest_kanton_zuerich.pdf) (350 Fragen, Mai 2025),
   [Broschüre «Einbürgerung»](https://www.zh.ch/content/dam/zhweb/bilder-dokumente/themen/migration-integration/einbuergerung/gkt/broschuere_einbuergerung_grundkenntnistest.pdf) (März 2023)
2. Stadt Zürich – [Lernbroschüre Grundkenntnistest](https://www.stadt-zuerich.ch/content/dam/web/de/aktuell/publikationen/2024/einbuergerung-lernbroschuere-grundkenntnistest/lernbroschuere-grundkenntnistest.pdf) (Dezember 2024)

Anzahl Prüfungsfragen (50) und Bestehensgrenze (30) stammen aus Drittquellen und sind nicht offiziell bestätigt.

## Technik
- Reines HTML/CSS/JS, keine Build-Tools: `index.html`, `app.js`, `questions.js`, `questions-en.js`
- `questions-en.js`: Array `QE`, gleiche Reihenfolge wie `Q`, Format `[Frage EN, [a,b,c,d] EN]` (`null` bei Bild-Antworten)
- Offline über `sw.js` (Service Worker), installierbar über `manifest.webmanifest`
- Hosting: GitHub Pages (Branch `main`, Root)
- Fragen: `Q`-Array in `questions.js`, Format `[Thema+Ebene, Frage, [a,b,c,d], Index richtig]`.
  Thema: D Demokratie, S Sozialstaat, H Geschichte, G Geografie, K Kultur · Ebene: b Bund, k Kanton, g Gemeinde.
  ⚠️ IDs sind Array-Positionen – neue Fragen **nur am Ende anhängen**.
- Nach Änderungen an Dateien die Cache-Version `CACHE` in `sw.js` erhöhen, damit installierte Apps aktualisieren.
- Fortschritt liegt nur im Browser (localStorage: `gkt-known`, `gkt-missed`, `gkt-en`, `gkt-view`, `gkt-best`).
