// Zahlen einlesen und anzeigen, passend zur gewählten Sprache.
const LOCALES = { de: "de-DE", en: "en-GB", it: "it-IT", tr: "tr-TR", ar: "ar-u-nu-latn" };

// Versteht "1.000,50", "1,000.50", "12,5", "1 000" und arabische Ziffern.
// Gibt NaN zurück, wenn die Eingabe keine Zahl ist.
function parseAmount(text, lang) {
    let s = text
        .replace(/[٠-٩]/g, d => d.charCodeAt(0) - 0x0660)
        .replace(/٫/g, ".")
        .replace(/٬/g, "")
        .replace(/[\s'’]/g, "");
    if (!/^[\d.,]*\d[\d.,]*$/.test(s)) return NaN;

    const lastSeparator = Math.max(s.lastIndexOf("."), s.lastIndexOf(","));
    if (lastSeparator === -1) return Number(s);

    const separator = s[lastSeparator];
    const other = separator === "." ? "," : ".";
    const groupSeparator = lang === "en" || lang === "ar" ? "," : ".";
    const looksGrouped = /^[1-9]\d{0,2}([.,]\d{3})+$/.test(s) && !s.includes(other);
    const repeated = s.indexOf(separator) !== lastSeparator;

    // "1.000" ist auf Deutsch tausend, auf Englisch eins.
    if (looksGrouped && (repeated || separator === groupSeparator)) {
        return Number(s.replace(/[.,]/g, ""));
    }
    if (repeated) return NaN;
    return Number(s.slice(0, lastSeparator).replace(/[.,]/g, "") + "." + s.slice(lastSeparator + 1));
}

// Kleine Beträge bekommen mehr Stellen, damit nicht "0,00" dasteht.
function formatMoney(value, code, lang) {
    const small = value > 0 && value < 1;
    const digits = small ? { maximumSignificantDigits: 4 } : {};
    return new Intl.NumberFormat(LOCALES[lang], {
        style: "currency", currency: code, currencyDisplay: "code", ...digits
    }).format(value);
}

function formatRate(value, lang) {
    return new Intl.NumberFormat(LOCALES[lang], { maximumSignificantDigits: 6 }).format(value);
}

function formatAmount(value, lang) {
    return new Intl.NumberFormat(LOCALES[lang], { maximumFractionDigits: 10 }).format(value);
}

function formatDate(ms, lang) {
    return new Intl.DateTimeFormat(LOCALES[lang], { dateStyle: "long", timeZone: "UTC" }).format(ms);
}
