// Wechselkurse laden. Ein Abruf (Basis USD) reicht für alle Währungspaare.
// Quelle: github.com/fawazahmed0/exchange-api (CC0, ohne Schlüssel, täglich neu).
// Die zweite Adresse ist die Reserve, falls die erste ausfällt.
const RATES_URLS = [
    "https://latest.currency-api.pages.dev/v1/currencies/usd.min.json",
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json"
];
const RATES_KEY = "converter.rates.v2";
const RATES_MAX_AGE = 60 * 60 * 1000;

function readSavedRates() {
    try {
        const saved = JSON.parse(localStorage.getItem(RATES_KEY));
        return saved && saved.rates && saved.updated ? saved : null;
    } catch {
        return null;
    }
}

function readRates(data) {
    const rates = {};
    for (const { code } of CURRENCIES) {
        const rate = data.usd[code.toLowerCase()];
        if (!(rate > 0)) throw new Error(`Kein Kurs für ${code}`);
        rates[code] = rate;
    }
    // Syrien hat 2026 zwei Nullen gestrichen, die Quelle nennt noch alte Pfund.
    if (rates.SYP > 1000) rates.SYP /= 100;
    return rates;
}

async function fetchRates(url) {
    const response = await fetch(url, { cache: "no-cache", signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return { rates: readRates(data), updated: Date.parse(data.date), loaded: Date.now() };
}

// Ergebnis: { rates, updated, loaded, offline } (Zeiten in Millisekunden)
async function loadRates() {
    const saved = readSavedRates();
    if (saved && Date.now() - saved.loaded < RATES_MAX_AGE) return { ...saved, offline: false };

    let lastError;
    for (const url of RATES_URLS) {
        try {
            const fresh = await fetchRates(url);
            try { localStorage.setItem(RATES_KEY, JSON.stringify(fresh)); } catch { /* Speicher gesperrt */ }
            return { ...fresh, offline: false };
        } catch (error) {
            lastError = error;
        }
    }
    if (saved) return { ...saved, offline: true };
    throw lastError;
}

function getRate(rates, from, to) {
    return rates[to] / rates[from];
}
