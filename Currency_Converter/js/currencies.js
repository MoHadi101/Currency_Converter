// Alle unterstützten Währungen. Neue Währung = eine neue Zeile.
// "country" ist der Ländercode für die Flagge (flagcdn.com).
const CURRENCIES = [
    { code: "USD", country: "us", names: { de: "US-Dollar", en: "US Dollar", it: "Dollaro USA", tr: "ABD Doları", ar: "دولار أمريكي" } },
    { code: "EUR", country: "eu", names: { de: "Euro", en: "Euro", it: "Euro", tr: "Euro", ar: "يورو" } },
    { code: "GBP", country: "gb", names: { de: "Britisches Pfund", en: "British Pound", it: "Sterlina Britannica", tr: "İngiliz Sterlini", ar: "جنيه إسترليني" } },
    { code: "JPY", country: "jp", names: { de: "Japanischer Yen", en: "Japanese Yen", it: "Yen Giapponese", tr: "Japon Yeni", ar: "ين ياباني" } },
    { code: "CHF", country: "ch", names: { de: "Schweizer Franken", en: "Swiss Franc", it: "Franco Svizzero", tr: "İsviçre Frangı", ar: "فرنك سويسري" } },
    { code: "CAD", country: "ca", names: { de: "Kanadischer Dollar", en: "Canadian Dollar", it: "Dollaro Canadese", tr: "Kanada Doları", ar: "دولار كندي" } },
    { code: "AUD", country: "au", names: { de: "Australischer Dollar", en: "Australian Dollar", it: "Dollaro Australiano", tr: "Avustralya Doları", ar: "دولار أسترالي" } },
    { code: "CNY", country: "cn", names: { de: "Chinesischer Yuan", en: "Chinese Yuan", it: "Yuan Cinese", tr: "Çin Yuanı", ar: "يوان صيني" } },
    { code: "INR", country: "in", names: { de: "Indische Rupie", en: "Indian Rupee", it: "Rupia Indiana", tr: "Hindistan Rupisi", ar: "روبية هندية" } },
    { code: "TRY", country: "tr", names: { de: "Türkische Lira", en: "Turkish Lira", it: "Lira Turca", tr: "Türk Lirası", ar: "ليرة تركية" } },
    { code: "SYP", country: "sy", names: { de: "Syrisches Pfund", en: "Syrian Pound", it: "Lira Siriana", tr: "Suriye Lirası", ar: "ليرة سورية" } },
    { code: "SAR", country: "sa", names: { de: "Saudi-Riyal", en: "Saudi Riyal", it: "Riyal Saudita", tr: "Suudi Riyali", ar: "ريال سعودي" } },
    { code: "AED", country: "ae", names: { de: "VAE-Dirham", en: "UAE Dirham", it: "Dirham Emirati", tr: "BAE Dirhemi", ar: "درهم إماراتي" } },
    { code: "QAR", country: "qa", names: { de: "Katar-Riyal", en: "Qatari Riyal", it: "Riyal del Qatar", tr: "Katar Riyali", ar: "ريال قطري" } },
    { code: "LBP", country: "lb", names: { de: "Libanesisches Pfund", en: "Lebanese Pound", it: "Lira Libanese", tr: "Lübnan Lirası", ar: "ليرة لبنانية" } },
    { code: "IQD", country: "iq", names: { de: "Irakischer Dinar", en: "Iraqi Dinar", it: "Dinaro Iracheno", tr: "Irak Dinarı", ar: "دينار عراقي" } },
    { code: "RUB", country: "ru", names: { de: "Russischer Rubel", en: "Russian Ruble", it: "Rublo Russo", tr: "Rus Rublesi", ar: "روبل روسي" } },
    { code: "JOD", country: "jo", names: { de: "Jordanischer Dinar", en: "Jordanian Dinar", it: "Dinaro Giordano", tr: "Ürdün Dinarı", ar: "دينار أردني" } },
    { code: "EGP", country: "eg", names: { de: "Ägyptisches Pfund", en: "Egyptian Pound", it: "Lira Egiziana", tr: "Mısır Lirası", ar: "جنيه مصري" } },
    { code: "KWD", country: "kw", names: { de: "Kuwaitischer Dinar", en: "Kuwaiti Dinar", it: "Dinaro Kuwaitiano", tr: "Kuveyt Dinarı", ar: "دينار كويتي" } },
    { code: "SEK", country: "se", names: { de: "Schwedische Krone", en: "Swedish Krona", it: "Corona Svedese", tr: "İsveç Kronu", ar: "كرونا سويدية" } }
];
