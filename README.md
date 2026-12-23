# Währungsrechner

Währungsrechner für 21 Währungen in 5 Sprachen, ohne Installation und ohne API-Schlüssel.

**Live-Demo:** https://waehrungsumrechner-app.netlify.app/

## Funktionen

- Umrechnung direkt beim Tippen, auch mit Eingaben wie `12,50` oder `1.000,50`
- Währungen per Suche finden und mit einem Klick tauschen
- Deutsch, Englisch, Italienisch, Türkisch und Arabisch (von rechts nach links)
- Sprache und Währungen bleiben beim nächsten Besuch erhalten
- Ohne Verbindung wird mit den zuletzt geladenen Kursen gerechnet, mit Datumshinweis
- Für Handy und Desktop, vollständig mit der Tastatur bedienbar

## Starten

```bash
git clone https://github.com/MoHadi101/Currency_Converter.git
```

Danach `Currency_Converter/index.html` im Browser öffnen.

## Aufbau

```
Currency_Converter/
├── index.html
├── css/style.css
└── js/
    ├── currencies.js       Währungen und ihre Namen
    ├── translations.js     Texte der Oberfläche
    ├── numbers.js          Zahlen einlesen und formatieren
    ├── rates.js            Kurse laden und zwischenspeichern
    ├── currency-picker.js  Währungsauswahl mit Suche
    └── app.js              Hauptprogramm
```

Eine neue Währung ist eine neue Zeile in `currencies.js`. Für eine neue Sprache kommen Texte in `translations.js`, Namen in `currencies.js`, das Zahlenformat in `numbers.js` und ein Eintrag im Sprachmenü in `index.html` dazu.

## Kurse

Die Kurse stammen vom offenen Zugang der [Exchange Rate API](https://www.exchangerate-api.com) und werden einmal täglich aktualisiert. Der Quellenhinweis auf der Seite ist Nutzungsbedingung. Die Flaggen kommen von [flagcdn.com](https://flagcdn.com).

## Währungen

| Code | Flagge | Währung | Länder |
|------|--------|---------|--------|
| USD | 🇺🇸 | US-Dollar | USA |
| EUR | 🇪🇺 | Euro | Eurozone (inkl. Frankreich) |
| GBP | 🇬🇧 | Britisches Pfund | Großbritannien |
| JPY | 🇯🇵 | Japanischer Yen | Japan |
| CHF | 🇨🇭 | Schweizer Franken | Schweiz |
| CAD | 🇨🇦 | Kanadischer Dollar | Kanada |
| AUD | 🇦🇺 | Australischer Dollar | Australien |
| CNY | 🇨🇳 | Chinesischer Yuan | China |
| INR | 🇮🇳 | Indische Rupie | Indien |
| TRY | 🇹🇷 | Türkische Lira | Türkei |
| SYP | 🇸🇾 | Syrisches Pfund | Syrien |
| SAR | 🇸🇦 | Saudi-Riyal | Saudi-Arabien |
| AED | 🇦🇪 | VAE-Dirham | Vereinigte Arabische Emirate |
| QAR | 🇶🇦 | Katar-Riyal | Katar |
| LBP | 🇱🇧 | Libanesisches Pfund | Libanon |
| IQD | 🇮🇶 | Irakischer Dinar | Irak |
| RUB | 🇷🇺 | Russischer Rubel | Russland |
| JOD | 🇯🇴 | Jordanischer Dinar | Jordanien |
| EGP | 🇪🇬 | Ägyptisches Pfund | Ägypten |
| KWD | 🇰🇼 | Kuwaitischer Dinar | Kuwait |
| SEK | 🇸🇪 | Schwedische Krone | Schweden |
