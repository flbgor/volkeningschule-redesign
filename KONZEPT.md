# Volkeningschule Bielefeld – Redesign-Konzept

Gestaltung: **Variante A „Klar und hell“** – ruhig, hell, freundlich. Die Farben kommen direkt aus dem Schullogo.

Prototyp öffnen: `index.html` im Browser (Doppelklick genügt, kein Server nötig).

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite |
| `offener-ganztag.html` | Unterseite Offener Ganztag |
| `das-sind-wir.html` | Unterseite Das sind wir mit Team-Bereich |
| `kontakt.html` | Unterseite Kontakt |
| `assets/css/style.css` | Gesamtes Design, Tokens ganz oben in `:root` |
| `assets/js/menu.js` | Einziges Script: Burger-Menü und Untermenüs |
| `assets/img/logo-volkeningschule.png` | Schullogo (640 × 365 px) |
| `assets/img/haupteingang.jpg` | Foto des Haupteingangs, Verlaufsbild im Hero der Startseite |

---

## 1. Designkonzept

### Idee
Viel Weiß, feine Linien, ruhige Flächen. Das Logo und echte Fotos der Schule geben den Ton an, die Gestaltung tritt dahinter zurück. Eltern finden in zwei Klicks, was sie brauchen. Wärme entsteht durch runde Formen, das Foto im Bogen und die Sprache, nicht durch Schmuck.

Was die Seite ausmacht:
- **Logofarben als Akzent:** Blau führt (Buttons, Links, Icons), Rot erscheint nur bei „Wichtig“ und bei der Krankmeldung.
- **Verlaufsbild auf der Startseite:** Das Schulfoto füllt die rechte Seite und läuft per CSS-Maske nach links weich ins Weiß aus. Der Titel „Hier wächst Neugier.“ steht im hellen Bereich und bleibt gut lesbar. Auf dem Smartphone steht das Foto oben und läuft nach unten aus. Das jetzige Foto ist nur 580 px breit und wirkt groß etwas weich; für den Livebetrieb braucht es eine Aufnahme ab etwa 1600 px Breite. Die Collage aus drei Hochformaten bleibt im Designsystem als Alternative.
- **Foto im Bogen auf den Unterseiten:** Das Bild im Seitenkopf ist oben rund, ebenfalls mit hellem Kreis dahinter.
- **Icon-Kreise:** Jede Kachel und jeder Fakt hat ein Icon im hellblauen Kreis. Krankmeldung: hellrot mit rotem Icon.
- **Feine Linien statt Schatten:** Karten und Kacheln haben einen 1-px-Rahmen. Schatten gibt es nur beim Überfahren.

### Farbpalette

Blau, Rot und Rosa sind exakt die Farben des Logos. Das vollständige Designsystem mit allen Tokens, Regeln und Bausteinen: https://claude.ai/artifact/G39jBPRQRKr4kAs3LuAhY2

| Rolle | Name | Wert | Kontrast |
|---|---|---|---|
| Überschriften, Text, Fußbereich | Tinte | `#142F52` | 13,5:1 auf Weiß |
| Einleitungen, Nebeninfos | Tinte weich | `#4A5B72` | 6,9:1 auf Weiß |
| Akzent: Buttons, Links, Icons | Blau (Logo) | `#215C9A` | 6,9:1 auf Weiß, Weiß darauf 6,9:1 |
| Icon-Kreise, Datumskreise, CTA | Blau hell | `#E4ECF6` | Blau darauf 5,8:1 |
| Signal: Wichtig, Krankmeldung | Rot (Logo) | `#C10008` | 6,4:1 auf Weiß |
| Wichtiger Hinweis | Rot hell | `#FDE9EB` | Rot darauf 5,5:1 |
| Kleine Akzente auf Tinte | Rosa (Logo) | `#FCBEC3` | nur Deko |
| Seitenhintergrund | Weiß | `#FFFFFF` | – |
| Jeder zweite Abschnitt | Fläche | `#F5F7FB` | Tinte darauf 12,6:1 |
| Rahmen, Trennlinien | Linie | `#DDE4EE` | nur Gliederung |

Alle Bereiche nutzen dasselbe Blau. Sie unterscheiden sich über Überschriften und Bilder, nicht über Farben. Gelb und Grün aus der ersten Fassung sind entfallen, weil sie im Logo nicht vorkommen. Alle Kontraste erfüllen WCAG AA (rechnerisch geprüft).

### Schrift

Eine Familie: **Nunito**. Überschriften in 800, Fließtext in 400, Buttons und Links in 800. Runde Enden und offene Buchstaben passen zum Logo und sind gut für Leseanfänger.

- Über Abschnittstiteln steht eine **Dachzeile**: Großbuchstaben, gesperrt, in Blau (z. B. „STÄDTISCHE GRUNDSCHULE IN BIELEFELD“).
- Grundgröße 18 px, Zeilenabstand 1,65, Textspalten höchstens 65 Zeichen breit.
- Nunito ist frei (Open Font License). **Für den Live-Betrieb lokal einbinden**, nicht über Google Fonts laden (DSGVO).

### Formensprache
- Rundungen: 16 px für Kacheln, 20 px für Karten und Fotos, Pille für Buttons, Badges und Kreise.
- Rahmen 1 px in der Linienfarbe. Der Zweit-Button hat eine Kontur von 1,5 px in Tinte.
- Team-Porträts stehen im Kreis.
- Alle Icons sind als ein Inline-SVG-Sprite angelegt, im selben Strich gezeichnet und per `currentColor` einfärbbar.
- Zeilen für Kinder (Du-Form) stehen als ruhiger Hinweis mit blauer Linie links, nicht mehr in Handschrift.

### Logo
Das echte Logo liegt als PNG im Projekt und erscheint größer als bisher: 104 px hoch ab Desktop, 70 px auf dem Smartphone. Es steht immer auf Weiß, im Fußbereich in einem weißen Feld.

### Barrierefreiheit
- Semantisches HTML mit Landmarken, einer `h1` je Seite, Sprunglink „Zum Inhalt springen“
- Menü per Tastatur bedienbar (`button` mit `aria-expanded`, Escape schließt), deutlich sichtbarer Fokusrahmen in Blau
- Untermenüs öffnen per Klick, nicht per Hover. Zusätzlich hat jede Unterseite eine sichtbare Leiste „Auf dieser Seite“
- Alt-Texte an allen Inhaltsbildern, Tabellen mit Zeilen- und Spaltenköpfen, Formularfelder mit Labels (Rahmen 3,7:1)
- `prefers-reduced-motion` wird beachtet, Navigation funktioniert auch ohne JavaScript

---

## 2. Neue Sitemap

Sechs Hauptpunkte. Fett = im Prototyp gebaut.

```
Startseite
│
├─ 1 Aktuelles
│    ├─ Mitteilungen
│    ├─ Termine
│    ├─ Schulleben (bisher: Allgemeine Aktivitäten)
│    └─ Wettbewerbe
│
├─ 2 Das sind wir
│    ├─ Übersicht und Team  (eine Seite mit Sprungmarken:
│    │   Schulleitung · Sekretariat · Hausmeister · Sozialteam ·
│    │   Kollegium · Schulpflegschaft · Gebäude und Gelände)
│    └─ Förderverein
│
├─ 3 Lernen (bisher: Pädagogisches Profil)
│    ├─ Unser Profil
│    ├─ Unterrichtsentwicklung
│    ├─ Selbstständiges Lernen
│    ├─ Fördern und Fordern
│    ├─ Soziales Lernen
│    ├─ Gemeinsames Lernen
│    └─ Schule im Stadtteil (Kooperationen)
│
├─ 4 Für Eltern
│    ├─ Alles auf einen Blick
│    ├─ Krankmeldung (führt zu Kontakt)
│    ├─ Organisatorisches
│    ├─ Schulanfänger
│    ├─ Weiterführende Schulen
│    ├─ Formularcenter
│    └─ Links und Apps (zwei alte Seiten zusammengelegt)
│
├─ 5 Ganztag
│    └─ Offener Ganztag (eine Seite mit Sprungmarken:
│        Infos für Eltern · Ein Tag in der OGS · Speiseplan ·
│        Konzept · Leitbild · Anmeldung)
│
└─ 6 Kontakt (Krankmeldung · Sekretariat · Nachricht · Anfahrt/Lage)

Fußbereich: Impressum · Datenschutz · Barrierefreiheit
```

**Was sich ändert und warum**
- Die obere Textleiste und die linke Navigation werden zu einer einzigen Leiste.
- „Termine“ und „Schulleben“ wandern unter „Aktuelles“, weil beides zeitbezogen ist. Termine stehen zusätzlich als Kachel und als Block auf der Startseite.
- „Lage“ zieht zu Kontakt, „Förderverein“ zu „Das sind wir“ plus Teaser auf der Startseite.
- Kurze Inhalte (Personen, OGS-Unterpunkte) stehen als Abschnitte auf einer Seite statt auf vielen Einzelseiten. Das spart Klicks, vor allem am Smartphone.
- „Pädagogisches Profil“ heißt im Menü „Lernen“: kürzer und für Eltern verständlicher.

---

## 3. Gliederung der Unterseiten

**Startseite** (gebaut)
1. Hero mit Begrüßung · 2. Schnellzugriff · 3. Aktuelles · 4. Kurzporträt mit vier Schwerpunkten · 5. Nächste Termine · 6. Teaser OGS und Förderverein · 7. Kontakt mit Öffnungszeiten und Karte

**Aktuelles › Mitteilungen**
1. Wichtige Hinweise (angeheftet, hellrot) · 2. Alle Mitteilungen als Karten, neueste zuerst · 3. Filter nach Thema (Schule, OGS, Förderverein) · 4. Archiv nach Schuljahr

**Aktuelles › Termine**
1. Nächste Termine als Liste · 2. Ferien und bewegliche Ferientage · 3. Jahreskalender als PDF · 4. Hinweis auf unterrichtsfreie Tage mit OGS-Betreuung

**Aktuelles › Schulleben**
1. Kurze Einleitung · 2. Berichte mit Foto (Feste, Ausflüge, Projekte) · 3. Feste im Jahreslauf · 4. AGs und Angebote

**Aktuelles › Wettbewerbe**
1. Worum es geht · 2. Aktuelle Wettbewerbe mit Anmeldung · 3. Erfolge und Urkunden · 4. Ansprechperson

**Das sind wir › Übersicht und Team** (gebaut)
1. Seitenkopf · 2. Schulleitung · 3. Sekretariat mit Öffnungszeiten und Hausmeister · 4. Sozialteam mit Eltern-Sprechstunde · 5. Kollegium · 6. Schulpflegschaft · 7. Gebäude und Gelände mit Link zur Anfahrt

**Das sind wir › Förderverein**
1. Was der Verein möglich macht (drei Beispiele) · 2. Mitglied werden (Beitrag, Formular) · 3. Spenden · 4. Vorstand und Kontakt · 5. Aktuelle Projekte

**Lernen › Unser Profil**
1. Leitsatz · 2. Die Schwerpunkte als Kacheln mit Link · 3. Ein Schultag bei uns · 4. Schulprogramm als PDF

**Lernen › Unterrichtsentwicklung**
1. Woran wir gerade arbeiten · 2. Methoden und Materialien · 3. Digitale Medien · 4. Fortbildungen des Kollegiums

**Lernen › Selbstständiges Lernen**
1. Was das heißt · 2. So sieht es im Unterricht aus (Wochenplan, Lernzeit) · 3. Was Eltern zu Hause tun können

**Lernen › Fördern und Fordern**
1. Jedes Kind dort abholen, wo es steht · 2. Förderangebote · 3. Angebote für starke Kinder · 4. Sprachförderung · 5. Ansprechpersonen

**Lernen › Soziales Lernen**
1. Unsere Schulregeln · 2. Klassenrat und Kinderparlament · 3. Streit schlichten · 4. Projekte und Partner

**Lernen › Gemeinsames Lernen**
1. Was Gemeinsames Lernen bedeutet · 2. Wer im Team arbeitet · 3. Unterstützung im Alltag · 4. Fragen und Antworten für Eltern

**Lernen › Schule im Stadtteil**
1. Unsere Partner (Kitas, Vereine, Bücherei, Kirchengemeinden) · 2. Gemeinsame Projekte · 3. Übergang Kita–Schule · 4. Kontakt für neue Kooperationen

**Für Eltern › Alles auf einen Blick**
1. Die fünf häufigsten Fragen als Kacheln · 2. Übersicht aller Eltern-Seiten · 3. Wichtige Ansprechpersonen

**Für Eltern › Organisatorisches**
1. Unterrichtszeiten · 2. Krankmeldung und Beurlaubung · 3. Postmappe und Elternbriefe · 4. Schulweg und Verkehr · 5. Fundsachen · 6. Häufige Fragen

**Für Eltern › Schulanfänger**
1. Willkommen · 2. Anmeldung Schritt für Schritt mit Terminen · 3. Was Ihr Kind schon können sollte – und was nicht · 4. Der erste Schultag · 5. Materialliste · 6. Für Kinder: „Das erwartet dich“ (Du-Form)

**Für Eltern › Weiterführende Schulen**
1. Zeitplan Klasse 4 · 2. Beratungsgespräche · 3. Schulformen kurz erklärt · 4. Infotage der Schulen in Bielefeld · 5. Links

**Für Eltern › Formularcenter**
1. Suche und Filter · 2. Formulare nach Thema (Schule, OGS, Förderverein) als PDF · 3. Hinweis zur Abgabe

**Für Eltern › Links und Apps**
1. Links für Eltern · 2. Links für Kinder (Du-Form) · 3. Empfohlene Lern-Apps mit Altersangabe · 4. Tipps zur Medienzeit

**Ganztag › Offener Ganztag** (gebaut)
1. Seitenkopf · 2. Infos für Eltern (Zeiten, Ferien, Kosten, Abholen) · 3. Ein Tag in der OGS · 4. Speiseplan · 5. Konzept · 6. Leitbild · 7. Anmeldung

**Kontakt** (gebaut)
1. Drei Kontaktwege · 2. Kind krankmelden in drei Schritten · 3. Sekretariat mit Öffnungszeiten und „Direkt zur richtigen Person“ · 4. Kontaktformular · 5. Lage und Anfahrt mit Karte

**Impressum · Datenschutz · Barrierefreiheit**
Rechtstexte in klarer Gliederung. Die Erklärung zur Barrierefreiheit ist für öffentliche Stellen Pflicht.

---

## 4. Anpassen und nach WordPress übertragen

- **Farben, Schrift, Abstände, Rundungen:** alle als Custom Properties in `:root` am Anfang von `style.css`. Dieselben Werte lassen sich 1:1 in die `theme.json` eines Block-Themes übernehmen.
- **Bereichsklassen:** Die Klassen am `<body>` (`theme-start`, `theme-ogs`, `theme-wir`, `theme-kontakt`) sind noch vorhanden, ändern in Variante A aber keine Farben mehr. Sie können als Haken für spätere Anpassungen bleiben.
- **Bilder tauschen:** Über jedem Bild steht ein Kommentar `<!-- BILD: dateiname.jpg – … -->` mit empfohlenem Format. Die Form entsteht per CSS (`maske--bogen`, `--kreis`, `--kissen`, `--halb`), die Fotos selbst bleiben rechteckig.
- **Dateien verlinken:** Stellen für PDFs sind mit `<!-- DATEI: … -->` markiert.
- **Bausteine:** Die CSS-Klassen sind als wiederverwendbare Bausteine angelegt (`kachel`, `card`, `person`, `termin`, `fakt`, `schritte`, `cta`, `kindertext`) und entsprechen späteren Block-Vorlagen.

---

## 5. Annahmen

1. **Kontaktdaten:** Verwendet werden die Nummern aus dem Auftrag (0521 / 557 99 16 0, Fax … 15). Jede Stelle trägt den HTML-Kommentar „bitte prüfen“. Auf der alten Seite steht weiterhin 0521 / 51 88 89 0.
2. **Platzhalter:** Namen, Öffnungszeiten, Sprechzeiten, OGS-Zeiten und Kosten, Speiseplan, Termine, Konzepttexte und der Ablauf der Krankmeldung sind erfunden und sichtbar mit `[PLATZHALTER]` markiert. Es wurden keine Personennamen erfunden.
3. **Ferientermin:** Weihnachtsferien NRW ab 23.12.2026 ist aus dem Gedächtnis eingetragen und mit „bitte prüfen“ markiert.
4. **Porträts:** Die Team-Fotos sind Unsplash-Beispielbilder fremder Personen. Auf der Seite steht dazu ein deutlicher Hinweis. Für Personen ohne Foto gibt es eine gezeichnete Silhouette.
5. **Kinderfotos:** Nur Aufnahmen von hinten, von oben oder Hände. Für echte Fotos braucht die Schule Einwilligungen der Eltern.
6. **Logo und Schulfoto:** Das Logo liegt als PNG im Projekt (aus der gelieferten Datei verkleinert). Für gestochen scharfe Darstellung wäre eine Vektordatei (SVG) besser. Das Foto des Haupteingangs ist nur 580 px breit und wurde vom Rahmen der alten Seite befreit. Für die echte Seite wird ein größeres Foto ab etwa 1200 px Breite gebraucht.
7. **Karte:** Gezeichneter Platzhalter mit Link zu OpenStreetMap. Für die echte Karte ist eine Zwei-Klick-Lösung vorgesehen, damit ohne Zustimmung keine Daten an Dritte gehen.
8. **Kontaktformular:** Nur Gestaltung, ohne Versand.
9. **Links mit `href="#"`** führen zu Seiten, die im Prototyp noch nicht gebaut sind.
10. **Klassen 1a–4b** im Kollegium sind eine Annahme (zweizügig).
11. **Gendern:** Paarformen und neutrale Begriffe („Klassenlehrkraft“, „Elternvertreterinnen und Elternvertreter“), keine Sonderzeichen. Das liest sich am leichtesten und funktioniert mit Vorleseprogrammen.
12. **Fortbildungstag 09.11.2026:** Als Beispiel für einen hervorgehobenen Hinweis übernommen, obwohl der Termin bereits vorbei ist.
