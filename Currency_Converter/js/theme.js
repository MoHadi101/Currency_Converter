// Helles oder dunkles Design. Wird im <head> geladen, damit beim Start nichts aufblitzt.
const THEME_KEY = "converter.theme";

function savedTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch { return null; }
}

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
}

function toggleTheme() {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* Speicher gesperrt */ }
}

// Ohne eigene Wahl gilt die Einstellung des Geräts.
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const systemTheme = () => systemDark.matches ? "dark" : "light";
applyTheme(["dark", "light"].includes(savedTheme()) ? savedTheme() : systemTheme());
systemDark.addEventListener("change", () => { if (!savedTheme()) applyTheme(systemTheme()); });
