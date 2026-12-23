// Wechselkurse laden. Ein Abruf (Basis USD) reicht für alle Währungspaare.
// Die API braucht keinen Schlüssel und wird einmal täglich aktualisiert.
const RATES_URL = "https://open.er-api.com/v6/latest/USD";
const RATES_KEY = "converter.rates";

function readSavedRates() {
    try {
        const saved = JSON.parse(localStorage.getItem(RATES_KEY));
        return saved && saved.rates && saved.updated ? saved : null;
    } catch {
        return null;
    }
}

// Ergebnis: { rates, updated, nextUpdate, offline } (Zeiten in Millisekunden)
async function loadRates() {
    const saved = readSavedRates();
    if (saved && Date.now() < saved.nextUpdate) return { ...saved, offline: false };

    try {
        const response = await fetch(RATES_URL, { signal: AbortSignal.timeout(10000) });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (data.result !== "success") throw new Error(data["error-type"] || "API-Fehler");

        const fresh = {
            rates: data.rates,
            updated: data.time_last_update_unix * 1000,
            nextUpdate: data.time_next_update_unix * 1000
        };
        try { localStorage.setItem(RATES_KEY, JSON.stringify(fresh)); } catch { /* Speicher gesperrt */ }
        return { ...fresh, offline: false };
    } catch (error) {
        if (saved) return { ...saved, offline: true };
        throw error;
    }
}

function getRate(rates, from, to) {
    return rates[to] / rates[from];
}
