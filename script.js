const I18N = {
  es: {
    nav_projects: "Proyectos",
    nav_stack: "Stack",
    nav_contact: "Contacto",
    hero_eyebrow: "Economía · Finanzas · Inteligencia Artificial",
    hero_title: "Simuladores educativos y herramientas prácticas con IA",
    hero_lead:
      "Soy Carlos Mauricio Velázquez, economista y profesor. Construyo laboratorios interactivos para aprender economía y finanzas en el aula, junto con Agent Skills de bajo consumo para automatizar flujos reales.",
    hero_cta_projects: "Explorar proyectos",
    hero_cta_github: "Ver GitHub",
    spotlight_badge: "Nuevo lanzamiento · Open Source",
    spotlight_desc:
      "Skill bilingüe multiplataforma para fotografía de producto: recorte PNG transparente local (0 tokens con Apple Vision o rembg) + fondos con Gemini, OpenAI, Canva o imagen local.",
    copy_btn: "Copiar",
    copied_btn: "¡Copiado!",
    view_repo: "Ver repositorio →",
    projects_title: "Proyectos Públicos",
    projects_sub: "Simuladores interactivos en vivo, herramientas con IA y desarrollo web.",
    filter_all: "Todos",
    filter_econ: "Economía & Finanzas",
    filter_ai: "IA & Web",
    stack_title: "Stack & Enfoque",
    stack_sub: "Combinando claridad pedagógica, automatización local y diseño limpio.",
    stack_1_title: "Simuladores & Docencia",
    stack_1_desc:
      "Modelos interactivos en HTML5, CSS y JavaScript sin dependencias pesadas para política monetaria, fintech, cripto y estrategia financiera.",
    stack_2_title: "Agent Skills & MCP",
    stack_2_desc:
      "Orquestación de agentes compatible con Antigravity, Claude Code, Codex y Cursor, priorizando procesos locales con mínimo gasto de tokens.",
    stack_3_title: "Procesamiento Multimedia Local",
    stack_3_desc:
      "Segmentación nativa con Apple Vision (Swift) en macOS y rembg en Windows/Linux, composición y retoque con Python y Pillow.",
    contact_title: "¿Colaboramos?",
    contact_desc:
      "Disponible para proyectos educativos, simuladores interactivos y herramientas prácticas con IA.",
    footer_note: "Publicado con GitHub Pages",
    btn_demo: "Abrir Demo",
    btn_code: "Ver Código",
    cat_econ: "Economía & Finanzas",
    cat_ai: "IA & Web",
  },
  en: {
    nav_projects: "Projects",
    nav_stack: "Stack",
    nav_contact: "Contact",
    hero_eyebrow: "Economics · Finance · Applied AI",
    hero_title: "Interactive educational simulators & practical AI tools",
    hero_lead:
      "I am Carlos Mauricio Velázquez, economist and professor. I build interactive simulations for economics and finance classrooms alongside low-token Agent Skills that automate real workflows.",
    hero_cta_projects: "Explore projects",
    hero_cta_github: "View GitHub",
    spotlight_badge: "New Release · Open Source",
    spotlight_desc:
      "Bilingual cross-platform Agent Skill for product photography: local 0-token transparent PNG cutouts (Apple Vision or rembg) + Gemini, OpenAI, Canva, or local backdrops.",
    copy_btn: "Copy",
    copied_btn: "Copied!",
    view_repo: "View repository →",
    projects_title: "Public Projects",
    projects_sub: "Live interactive simulators, AI workflows, and web projects.",
    filter_all: "All",
    filter_econ: "Economics & Finance",
    filter_ai: "AI & Web",
    stack_title: "Stack & Approach",
    stack_sub: "Combining pedagogical clarity, local automation, and clean design.",
    stack_1_title: "Simulators & Teaching",
    stack_1_desc:
      "Zero-dependency HTML5, CSS, and JavaScript interactive labs for monetary policy, fintech, crypto, and financial strategy.",
    stack_2_title: "Agent Skills & MCP",
    stack_2_desc:
      "Agent orchestration compatible with Antigravity, Claude Code, Codex, and Cursor, prioritizing local execution to save tokens.",
    stack_3_title: "Local Media Processing",
    stack_3_desc:
      "Native Apple Vision (Swift) segmentation on macOS and rembg on Windows/Linux, plus Python + Pillow compositing and retouching.",
    contact_title: "Let's collaborate",
    contact_desc:
      "Open to educational projects, interactive simulations, and practical AI tooling.",
    footer_note: "Published with GitHub Pages",
    btn_demo: "Live Demo",
    btn_code: "Source Code",
    cat_econ: "Economics & Finance",
    cat_ai: "AI & Web",
  },
};

const PROJECTS = [
  {
    name: "Product Photo Studio Skill",
    category: "ai",
    lang: "Python · Swift · Skill",
    repo: "https://github.com/mauriciovelazquez-coder/product-photo-studio-skill",
    demo: null,
    desc_es:
      "Agent Skill bilingüe multiplataforma: quita fondos localmente con 0 tokens (Apple Vision / rembg), genera fondos con Gemini, OpenAI o Canva y exporta variantes.",
    desc_en:
      "Bilingual cross-platform Agent Skill: extracts transparent PNGs locally with 0 tokens (Apple Vision / rembg), generates backdrops via Gemini, OpenAI, or Canva, and exports sizes.",
  },
  {
    name: "Misión Banxico",
    category: "econ",
    lang: "HTML · JS",
    repo: "https://github.com/mauriciovelazquez-coder/mision-banxico",
    demo: "https://mauriciovelazquez-coder.github.io/mision-banxico/",
    desc_es:
      "Simulador educativo interactivo para comprender cómo las decisiones de política monetaria de Banco de México afectan el crédito, la demanda agregada, el PIB y los precios.",
    desc_en:
      "Interactive educational simulator exploring how Banco de México monetary policy decisions affect credit, aggregate demand, GDP, and inflation.",
  },
  {
    name: "¿Con qué lo harías? (Fintech vs. Cripto)",
    category: "econ",
    lang: "HTML · JS",
    repo: "https://github.com/mauriciovelazquez-coder/fintech-dinero-vs-cripto",
    demo: "https://mauriciovelazquez-coder.github.io/fintech-dinero-vs-cripto/",
    desc_es:
      "Laboratorio interactivo de Fintech y economía monetaria para analizar casos reales comparando dinero fiduciario, plataformas fintech y criptoactivos.",
    desc_en:
      "Interactive Fintech and monetary economics lab comparing fiat currency, fintech rails, and cryptoassets across real-world payment cases.",
  },
  {
    name: "Construye tu Estrategia Financiera",
    category: "econ",
    lang: "HTML · JS",
    repo: "https://github.com/mauriciovelazquez-coder/LabSemana8",
    demo: "https://mauriciovelazquez-coder.github.io/LabSemana8/",
    desc_es:
      "Laboratorio interactivo (LabSemana8) enfocado en decisiones de inversión, liquidez, riesgo y estrategia financiera.",
    desc_en:
      "Interactive financial strategy lab (LabSemana8) focused on investment decisions, liquidity, risk management, and long-term planning.",
  },
  {
    name: "Microincentivos y MacroResultados",
    category: "econ",
    lang: "Interactive Labs",
    repo: "https://github.com/mauriciovelazquez-coder/microincentivos",
    demo: "https://mauriciovelazquez-coder.github.io/microincentivos/",
    desc_es:
      "Colección de laboratorios interactivos diseñados para conectar incentivos microeconómicos con resultados macroeconómicos en clase.",
    desc_en:
      "Collection of interactive classroom labs connecting microeconomic incentives with macroeconomic outcomes.",
  },
  {
    name: "Catálogo Tienda de Libros",
    category: "ai",
    lang: "JavaScript · HTML",
    repo: "https://github.com/mauriciovelazquez-coder/tienda-libros",
    demo: "https://mauriciovelazquez-coder.github.io/tienda-libros/",
    desc_es:
      "Sitio web estático para la venta de libros de colección (52 títulos) con buscador, cotización y pedido directo por WhatsApp.",
    desc_en:
      "Static collectible bookstore catalog (52 titles) with instant search, quote builder, and direct WhatsApp ordering.",
  },
];

let currentLang = navigator.language?.toLowerCase().startsWith("en") ? "en" : "es";
let currentFilter = "all";

function renderTranslations() {
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  }
  document.getElementById("lang-toggle").textContent = currentLang === "es" ? "EN / ES" : "ES / EN";
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const dict = I18N[currentLang];
  grid.innerHTML = "";

  const visible = PROJECTS.filter((p) => currentFilter === "all" || p.category === currentFilter);
  for (const p of visible) {
    const card = document.createElement("article");
    card.className = "project-card";

    const catLabel = p.category === "econ" ? dict.cat_econ : dict.cat_ai;
    const desc = currentLang === "es" ? p.desc_es : p.desc_en;

    const demoBtn = p.demo
      ? `<a class="card-btn live" href="${p.demo}" target="_blank" rel="noopener noreferrer">${dict.btn_demo}</a>`
      : "";

    card.innerHTML = `
      <div class="card-top">
        <span class="cat-pill ${p.category === "ai" ? "is-ai" : ""}">${catLabel}</span>
        <span class="lang-tag">${p.lang}</span>
      </div>
      <h3>${p.name}</h3>
      <p>${desc}</p>
      <div class="card-links">
        ${demoBtn}
        <a class="card-btn" href="${p.repo}" target="_blank" rel="noopener noreferrer">${dict.btn_code}</a>
      </div>
    `;
    grid.appendChild(card);
  }
}

document.getElementById("lang-toggle").addEventListener("click", () => {
  currentLang = currentLang === "es" ? "en" : "es";
  renderTranslations();
  renderProjects();
});

for (const btn of document.querySelectorAll(".filter-btn")) {
  btn.addEventListener("click", () => {
    currentFilter = btn.getAttribute("data-filter") || "all";
    for (const b of document.querySelectorAll(".filter-btn")) b.classList.remove("is-active");
    btn.classList.add("is-active");
    renderProjects();
  });
}

document.getElementById("copy-cmd-btn").addEventListener("click", async () => {
  const cmd = document.getElementById("install-cmd").textContent;
  const btn = document.getElementById("copy-cmd-btn");
  try {
    await navigator.clipboard.writeText(cmd);
    btn.textContent = I18N[currentLang].copied_btn;
    setTimeout(() => {
      btn.textContent = I18N[currentLang].copy_btn;
    }, 1800);
  } catch {
    // ignore clipboard block
  }
});

renderTranslations();
renderProjects();
