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

const panel = $("accessPanel"), backdrop = $("panelBackdrop");
const togglePanel = open => {
    panel.hidden = backdrop.hidden = !open;
    $(open ? "closeAccess" : "openAccess").focus();
};
$("openAccess").addEventListener("click", () => togglePanel(true));
$("closeAccess").addEventListener("click", () => togglePanel(false));
backdrop.addEventListener("click", () => togglePanel(false));
document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) togglePanel(false); });

let fontSize = 16;
const setFont = delta => {
    fontSize = delta === null ? 16 : Math.min(22, Math.max(14, fontSize + delta));
    document.documentElement.style.setProperty("--base", `${fontSize}px`);
};
const setToggle = (cls, btnId, onText, offText, value) => {
    document.body.classList.toggle(cls, value);
    const btn = $(btnId);
    btn.setAttribute("aria-pressed", String(value));
    btn.textContent = value ? onText : offText;
};
const hasContrast = () => document.body.classList.contains("high-contrast");
const hasReadable = () => document.body.classList.contains("readable-font");

$("fontUp").addEventListener("click", () => setFont(1));
$("fontDown").addEventListener("click", () => setFont(-1));
$("contrastToggle").addEventListener("click", () => setToggle("high-contrast", "contrastToggle", "Ativado", "Desativado", !hasContrast()));
$("fontToggle").addEventListener("click", () => setToggle("readable-font", "fontToggle", "Ativada", "Desativada", !hasReadable()));
$("resetAccess").addEventListener("click", () => {
    setFont(null);
    setToggle("high-contrast", "contrastToggle", "Ativado", "Desativado", false);
    setToggle("readable-font", "fontToggle", "Ativada", "Desativada", false);
    showToast("Configurações restauradas.");
});
document.querySelector('[data-action="font-up"]').addEventListener("click", () => { setFont(1); showToast("Texto ampliado."); });
document.querySelector('[data-action="contrast"]').addEventListener("click", () => {
    setToggle("high-contrast", "contrastToggle", "Ativado", "Desativado", !hasContrast());
    showToast("Preferência de contraste atualizada.");
});

$("readPage").addEventListener("click", () => {
    const btn = $("readPage");
    if (!("speechSynthesis" in window)) return showToast("A leitura por voz não está disponível neste navegador.");
    if (speechSynthesis.speaking) { speechSynthesis.cancel(); btn.textContent = "Ouvir conteúdo"; return; }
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