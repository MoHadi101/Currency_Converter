// Hauptprogramm: verbindet Eingaben, Kurse und Anzeige.
const SETTINGS_KEY = "converter.settings";
const $ = id => document.getElementById(id);

const state = { lang: "de", from: "USD", to: "EUR", data: null, status: "loading" };

function loadSettings() {
    const browserLang = (navigator.language || "de").slice(0, 2);
    if (TRANSLATIONS[browserLang]) state.lang = browserLang;
    try {
        const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {};
        const known = code => CURRENCIES.some(c => c.code === code);
        if (TRANSLATIONS[saved.lang]) state.lang = saved.lang;
        if (known(saved.from)) state.from = saved.from;
        if (known(saved.to)) state.to = saved.to;
    } catch { /* keine oder defekte Einstellungen */ }
}

function saveSettings() {
    const { lang, from, to } = state;
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify({ lang, from, to })); } catch { /* Speicher gesperrt */ }
}

function renderTexts() {
    const t = TRANSLATIONS[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.title = t.title;
    document.querySelectorAll("[data-text]").forEach(el => { el.textContent = t[el.dataset.text]; });
    document.querySelectorAll("[data-label]").forEach(el => { el.setAttribute("aria-label", t[el.dataset.label]); });
    document.querySelectorAll("[data-placeholder]").forEach(el => { el.placeholder = t[el.dataset.placeholder]; });
    $("swap").title = t.swap;
    $("language").value = state.lang;
}

function renderResult() {
    const { lang, from, to, data, status } = state;
    const t = TRANSLATIONS[lang];
    const amount = parseAmount($("amount").value, lang);
    const valid = Number.isFinite(amount);
    const ready = status === "ready";

    $("amount").setAttribute("aria-invalid", String(!valid));
    $("amount-error").hidden = valid;
    $("retry").hidden = status !== "error" && !(ready && data.offline);
    $("result").classList.toggle("is-error", status === "error");
    $("live").hidden = !ready;
    $("live").classList.toggle("is-offline", ready && data.offline);

    $("result-from").textContent = ready && valid ? `${formatAmount(amount, lang)} ${from} =` : "";
    $("result-rate").textContent = "";
    $("rates-info").textContent = "";

    if (status === "loading") {
        $("result-value").textContent = t.loading;
    } else if (status === "error") {
        $("result-value").textContent = t.error;
    } else {
        const rate = getRate(data.rates, from, to);
        $("result-value").textContent = valid ? formatMoney(amount * rate, to, lang) : "–";
        $("result-rate").textContent = `1 ${from} = ${formatRate(rate, lang)} ${to}`;
        $("rates-info").textContent = (data.offline ? t.offline : t.updated)
            .replace("{date}", formatDate(data.updated, lang));
    }
    $("result-value").classList.toggle("is-message", !ready);
}

function render() {
    renderTexts();
    fromPicker.update(state.from, state.lang);
    toPicker.update(state.to, state.lang);
    renderResult();
}

function change(values) {
    Object.assign(state, values);
    saveSettings();
    render();
}

async function refreshRates() {
    if (!state.data) {
        state.status = "loading";
        renderResult();
    }
    try {
        state.data = await loadRates();
        state.status = "ready";
    } catch (error) {
        console.error("Kurse konnten nicht geladen werden:", error);
        state.status = "error";
    }
    renderResult();
}

// Wird auf einer Seite die Währung der anderen gewählt, tauschen beide.
const fromPicker = new CurrencyPicker($("from"), code =>
    change({ from: code, to: code === state.to ? state.from : state.to }));
const toPicker = new CurrencyPicker($("to"), code =>
    change({ to: code, from: code === state.from ? state.to : state.from }));

$("amount").addEventListener("input", renderResult);
$("amount").addEventListener("focus", event => event.target.select());
$("swap").addEventListener("click", () => change({ from: state.to, to: state.from }));
$("language").addEventListener("change", event => change({ lang: event.target.value }));
$("theme").addEventListener("click", toggleTheme);
$("retry").addEventListener("click", refreshRates);

// Kurse auffrischen, wenn jemand zur offenen Seite zurückkehrt oder wieder online ist
document.addEventListener("visibilitychange", () => { if (!document.hidden) refreshRates(); });
window.addEventListener("online", refreshRates);

loadSettings();
render();
refreshRates();
