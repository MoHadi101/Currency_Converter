// Durchsuchbare Währungsauswahl, bedienbar mit Maus, Touch und Tastatur.
function flagUrl(currency) {
    return `https://flagcdn.com/${currency.country}.svg`;
}

// Auf Touch-Geräten soll die Tastatur erst beim Antippen des Suchfelds kommen.
const touchDevice = matchMedia("(pointer: coarse)");

// Kleinschreibung ohne Akzente, damit "turk" auch "Türkische Lira" findet.
function searchable(text) {
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ı/g, "i");
}

class CurrencyPicker {
    constructor(root, onChange) {
        this.root = root;
        this.onChange = onChange;
        this.button = root.querySelector(".picker-button");
        this.panel = root.querySelector(".picker-panel");
        this.search = root.querySelector(".picker-search");
        this.list = root.querySelector(".picker-list");
        this.empty = root.querySelector(".picker-empty");
        this.active = -1;

        this.button.addEventListener("click", () => this.panel.hidden ? this.open() : this.close());
        this.search.addEventListener("input", () => this.renderList());
        this.panel.addEventListener("keydown", event => this.onKeydown(event));
        this.list.addEventListener("mousedown", event => event.preventDefault());
        this.list.addEventListener("click", event => {
            const option = event.target.closest("[role=option]");
            if (option) this.choose(option.dataset.code);
        });
        root.querySelector(".picker-close").addEventListener("click", () => this.close());
        root.querySelector(".picker-backdrop").addEventListener("click", () => this.close());
        document.addEventListener("pointerdown", event => {
            if (!root.contains(event.target)) this.close(false);
        });
        root.addEventListener("focusout", event => {
            if (event.relatedTarget && !root.contains(event.relatedTarget)) this.close(false);
        });
    }

    // Anzeige an Währung und Sprache anpassen
    update(code, lang) {
        this.code = code;
        this.lang = lang;
        const currency = CURRENCIES.find(c => c.code === code);
        this.root.querySelector(".picker-flag").src = flagUrl(currency);
        this.root.querySelector(".picker-code").textContent = code;
        this.root.querySelector(".picker-name").textContent = currency.names[lang];
        if (!this.panel.hidden) this.renderList();
    }

    open() {
        this.panel.hidden = false;
        this.root.classList.add("open");
        this.button.setAttribute("aria-expanded", "true");
        this.lockPage();
        this.search.value = "";
        this.renderList();
        (touchDevice.matches ? this.panel : this.search).focus();
    }

    close(returnFocus = true) {
        if (this.panel.hidden) return;
        this.panel.hidden = true;
        this.root.classList.remove("open");
        this.button.setAttribute("aria-expanded", "false");
        this.unlockPage();
        if (returnFocus) this.button.focus({ preventScroll: true });
    }

    // Auf dem Handy liegt die Auswahl als Blatt über der Seite. Die Seite dahinter
    // wird festgehalten, sonst scrollt sie statt der Liste (vor allem auf dem iPhone).
    lockPage() {
        this.locked = getComputedStyle(this.panel).position === "fixed";
        if (!this.locked) return;
        this.pageScroll = window.scrollY;
        document.body.style.top = `-${this.pageScroll}px`;
        document.documentElement.classList.add("page-locked");
    }

    unlockPage() {
        if (!this.locked) return;
        this.locked = false;
        document.documentElement.classList.remove("page-locked");
        document.body.style.top = "";
        window.scrollTo(0, this.pageScroll);
    }

    choose(code) {
        this.close();
        this.onChange(code);
    }

    renderList() {
        const query = searchable(this.search.value.trim());
        const matches = CURRENCIES.filter(c =>
            searchable([c.code, ...Object.values(c.names)].join(" ")).includes(query));

        this.list.replaceChildren(...matches.map(currency => {
            const option = document.createElement("li");
            option.id = `${this.list.id}-${currency.code}`;
            option.dataset.code = currency.code;
            option.setAttribute("role", "option");
            option.setAttribute("aria-selected", String(currency.code === this.code));

            const flag = document.createElement("img");
            flag.src = flagUrl(currency);
            flag.alt = "";
            const code = document.createElement("strong");
            code.textContent = currency.code;
            const name = document.createElement("span");
            name.textContent = currency.names[this.lang];
            option.append(flag, code, name);
            return option;
        }));

        this.empty.hidden = matches.length > 0;
        const selected = matches.findIndex(c => c.code === this.code);
        this.setActive(query || selected === -1 ? 0 : selected);
    }

    setActive(index) {
        const options = [...this.list.children];
        this.active = options.length ? (index + options.length) % options.length : -1;
        options.forEach((option, i) => option.classList.toggle("active", i === this.active));
        const current = options[this.active];
        if (current) {
            this.search.setAttribute("aria-activedescendant", current.id);
            current.scrollIntoView({ block: "nearest" });
        } else {
            this.search.removeAttribute("aria-activedescendant");
        }
    }

    onKeydown(event) {
        if (event.key === "Enter" && event.target.closest(".picker-close")) return;
        if (event.key === "ArrowDown") this.setActive(this.active + 1);
        else if (event.key === "ArrowUp") this.setActive(this.active - 1);
        else if (event.key === "Enter") {
            const option = this.list.children[this.active];
            if (option) this.choose(option.dataset.code);
        } else if (event.key === "Escape") this.close();
        else return;
        event.preventDefault();
    }
}
