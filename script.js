const $ = id => document.getElementById(id);

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mvkrgrwo";

// Lista de locais acessíveis em Natal/RN
const places = [
    {
        name: "IFRN Campus Natal-Zona Norte",
        type: "educacao",
        category: "Educação",
        address: "Rua Brusque, 2926 • Conj. Santa Catarina, Potengi, Natal/RN",
        description: "Campus equipado com rampas de acesso, banheiros adaptados, piso tátil e atendimento especializado do NAPNE.",
        lat: -5.7518,
        lng: -35.2591,
        features: ["rampa", "banheiro", "piso"],
        labels: ["Rampa de acesso", "Banheiro acessível", "Piso tátil", "NAPNE"]
    },
    {
        name: "IFRN Campus Natal-Central (CNAT)",
        type: "educacao",
        category: "Educação",
        address: "Av. Senador Salgado Filho, 1559 • Tirol, Natal/RN",
        description: "Estrutura acadêmica e esportiva com rampas, elevadores, piso tátil, sanitários adaptados e núcleo de inclusão (NAPNE).",
        lat: -5.8117,
        lng: -35.2036,
        features: ["rampa", "banheiro", "piso", "elevador"],
        labels: ["Rampa de acesso", "Banheiro acessível", "Piso tátil", "Elevador"]
    },
    {
        name: "IFRN Campus Natal-Centro Histórico",
        type: "educacao",
        category: "Educação",
        address: "Rua das Donzelas, 135 • Rocas, Natal/RN",
        description: "Unidade educacional com rampas de acesso, elevador, banheiros adaptados e acompanhamento pedagógico inclusivo.",
        lat: -5.7758,
        lng: -35.2032,
        features: ["rampa", "banheiro", "elevador"],
        labels: ["Rampa de acesso", "Banheiro acessível", "Elevador"]
    },
    {
        name: "Parque das Dunas (Bosque dos Namorados)",
        type: "lazer",
        category: "Lazer",
        address: "Av. Alm. Alexandrino de Alencar, s/n • Tirol, Natal/RN",
        description: "Conta com parque infantil inclusivo, trilhas acessíveis e sanitários adaptados.",
        lat: -5.8136,
        lng: -35.1924,
        features: ["rampa", "banheiro"],
        labels: ["Rampa de acesso", "Banheiro acessível", "Brinquedos inclusivos"]
    },
    {
        name: "Parque da Cidade Dom Nivaldo Monte",
        type: "lazer",
        category: "Lazer",
        address: "Av. Omar O'Grady, s/n • Candelária, Natal/RN",
        description: "Rotas pavimentadas para cadeirantes com acesso aos mirantes, torre e sanitários.",
        lat: -5.8455,
        lng: -35.2286,
        features: ["rampa", "banheiro", "elevador"],
        labels: ["Rampa de acesso", "Banheiro acessível", "Elevador"]
    },
    {
        name: "Museu Câmara Cascudo (UFRN)",
        type: "cultura",
        category: "Cultura",
        address: "Av. Hermes da Fonseca, 1398 • Tirol, Natal/RN",
        description: "Dispõe de plataforma elevatória, rampas, 4 sanitários acessíveis, piso tátil e peças táteis.",
        lat: -5.8016,
        lng: -35.2016,
        features: ["rampa", "banheiro", "piso", "elevador"],
        labels: ["Rampa de acesso", "Banheiro acessível", "Piso tátil", "Elevador"]
    },
    {
        name: "Biblioteca Pública Câmara Cascudo",
        type: "cultura",
        category: "Cultura",
        address: "Rua Potengi, 535 • Petrópolis, Natal/RN",
        description: "Prédio histórico revitalizado com elevadores, plataformas elevatórias e rampas de acesso.",
        lat: -5.7869,
        lng: -35.1983,
        features: ["rampa", "banheiro", "elevador"],
        labels: ["Rampa de acesso", "Banheiro acessível", "Elevador"]
    },
    {
        name: "Centro Estadual de Reabilitação (CERAE/RN)",
        type: "saude",
        category: "Saúde",
        address: "Av. Alm. Alexandrino de Alencar, 1900 • Tirol, Natal/RN",
        description: "Referência estadual em reabilitação e órteses/próteses, com rampas e banheiros adaptados.",
        lat: -5.8095,
        lng: -35.1948,
        features: ["rampa", "banheiro", "piso"],
        labels: ["Rampa de acesso", "Banheiro acessível", "Piso tátil"]
    },
    {
        name: "Hospital Universitário Onofre Lopes (HUOL/UFRN)",
        type: "saude",
        category: "Saúde",
        address: "Av. Nilo Peçanha, 620 • Petrópolis, Natal/RN",
        description: "Ambulatórios e prédio hospitalar equipados com elevadores, rampas e sinalização acessível.",
        lat: -5.7862,
        lng: -35.1927,
        features: ["rampa", "banheiro", "piso", "elevador"],
        labels: ["Rampa de acesso", "Banheiro acessível", "Piso tátil", "Elevador"]
    },
    {
        name: "Arena das Dunas",
        type: "lazer",
        category: "Lazer",
        address: "Av. Prudente de Morais, 5121 • Lagoa Nova, Natal/RN",
        description: "Estrutura 100% acessível com elevadores, rampas, banheiros adaptados e sala sensorial TEA.",
        lat: -5.8268,
        lng: -35.2124,
        features: ["rampa", "banheiro", "piso", "elevador"],
        labels: ["Rampa de acesso", "Banheiro acessível", "Piso tátil", "Elevador"]
    },
    {
        name: "Central do Cidadão (Via Direta)",
        type: "servico",
        category: "Serviço público",
        address: "Av. Sen. Salgado Filho, 2233 • Lagoa Nova, Natal/RN",
        description: "Atendimento público com Projeto Central Acolhe, rampas, elevadores e sanitários adaptados.",
        lat: -5.8398,
        lng: -35.2098,
        features: ["rampa", "banheiro", "elevador"],
        labels: ["Rampa de acesso", "Banheiro acessível", "Elevador"]
    },
    {
        name: "Praia de Ponta Negra (Natal Praia Inclusiva)",
        type: "lazer",
        category: "Lazer",
        address: "Av. Erivan França • Ponta Negra, Natal/RN",
        description: "Esteiras de acesso à areia, tendas de apoio e cadeiras anfíbias gratuitas aos fins de semana.",
        lat: -5.8759,
        lng: -35.1743,
        features: ["rampa"],
        labels: ["Rampa de acesso", "Esteira na areia", "Cadeira anfíbia"]
    }
];

let mapInstance = null;
let markersLayer = null;

function getFilteredPlaces() {
    const q = $("placeSearch").value.trim().toLocaleLowerCase("pt-BR");
    const type = $("placeType").value;
    const feature = $("placeFeature").value;
    return places.filter(p =>
        (type === "todos" || p.type === type) &&
        (feature === "todos" || p.features.includes(feature)) &&
        `${p.name} ${p.address} ${p.description} ${p.labels.join(" ")}`.toLocaleLowerCase("pt-BR").includes(q)
    );
}

function updateMapMarkers(filtered) {
    if (!mapInstance || !markersLayer || typeof L === "undefined") return;
    markersLayer.clearLayers();

    const goldIcon = L.divIcon({
        className: "",
        html: '<div class="nsb-pin"></div>',
        iconSize: [24, 24],
        iconAnchor: [12, 24],
        popupAnchor: [0, -24]
    });

    const bounds = [];
    filtered.forEach(p => {
        if (typeof p.lat !== "number" || typeof p.lng !== "number") return;
        const query = encodeURIComponent(`${p.name} Natal RN`);
        const popupHtml = `
            <div style="font-family: Inter, Arial, sans-serif; max-width: 220px;">
                <strong style="color:#123b5d; font-size: 13px;">${p.name}</strong>
                <p style="margin: 6px 0; font-size: 11px; color: #425563;">${p.description}</p>
                <a href="https://www.google.com/maps/search/?api=1&query=${query}" target="_blank" rel="noopener" style="font-size: 11px; font-weight: 700; color: #9a7b00;">Abrir no Google Maps ↗</a>
            </div>
        `;
        L.marker([p.lat, p.lng], { icon: goldIcon }).bindPopup(popupHtml).addTo(markersLayer);
        bounds.push([p.lat, p.lng]);
    });

    if (bounds.length > 1) {
        mapInstance.fitBounds(bounds, { padding: [36, 36] });
    } else if (bounds.length === 1) {
        mapInstance.setView(bounds[0], 15);
    }
}

function initMapIfNeeded() {
    if (mapInstance || typeof L === "undefined") return;
    mapInstance = L.map("natalMap").setView([-5.812, -35.21], 12);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap'
    }).addTo(mapInstance);
    markersLayer = L.layerGroup().addTo(mapInstance);
}

function renderPlaces() {
    const filtered = getFilteredPlaces();

    $("placeList").innerHTML = filtered.length
        ? filtered.map(p => {
            const query = encodeURIComponent(`${p.name} Natal RN`);
            const shareText = encodeURIComponent(`Local acessível em Natal/RN: ${p.name} (${p.address}) - ${p.labels.join(", ")}. Veja mais no Natal Sem Barreiras: ${window.location.href}`);
            return `<article class="place-card"><div class="place-top"><span class="place-category">${p.category}</span><span aria-hidden="true">⌖</span></div><h3>${p.name}</h3><p>${p.description}<br>${p.address}</p><div class="place-tags">${p.labels.map(l => `<span>${l}</span>`).join("")}</div><div class="place-actions"><a href="https://www.google.com/maps/search/?api=1&query=${query}" target="_blank" rel="noopener">Ver no Google Maps ↗</a><a class="place-share-btn" href="https://api.whatsapp.com/send?text=${shareText}" target="_blank" rel="noopener" aria-label="Compartilhar ${p.name} no WhatsApp">Compartilhar</a></div></article>`;
        }).join("")
        : '<div class="empty-state">Nenhum local encontrado. Tente mudar os filtros.</div>';

    updateMapMarkers(filtered);
}

["placeSearch", "placeType", "placeFeature"].forEach(id =>
    $(id)?.addEventListener(id === "placeSearch" ? "input" : "change", renderPlaces)
);
renderPlaces();

// Alternar exclusivamente entre Lista de locais e Mapa interativo
const viewListBtn = $("viewListBtn");
const viewMapBtn = $("viewMapBtn");
const placeListEl = $("placeList");
const mapContainerEl = $("mapContainer");

function setDirectoryView(mode) {
    const isMap = mode === "map";

    viewListBtn?.classList.toggle("active", !isMap);
    viewListBtn?.setAttribute("aria-pressed", String(!isMap));

    viewMapBtn?.classList.toggle("active", isMap);
    viewMapBtn?.setAttribute("aria-pressed", String(isMap));

    if (placeListEl) {
        placeListEl.hidden = isMap;
        placeListEl.style.display = isMap ? "none" : "";
    }

    if (mapContainerEl) {
        mapContainerEl.hidden = !isMap;
        mapContainerEl.style.display = isMap ? "block" : "none";
    }

    if (isMap) {
        initMapIfNeeded();
        setTimeout(() => {
            mapInstance?.invalidateSize();
            updateMapMarkers(getFilteredPlaces());
        }, 120);
    }
}

setDirectoryView("list");

viewListBtn?.addEventListener("click", () => setDirectoryView("list"));
viewMapBtn?.addEventListener("click", () => setDirectoryView("map"));

// Efeito Ripple (onda ao clicar) nos botões e atalhos
document.addEventListener("click", e => {
    if (document.body.classList.contains("ht-pause-animations")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = e.target.closest(".btn, .view-btn, .theme-toggle, .footer-pill, .ht-tool-card, .ht-dock-btn, .place-share-btn, .channel-item");
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement("span");
    ripple.className = "nsb-ripple";
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

    target.querySelectorAll(".nsb-ripple").forEach(el => el.remove());
    target.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());
});

let toastTimer;
function showToast(message) {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Compartilhamento rápido no rodapé
$("shareWhatsappBtn")?.addEventListener("click", () => {
    const text = encodeURIComponent(`Conheça o Natal Sem Barreiras, portal desenvolvido por estudantes do IFRN Natal-Zona Norte sobre acessibilidade e locais inclusivos em Natal/RN: ${window.location.href}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank", "noopener");
});

$("copyLinkBtn")?.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Link copiado para a área de transferência");
    } catch {
        showToast("Não foi possível copiar o link automaticamente");
    }
});

let fontSize = 16;
document.querySelector('[data-action="font-up"]')?.addEventListener("click", () => {
    fontSize = Math.min(22, fontSize + 1);
    document.documentElement.style.setProperty("--base", `${fontSize}px`);
    showToast("Texto ampliado");
});

function toggleSpeech(onEnd) {
    if (!("speechSynthesis" in window)) {
        showToast("A leitura por voz não está disponível neste navegador");
        return false;
    }
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
        onEnd?.();
        return false;
    }
    const utterance = new SpeechSynthesisUtterance(document.querySelector("main").innerText);
    utterance.lang = "pt-BR";
    utterance.rate = 0.95;
    utterance.onend = onEnd;
    speechSynthesis.speak(utterance);
    return true;
}

$("readPage")?.addEventListener("click", function () {
    const started = toggleSpeech(() => { this.textContent = "Ouvir conteúdo"; });
    this.textContent = started ? "Parar leitura" : "Ouvir conteúdo";
});

// Envio do formulário de barreiras
$("reportForm")?.addEventListener("submit", async e => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const btn = $("submitReportBtn");
    const msg = $("formMessage");
    const data = Object.fromEntries(new FormData(form));
    const date = new Date().toLocaleString("pt-BR");

    const reports = JSON.parse(localStorage.getItem("natalsembarreiras_reports") || "[]");
    reports.push({ ...data, date });
    localStorage.setItem("natalsembarreiras_reports", JSON.stringify(reports));

    btn.disabled = true;
    msg.textContent = "Enviando relato...";

    try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                _subject: `Novo relato de barreira: ${data.category}`,
                Nome: data.name || "Anônimo",
                Tipo_de_barreira: data.category,
                Local: data.location,
                Descricao: data.description,
                Data_envio: date
            })
        });

        if (!res.ok) throw new Error("Falha no envio");

        form.reset();
        msg.textContent = "Relato enviado com sucesso para nossa equipe. Obrigado por contribuir!";
        showToast("Relato enviado!");
    } catch {
        msg.textContent = "Não foi possível enviar online agora, mas uma cópia ficou salva neste dispositivo.";
        showToast("Erro ao enviar, tente novamente");
    } finally {
        btn.disabled = false;
    }
});

// Menu mobile
const menu = $("mainNav"), menuToggle = $("menuToggle");
const setMenu = open => {
    menu.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menuToggle.textContent = open ? "×" : "☰";
};
menuToggle?.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

// Painel de acessibilidade, tema escuro e filtros de daltonismo
(() => {
    const drawer = $("htA11yDrawer");
    const guideBar = $("htReadingGuideBar");
    const maskTop = $("htReadingMaskTop");
    const maskBottom = $("htReadingMaskBottom");
    const magTooltip = $("htMagnifierTooltip");
    const themeToggle = $("themeToggle");

    $("htOpenA11y")?.addEventListener("click", () => { drawer.hidden = !drawer.hidden; });
    $("htCloseA11y")?.addEventListener("click", () => { drawer.hidden = true; });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && drawer) drawer.hidden = true; });

    const isOverText = rect => {
        if (!rect?.width || !rect?.height) return false;
        const points = [
            [rect.left + rect.width * .25, rect.top + rect.height * .25],
            [rect.left + rect.width * .75, rect.top + rect.height * .25],
            [rect.left + rect.width * .5, rect.top + rect.height * .5],
            [rect.left + rect.width * .25, rect.top + rect.height * .75],
            [rect.left + rect.width * .75, rect.top + rect.height * .75]
        ];
        return points.some(([x, y]) =>
            document.elementsFromPoint(x, y).some(el =>
                !el.closest(".ht-floating-dock, [vw], .ht-a11y-drawer") &&
                Array.from(el.childNodes).some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim())
            )
        );
    };

    const updateButtonsTransparency = () => {
        const dock = document.querySelector(".ht-floating-dock");
        if (dock) dock.classList.toggle("is-transparent", isOverText(dock.getBoundingClientRect()));

        const vwContainer = document.querySelector("div[vw].enabled");
        const vwButton = document.querySelector("[vw-access-button]");
        if (vwContainer) {
            const rect = vwButton?.offsetWidth ? vwButton.getBoundingClientRect() : vwContainer.getBoundingClientRect();
            vwContainer.classList.toggle("is-transparent", isOverText(rect));
        }
    };

    ["scroll", "resize", "load"].forEach(evt => window.addEventListener(evt, updateButtonsTransparency, { passive: true }));
    [600, 1500].forEach(ms => setTimeout(updateButtonsTransparency, ms));

    const cbModes = [
        { cls: "", name: "Padrão" },
        { cls: "cb-protanopia", name: "Protanopia" },
        { cls: "cb-deuteranopia", name: "Deuteranopia" },
        { cls: "cb-tritanopia", name: "Tritanopia" },
        { cls: "cb-grayscale", name: "Escala de Cinza" }
    ];

    const satModes = [
        { cls: "", name: "Normal" },
        { cls: "sat-high", name: "Alta saturação" },
        { cls: "sat-low", name: "Baixa saturação" }
    ];

    const state = {
        fontSize: 0, lineHeight: 0, letterSpacing: 0,
        colorBlind: 0, saturation: 0,
        darkMode: false, contrast: false, readableFont: false, boldText: false,
        siteReader: false, readingMode: false, readingMask: false,
        readingGuide: false, highlightLinks: false, magnifier: false,
        hideImages: false, pauseAnimations: false, muteSounds: false
    };

    const toggleClasses = {
        darkMode: "dark-mode",
        contrast: "high-contrast",
        readableFont: "readable-font",
        boldText: "ht-bold-text",
        readingMode: "ht-reading-mode",
        highlightLinks: "ht-highlight-links",
        hideImages: "ht-hide-images",
        pauseAnimations: "ht-pause-animations"
    };

    const updateCardUI = (tool, active, dots = "") => {
        document.querySelector(`[data-ht-tool="${tool}"]`)?.classList.toggle("active", active);
        const dotEl = $(`dot-${tool}`);
        if (dotEl) dotEl.textContent = dots;
    };

    const syncColorFilters = () => {
        const root = document.documentElement;
        root.classList.remove("cb-protanopia", "cb-deuteranopia", "cb-tritanopia", "cb-grayscale", "sat-high", "sat-low");
        const cb = cbModes[state.colorBlind];
        const sat = satModes[state.saturation];
        if (cb.cls) root.classList.add(cb.cls);
        if (sat.cls) root.classList.add(sat.cls);

        updateCardUI("colorBlind", state.colorBlind > 0, state.colorBlind > 0 ? cb.name : "");
        const cbSectionBtn = $("cbSectionBtn");
        if (cbSectionBtn) cbSectionBtn.textContent = `Modo: ${cb.name}`;

        updateCardUI("saturation", state.saturation > 0, state.saturation > 0 ? sat.name : "");
        const satSectionBtn = $("satSectionBtn");
        if (satSectionBtn) satSectionBtn.textContent = `Saturação: ${sat.name}`;
    };

    const cycleColorBlind = (announce = false) => {
        state.colorBlind = (state.colorBlind + 1) % cbModes.length;
        if (state.colorBlind > 0) state.saturation = 0;
        syncColorFilters();
        if (announce) showToast(`Filtro de daltonismo: ${cbModes[state.colorBlind].name}`);
    };

    const cycleSaturation = (announce = false) => {
        state.saturation = (state.saturation + 1) % satModes.length;
        if (state.saturation > 0) state.colorBlind = 0;
        syncColorFilters();
        if (announce) showToast(`Saturação: ${satModes[state.saturation].name}`);
    };

    const applyDarkMode = (enabled, save = true) => {
        state.darkMode = enabled;
        document.body.classList.toggle("dark-mode", enabled);
        if (enabled && state.contrast) {
            state.contrast = false;
            document.body.classList.remove("high-contrast");
            updateCardUI("contrast", false);
        }
        updateCardUI("darkMode", enabled);
        if (themeToggle) {
            themeToggle.setAttribute("aria-pressed", String(enabled));
            themeToggle.setAttribute("aria-label", enabled ? "Desativar modo escuro" : "Ativar modo escuro");
            themeToggle.textContent = enabled ? "Modo claro" : "Modo escuro";
        }
        if (save) localStorage.setItem("natalsembarreiras_darkmode", enabled ? "1" : "0");
    };

    const applyHighContrast = enabled => {
        state.contrast = enabled;
        document.body.classList.toggle("high-contrast", enabled);
        if (enabled && state.darkMode) {
            applyDarkMode(false, false);
        }
        updateCardUI("contrast", enabled);
    };

    if (localStorage.getItem("natalsembarreiras_darkmode") === "1") {
        applyDarkMode(true, false);
    }

    themeToggle?.addEventListener("click", () => {
        applyDarkMode(!state.darkMode);
        showToast(state.darkMode ? "Modo escuro ativado" : "Modo claro ativado");
    });

    document.querySelector('[data-action="contrast"]')?.addEventListener("click", () => {
        applyHighContrast(!state.contrast);
        showToast("Preferência de contraste atualizada");
    });

    document.querySelector('[data-action="colorblind"]')?.addEventListener("click", () => cycleColorBlind(true));
    document.querySelector('[data-action="saturation"]')?.addEventListener("click", () => cycleSaturation(true));

    document.addEventListener("mousemove", e => {
        if (state.readingGuide && guideBar) guideBar.style.top = `${e.clientY}px`;
        if (state.readingMask && maskTop && maskBottom) {
            maskTop.style.height = `${Math.max(0, e.clientY - 70)}px`;
            maskBottom.style.top = `${Math.min(window.innerHeight, e.clientY + 70)}px`;
        }
        if (state.magnifier && magTooltip) {
            const el = document.elementFromPoint(e.clientX, e.clientY);
            const text = el && !el.closest(".ht-a11y-drawer") ? el.innerText?.trim() : "";
            if (text && text.length < 220) {
                magTooltip.hidden = false;
                magTooltip.textContent = text;
                magTooltip.style.left = `${Math.min(window.innerWidth - 360, e.clientX + 16)}px`;
                magTooltip.style.top = `${Math.min(window.innerHeight - 120, e.clientY + 16)}px`;
            } else {
                magTooltip.hidden = true;
            }
        }
    });

    document.querySelectorAll(".ht-tool-card").forEach(btn => {
        btn.addEventListener("click", () => {
            const tool = btn.dataset.htTool;

            if (tool === "darkMode") {
                applyDarkMode(!state.darkMode);
            } else if (tool === "contrast") {
                applyHighContrast(!state.contrast);
            } else if (tool === "colorBlind") {
                cycleColorBlind(true);
            } else if (tool === "saturation") {
                cycleSaturation(true);
            } else if (toggleClasses[tool]) {
                state[tool] = !state[tool];
                document.body.classList.toggle(toggleClasses[tool], state[tool]);
                updateCardUI(tool, state[tool]);
            } else if (tool === "fontSize") {
                state.fontSize = (state.fontSize + 1) % 4;
                document.documentElement.style.setProperty("--base", `${16 + state.fontSize * 2}px`);
                updateCardUI(tool, state.fontSize > 0, "•".repeat(state.fontSize));
            } else if (tool === "lineHeight" || tool === "letterSpacing") {
                const prefix = tool === "lineHeight" ? "ht-line" : "ht-space";
                state[tool] = (state[tool] + 1) % 3;
                document.body.classList.remove(`${prefix}-1`, `${prefix}-2`);
                if (state[tool]) document.body.classList.add(`${prefix}-${state[tool]}`);
                updateCardUI(tool, state[tool] > 0, "•".repeat(state[tool]));
            } else if (tool === "siteReader") {
                state.siteReader = toggleSpeech(() => { state.siteReader = false; updateCardUI(tool, false); });
                updateCardUI(tool, state.siteReader);
            } else if (tool === "readingMask") {
                state.readingMask = !state.readingMask;
                if (maskTop && maskBottom) maskTop.hidden = maskBottom.hidden = !state.readingMask;
                updateCardUI(tool, state.readingMask);
            } else if (tool === "readingGuide") {
                state.readingGuide = !state.readingGuide;
                if (guideBar) guideBar.hidden = !state.readingGuide;
                updateCardUI(tool, state.readingGuide);
            } else if (tool === "magnifier") {
                state.magnifier = !state.magnifier;
                if (!state.magnifier && magTooltip) magTooltip.hidden = true;
                updateCardUI(tool, state.magnifier);
            } else if (tool === "muteSounds") {
                state.muteSounds = !state.muteSounds;
                if (state.muteSounds && "speechSynthesis" in window) speechSynthesis.cancel();
                document.querySelectorAll("audio, video").forEach(m => { m.muted = state.muteSounds; });
                updateCardUI(tool, state.muteSounds);
            }

            updateButtonsTransparency();
        });
    });

    $("htResetAll")?.addEventListener("click", () => {
        Object.keys(state).forEach(k => { state[k] = typeof state[k] === "number" ? 0 : false; });
        document.documentElement.style.setProperty("--base", "16px");
        document.body.classList.remove(...Object.values(toggleClasses), "ht-line-1", "ht-line-2", "ht-space-1", "ht-space-2");
        syncColorFilters();
        applyDarkMode(false);
        if (guideBar) guideBar.hidden = true;
        if (maskTop) maskTop.hidden = true;
        if (maskBottom) maskBottom.hidden = true;
        if (magTooltip) magTooltip.hidden = true;
        if ("speechSynthesis" in window) speechSynthesis.cancel();
        document.querySelectorAll(".ht-tool-card").forEach(c => c.classList.remove("active"));
        document.querySelectorAll(".ht-step-dots").forEach(d => { d.textContent = ""; });
        updateButtonsTransparency();
        showToast("Configurações de acessibilidade restauradas");
    });
})();