const $ = id => document.getElementById(id);
const places = [
    { name: "Centro de Saúde Modelo", type: "saude", category: "Saúde", address: "Endereço demonstrativo • Natal/RN", description: "Exemplo de unidade com informações de acesso para consulta.", features: ["rampa", "banheiro", "piso"], labels: ["Rampa de acesso", "Banheiro acessível", "Piso tátil"] },
    { name: "Biblioteca Comunitária Modelo", type: "cultura", category: "Cultura", address: "Endereço demonstrativo • Natal/RN", description: "Exemplo de espaço cultural com acesso e circulação sinalizados.", features: ["rampa", "elevador", "piso"], labels: ["Rampa de acesso", "Elevador", "Piso tátil"] },
    { name: "Centro de Atendimento Cidadão", type: "servico", category: "Serviço público", address: "Endereço demonstrativo • Natal/RN", description: "Exemplo de atendimento público com estrutura acessível.", features: ["rampa", "banheiro", "elevador"], labels: ["Rampa de acesso", "Banheiro acessível", "Elevador"] },
    { name: "Parque Modelo", type: "lazer", category: "Lazer", address: "Endereço demonstrativo • Natal/RN", description: "Exemplo de área de lazer com rota acessível planejada.", features: ["rampa", "piso"], labels: ["Rampa de acesso", "Piso tátil"] },
    { name: "Clínica Escola Modelo", type: "saude", category: "Saúde", address: "Endereço demonstrativo • Natal/RN", description: "Exemplo de serviço de saúde com entrada acessível.", features: ["rampa", "banheiro", "elevador"], labels: ["Rampa de acesso", "Banheiro acessível", "Elevador"] },
    { name: "Museu Modelo", type: "cultura", category: "Cultura", address: "Endereço demonstrativo • Natal/RN", description: "Exemplo de equipamento cultural com recursos de circulação.", features: ["elevador", "piso"], labels: ["Elevador", "Piso tátil"] }
];

const placeList = $("placeList");
function renderPlaces() {
    const q = $("placeSearch").value.trim().toLocaleLowerCase("pt-BR");
    const type = $("placeType").value;
    const feature = $("placeFeature").value;
    const filtered = places.filter(p =>
        (type === "todos" || p.type === type) &&
        (feature === "todos" || p.features.includes(feature)) &&
        `${p.name} ${p.description} ${p.labels.join(" ")}`.toLocaleLowerCase("pt-BR").includes(q)
    );
    placeList.innerHTML = filtered.length ? "" : '<div class="empty-state">Nenhum exemplo encontrado. Tente mudar os filtros.</div>';
    filtered.forEach(p => {
        const card = document.createElement("article");
        card.className = "place-card";
        const query = encodeURIComponent(`${p.name} ${p.address}`);
        card.innerHTML = `<div class="place-top"><span class="place-category">${p.category}</span><span aria-hidden="true">⌖</span></div><h3>${p.name}</h3><p>${p.description}<br>${p.address}</p><div class="place-tags">${p.labels.map(l => `<span>${l}</span>`).join("")}</div><a href="https://www.google.com/maps/search/?api=1&query=${query}" target="_blank" rel="noopener">Pesquisar no mapa ↗</a>`;
        placeList.appendChild(card);
    });
}
["placeSearch", "placeType", "placeFeature"].forEach(id => $(id).addEventListener(id === "placeSearch" ? "input" : "change", renderPlaces));
renderPlaces();

let fontSize = 16;
const setFont = delta => {
    fontSize = delta === null ? 16 : Math.min(22, Math.max(14, fontSize + delta));
    document.documentElement.style.setProperty("--base", `${fontSize}px`);
};

document.querySelector('[data-action="font-up"]').addEventListener("click", () => {
    setFont(1);
    showToast("Texto ampliado.");
});

document.querySelector('[data-action="contrast"]').addEventListener("click", () => {
    document.body.classList.toggle("high-contrast");
    showToast("Preferência de contraste atualizada.");
});

$("readPage").addEventListener("click", () => {
    const btn = $("readPage");
    if (!("speechSynthesis" in window)) return showToast("A leitura por voz não está disponível neste navegador.");
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
        btn.textContent = "Ouvir conteúdo";
        return;
    }
    const utterance = new SpeechSynthesisUtterance(document.querySelector("main").innerText);
    utterance.lang = "pt-BR";
    utterance.rate = 0.95;
    utterance.onend = () => { btn.textContent = "Ouvir conteúdo"; };
    btn.textContent = "Parar leitura";
    speechSynthesis.speak(utterance);
});

$("reportForm").addEventListener("submit", e => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const reports = JSON.parse(localStorage.getItem("incluimais_reports") || "[]");
    reports.push({ ...Object.fromEntries(new FormData(form).entries()), date: new Date().toLocaleString("pt-BR") });
    localStorage.setItem("incluimais_reports", JSON.stringify(reports));
    form.reset();
    $("formMessage").textContent = "Relato salvo neste dispositivo. Obrigado por contribuir!";
    showToast("Relato salvo localmente.");
});

const menu = $("mainNav"), menuToggle = $("menuToggle");
const setMenu = open => {
    menu.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menuToggle.textContent = open ? "×" : "☰";
};
menuToggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

let toastTimer;
function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* =========================================================
   CONTROLADOR DO MENU LATERAL DE ACESSIBILIDADE
   ========================================================= */
(() => {
    const a11yDrawer = $("htA11yDrawer");
    const openA11yBtn = $("htOpenA11y");
    const closeA11yBtn = $("htCloseA11y");

    const openA11y = () => {
        a11yDrawer.hidden = false;
    };

    openA11yBtn.addEventListener("click", () => {
        a11yDrawer.hidden ? openA11y() : (a11yDrawer.hidden = true);
    });

    closeA11yBtn.addEventListener("click", () => { a11yDrawer.hidden = true; });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && !a11yDrawer.hidden) {
            a11yDrawer.hidden = true;
        }
    });

    // --- TRANSPARÊNCIA AUTOMÁTICA DOS BOTÕES LATERAIS SOBRE TEXTOS ---
    const isOverText = (rect) => {
        if (!rect || rect.width === 0 || rect.height === 0) return false;
        const points = [
            [rect.left + rect.width * 0.25, rect.top + rect.height * 0.25],
            [rect.left + rect.width * 0.75, rect.top + rect.height * 0.25],
            [rect.left + rect.width * 0.5, rect.top + rect.height * 0.5],
            [rect.left + rect.width * 0.25, rect.top + rect.height * 0.75],
            [rect.left + rect.width * 0.75, rect.top + rect.height * 0.75]
        ];

        for (const [x, y] of points) {
            const stack = document.elementsFromPoint(x, y);
            for (const el of stack) {
                if (el.closest(".ht-floating-dock") || el.closest("[vw]") || el.closest(".ht-a11y-drawer")) {
                    continue;
                }
                const hasDirectText = Array.from(el.childNodes).some(
                    node => node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0
                );
                if (hasDirectText) {
                    return true;
                }
            }
        }
        return false;
    };

    const updateFloatingButtonsTransparency = () => {
        const dock = document.querySelector(".ht-floating-dock");
        if (dock) {
            dock.classList.toggle("is-transparent", isOverText(dock.getBoundingClientRect()));
        }

        const vwContainer = document.querySelector("div[vw].enabled");
        const vwButton = document.querySelector("[vw-access-button]");
        if (vwContainer) {
            const targetRect = (vwButton && vwButton.offsetWidth > 0)
                ? vwButton.getBoundingClientRect()
                : vwContainer.getBoundingClientRect();
            vwContainer.classList.toggle("is-transparent", isOverText(targetRect));
        }
    };

    window.addEventListener("scroll", updateFloatingButtonsTransparency, { passive: true });
    window.addEventListener("resize", updateFloatingButtonsTransparency, { passive: true });
    window.addEventListener("load", updateFloatingButtonsTransparency);
    setTimeout(updateFloatingButtonsTransparency, 600);
    setTimeout(updateFloatingButtonsTransparency, 1500);

    // --- FERRAMENTAS DO MENU DE ACESSIBILIDADE ---
    const state = {
        fontSize: 0,
        lineHeight: 0,
        letterSpacing: 0,
        contrast: false,
        readableFont: false,
        boldText: false,
        siteReader: false,
        readingMode: false,
        readingMask: false,
        readingGuide: false,
        highlightLinks: false,
        magnifier: false,
        hideImages: false,
        pauseAnimations: false,
        muteSounds: false
    };

    const guideBar = $("htReadingGuideBar");
    const maskTop = $("htReadingMaskTop");
    const maskBottom = $("htReadingMaskBottom");
    const magTooltip = $("htMagnifierTooltip");

    document.addEventListener("mousemove", (e) => {
        if (state.readingGuide) {
            guideBar.style.top = `${e.clientY}px`;
        }
        if (state.readingMask) {
            const band = 70;
            maskTop.style.height = `${Math.max(0, e.clientY - band)}px`;
            maskBottom.style.top = `${Math.min(window.innerHeight, e.clientY + band)}px`;
        }
        if (state.magnifier) {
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

    function updateCardUI(tool, active, dots = "") {
        const card = document.querySelector(`[data-ht-tool="${tool}"]`);
        if (!card) return;
        card.classList.toggle("active", active);
        const dotEl = $(`dot-${tool}`);
        if (dotEl) dotEl.textContent = dots;
    }

    document.querySelectorAll(".ht-tool-card").forEach(btn => {
        btn.addEventListener("click", () => {
            const tool = btn.dataset.htTool;

            switch (tool) {
                case "contrast":
                    state.contrast = !state.contrast;
                    document.body.classList.toggle("high-contrast", state.contrast);
                    updateCardUI(tool, state.contrast);
                    break;

                case "fontSize":
                    state.fontSize = (state.fontSize + 1) % 4;
                    document.documentElement.style.setProperty("--base", `${16 + state.fontSize * 2}px`);
                    updateCardUI(tool, state.fontSize > 0, "•".repeat(state.fontSize));
                    break;

                case "readableFont":
                    state.readableFont = !state.readableFont;
                    document.body.classList.toggle("readable-font", state.readableFont);
                    updateCardUI(tool, state.readableFont);
                    break;

                case "boldText":
                    state.boldText = !state.boldText;
                    document.body.classList.toggle("ht-bold-text", state.boldText);
                    updateCardUI(tool, state.boldText);
                    break;

                case "lineHeight":
                    state.lineHeight = (state.lineHeight + 1) % 3;
                    document.body.classList.remove("ht-line-1", "ht-line-2");
                    if (state.lineHeight > 0) document.body.classList.add(`ht-line-${state.lineHeight}`);
                    updateCardUI(tool, state.lineHeight > 0, "•".repeat(state.lineHeight));
                    break;

                case "letterSpacing":
                    state.letterSpacing = (state.letterSpacing + 1) % 3;
                    document.body.classList.remove("ht-space-1", "ht-space-2");
                    if (state.letterSpacing > 0) document.body.classList.add(`ht-space-${state.letterSpacing}`);
                    updateCardUI(tool, state.letterSpacing > 0, "•".repeat(state.letterSpacing));
                    break;

                case "siteReader":
                    state.siteReader = !state.siteReader;
                    updateCardUI(tool, state.siteReader);
                    if (state.siteReader && "speechSynthesis" in window) {
                        speechSynthesis.cancel();
                        const u = new SpeechSynthesisUtterance(document.querySelector("main").innerText);
                        u.lang = "pt-BR";
                        u.onend = () => { state.siteReader = false; updateCardUI(tool, false); };
                        speechSynthesis.speak(u);
                    } else if ("speechSynthesis" in window) {
                        speechSynthesis.cancel();
                    }
                    break;

                case "readingMode":
                    state.readingMode = !state.readingMode;
                    document.body.classList.toggle("ht-reading-mode", state.readingMode);
                    updateCardUI(tool, state.readingMode);
                    break;

                case "readingMask":
                    state.readingMask = !state.readingMask;
                    maskTop.hidden = maskBottom.hidden = !state.readingMask;
                    updateCardUI(tool, state.readingMask);
                    break;

                case "readingGuide":
                    state.readingGuide = !state.readingGuide;
                    guideBar.hidden = !state.readingGuide;
                    updateCardUI(tool, state.readingGuide);
                    break;

                case "highlightLinks":
                    state.highlightLinks = !state.highlightLinks;
                    document.body.classList.toggle("ht-highlight-links", state.highlightLinks);
                    updateCardUI(tool, state.highlightLinks);
                    break;

                case "magnifier":
                    state.magnifier = !state.magnifier;
                    if (!state.magnifier) magTooltip.hidden = true;
                    updateCardUI(tool, state.magnifier);
                    break;

                case "hideImages":
                    state.hideImages = !state.hideImages;
                    document.body.classList.toggle("ht-hide-images", state.hideImages);
                    updateCardUI(tool, state.hideImages);
                    break;

                case "pauseAnimations":
                    state.pauseAnimations = !state.pauseAnimations;
                    document.body.classList.toggle("ht-pause-animations", state.pauseAnimations);
                    updateCardUI(tool, state.pauseAnimations);
                    break;

                case "muteSounds":
                    state.muteSounds = !state.muteSounds;
                    if (state.muteSounds && "speechSynthesis" in window) speechSynthesis.cancel();
                    document.querySelectorAll("audio, video").forEach(m => { m.muted = state.muteSounds; });
                    updateCardUI(tool, state.muteSounds);
                    break;
            }
            updateFloatingButtonsTransparency();
        });
    });

    $("htResetAll").addEventListener("click", () => {
        Object.keys(state).forEach(k => { state[k] = typeof state[k] === "number" ? 0 : false; });
        document.documentElement.style.setProperty("--base", "16px");
        document.body.classList.remove(
            "high-contrast", "readable-font", "ht-bold-text",
            "ht-line-1", "ht-line-2", "ht-space-1", "ht-space-2",
            "ht-reading-mode", "ht-highlight-links", "ht-hide-images", "ht-pause-animations"
        );
        guideBar.hidden = maskTop.hidden = maskBottom.hidden = magTooltip.hidden = true;
        if ("speechSynthesis" in window) speechSynthesis.cancel();
        document.querySelectorAll(".ht-tool-card").forEach(c => c.classList.remove("active"));
        document.querySelectorAll(".ht-step-dots").forEach(d => { d.textContent = ""; });
        updateFloatingButtonsTransparency();
        showToast("Configurações de acessibilidade restauradas.");
    });
})();