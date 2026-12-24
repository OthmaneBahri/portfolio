// --- BILINGUAL FR / EN DICTIONARY ---
const TRANSLATIONS = {
  fr: {
    nav_about: "Profil",
    nav_projects: "Projets",
    nav_stack: "Stack",
    nav_journey: "Parcours",
    nav_contact: "Contact",
    hero_badge: "L3 Informatique · Bordeaux · Objectif École d'Ingénieur",
    hero_lead:
      "Étudiant en Licence 3 Informatique à Bordeaux, passionné par le <strong>Génie Logiciel</strong>, la <strong>Cybersécurité</strong> et la conception d'applications fiables — du mobile embarqué jusqu'aux algorithmes optimaux.",
    cta_projects: "Découvrir mes projets",
    cta_contact: "Me contacter",
    m_edu: "Informatique · Bordeaux",
    m_proj: "Projets open-source",
    m_priv: "Approche Privacy & Clean Code",
    m_lang: "Documentation bilingue",
    about_title: "À propos",
    about_p1:
      "Curieux et rigoureux, j'aime comprendre les systèmes de bout en bout : concevoir une application mobile sans pistage, écrire du firmware C++ sur microcontrôleur Arduino ou modéliser des algorithmes de théorie des jeux.",
    about_p2:
      "Actuellement en <strong>L3 Informatique à Bordeaux</strong>, je prépare mon admission en <strong>École d'Ingénieur</strong> avec l'ambition de me spécialiser en <strong>Génie Logiciel et Cybersécurité</strong>.",
    projects_title: "Projets sélectionnés",
    spotlight_badge: "Projet Phare · En cours",
    spotlight_sub: "Lecteur audio du Coran mains-libres · Privacy-First",
    spotlight_desc:
      "Application mobile React Native / Expo conçue pour une écoute et une mémorisation mains-libres : diffusion verset par verset en HTTPS (API Quran.com v4 & EveryAyah), contrôles natifs sur écran verrouillé, 7 récitateurs dont Yasser Al-Dosari, signaux haptiques ou sonores configurables à chaque transition de verset, zéro publicité et permissions Android strictement minimales.",
    btn_view_repo: "Voir le dépôt ↗",
    f_all: "Tous",
    f_mobile: "Mobile",
    f_systems: "Systèmes & Embarqué",
    f_web: "Web, Extensions & IA",
    p_amacompta:
      "Extension Chrome / Edge Manifest V3 100 % locale pour la comptabilité e-commerce : nettoyeur CSV anti-injection de formules, collecteur séquentiel de factures PDF avec validation binaire %PDF- et 8 suites de tests Vitest.",
    p_ayaflow:
      "Application mobile mains-libres en React Native / Expo avec playlist audio native, contrôles sur écran verrouillé, signaux de changement de verset et architecture HTTPS sans pistage.",
    p_tapetaupe:
      "Borne réflexe électronique sur Arduino Mega 2560 en C++ : 6 boutons arcade pull-down, 6 LEDs, écran LCD I2C, buzzer actif, logique non bloquante via millis() et événements pièges.",
    p_nim:
      "Jeu de Nim interactif doté d'une IA optimale basée sur le théorème de Sprague-Grundy (MEX + XOR) avec mémoïsation et animations graphiques Python Turtle.",
    p_rpg:
      "Moteur Rogue-like complet dans le terminal en Python orienté objet : génération procédurale de donjons, combat au tour par tour, magie, inventaire et système de faim.",
    p_hangman:
      "Application web SPA du Pendu extrayant dynamiquement le vocabulaire des Misérables de Victor Hugo via fetch asynchrone, potence SVG animée et support clavier complet.",
    btn_play_live: "▶ Jouer en ligne",
    stack_title: "Compétences techniques",
    s_lang: "Langages",
    s_app: "Mobile & Web",
    s_sys: "Systèmes, Embarqué & Cyber",
    s_tools: "Outils & Workflow",
    journey_title: "Parcours académique",
    j1_title: "Licence 3 Informatique — Bordeaux",
    j1_desc:
      "Approfondissement en génie logiciel, algorithmique, systèmes, réseaux et sécurité. Préparation active des candidatures en <strong>Écoles d'Ingénieur</strong>.",
    j2_title: "Licence 2 Informatique",
    j2_desc:
      "Conception orientée objet (Terminal RPG Engine), programmation embarquée C++ sur Arduino Mega (Tape-Taupe) et théorie des jeux / algorithmes optimaux.",
    j3_title: "Licence 1 Informatique",
    j3_desc:
      "Fondamentaux de la programmation, structures de données, développement web natif (Literature Hangman SPA) et environnement Linux.",
    contact_title: "Contact",
    contact_lead:
      "Intéressé par mon profil pour une école d'ingénieur, un projet technique ou une opportunité ? Écris-moi directement par e-mail ou retrouve mon code sur GitHub.",
    btn_copy: "Copier",
    lbl_location: "Localisation",
    f_name: "Nom",
    f_subject: "Sujet",
    f_msg: "Message",
    f_send: "Envoyer via mon client mail ↗",
    footer_note: "Construit sans tracker · Hébergé sur GitHub Pages",
    toast_copied: "E-mail copié dans le presse-papiers !",
  },
  en: {
    nav_about: "About",
    nav_projects: "Projects",
    nav_stack: "Stack",
    nav_journey: "Education",
    nav_contact: "Contact",
    hero_badge: "B.Sc. Computer Science (L3) · Bordeaux · Engineering School Track",
    hero_lead:
      "3rd-year Computer Science student in Bordeaux passionate about <strong>Software Engineering</strong>, <strong>Cybersecurity</strong>, and building reliable software — from privacy-first mobile apps to embedded systems and game-theory algorithms.",
    cta_projects: "Explore projects",
    cta_contact: "Get in touch",
    m_edu: "B.Sc. CS · Bordeaux",
    m_proj: "Open-source projects",
    m_priv: "Privacy & Clean Code focus",
    m_lang: "Bilingual documentation",
    about_title: "About Me",
    about_p1:
      "Curious and detail-oriented, I enjoy understanding systems end-to-end — whether shipping a zero-tracking mobile app, writing C++ firmware for an Arduino microcontroller, or implementing optimal game-theory solvers.",
    about_p2:
      "Currently completing my <strong>3rd year (L3) in Computer Science in Bordeaux</strong>, I am preparing for admission to French <strong>Engineering Schools (Grandes Écoles)</strong> with a focus on <strong>Software Engineering & Cybersecurity</strong>.",
    projects_title: "Selected Projects",
    spotlight_badge: "Featured Project · Active",
    spotlight_sub: "Hands-free Quran audio player · Privacy-First",
    spotlight_desc:
      "React Native / Expo mobile app designed for hands-free listening and memorization: HTTPS verse-by-verse streaming (Quran.com API v4 & EveryAyah), native lock-screen controls, 7 reciters including Yasser Al-Dosari, customizable haptic/audio verse cues, zero ads, and minimal Android permissions.",
    btn_view_repo: "View repository ↗",
    f_all: "All",
    f_mobile: "Mobile",
    f_systems: "Systems & Embedded",
    f_web: "Web, Extensions & AI",
    p_amacompta:
      "100% local Chrome / Edge Manifest V3 extension for e-commerce accounting: CSV cleaner with formula-injection protection, sequential PDF invoice collector with binary %PDF- validation, and 8 Vitest test suites.",
    p_ayaflow:
      "Hands-free React Native / Expo mobile app featuring a native audio playlist, lock-screen media controls, configurable verse cues, and a strict HTTPS privacy-first API layer.",
    p_tapetaupe:
      "Custom Arduino Mega 2560 Whac-A-Mole reflex cabinet in C++ with 6 arcade buttons, 6 LEDs, I2C LCD display, active buzzer, non-blocking millis() timing, and trap events.",
    p_nim:
      "Interactive Nim game featuring an unbeatable Sprague-Grundy AI (MEX + XOR) with memoization and procedural Python Turtle storm animations.",
    p_rpg:
      "Terminal-based Rogue-like RPG engine written in Object-Oriented Python: procedural dungeons, turn-based combat, magic spells, inventory, and hunger mechanics.",
    p_hangman:
      "Vanilla JavaScript SPA Hangman dynamically parsing vocabulary from Victor Hugo's Les Misérables with animated inline SVG graphics and full physical keyboard support.",
    btn_play_live: "▶ Play live",
    stack_title: "Technical Stack",
    s_lang: "Languages",
    s_app: "Mobile & Web",
    s_sys: "Systems, Embedded & Security",
    s_tools: "Tools & Workflow",
    journey_title: "Academic Journey",
    j1_title: "B.Sc. Computer Science — Year 3 (L3) · Bordeaux",
    j1_desc:
      "Advanced software engineering, algorithms, systems, networking, and security. Actively preparing applications for <strong>French Engineering Schools</strong>.",
    j2_title: "B.Sc. Computer Science — Year 2 (L2)",
    j2_desc:
      "Object-oriented architecture (Terminal RPG Engine), embedded C++ firmware on Arduino Mega (Tape-Taupe), and optimal game-theory solvers.",
    j3_title: "B.Sc. Computer Science — Year 1 (L1)",
    j3_desc:
      "Programming fundamentals, data structures, native web development (Literature Hangman SPA), and Linux environment.",
    contact_title: "Contact",
    contact_lead:
      "Interested in my profile for an engineering school admission, technical collaboration, or internship? Reach out directly by email or browse my code on GitHub.",
    btn_copy: "Copy",
    lbl_location: "Location",
    f_name: "Name",
    f_subject: "Subject",
    f_msg: "Message",
    f_send: "Open in email client ↗",
    footer_note: "Built with zero trackers · Hosted on GitHub Pages",
    toast_copied: "Email copied to clipboard!",
  },
};

let currentLang = localStorage.getItem("portfolio_lang") === "en" ? "en" : "fr";

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("portfolio_lang", lang);
  document.documentElement.lang = lang;

  const dict = TRANSLATIONS[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  const toggle = document.getElementById("lang-toggle");
  toggle.innerHTML =
    lang === "fr"
      ? '<span class="lang-active">FR</span> / EN'
      : 'FR / <span class="lang-active">EN</span>';
}

document.getElementById("lang-toggle").addEventListener("click", () => {
  applyLanguage(currentLang === "fr" ? "en" : "fr");
});

applyLanguage(currentLang);

// --- PROJECT CATEGORY FILTER ---
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// --- COPY EMAIL WITH TOAST ---
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(text) {
  toastEl.textContent = text;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

document.getElementById("copy-email").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("bahriothmane06800@gmail.com");
    showToast(TRANSLATIONS[currentLang].toast_copied);
  } catch {
    window.location.href = "mailto:bahriothmane06800@gmail.com";
  }
});

// --- MAILTO CONTACT FORM ---
document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("sender-name").value.trim();
  const subject = document.getElementById("sender-subject").value.trim();
  const message = document.getElementById("sender-message").value.trim();

  const body = `Bonjour Othmane,\n\n${message}\n\n— ${name}`;
  const mailtoUrl = `mailto:bahriothmane06800@gmail.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;
});

// --- SUBTLE INTERACTIVE CONSTELLATION CANVAS ---
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
let width = 0;
let height = 0;
let nodes = [];
const pointer = { x: -9999, y: -9999 };

function initCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  const count = Math.min(58, Math.floor((width * height) / 26000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    accent: Math.random() > 0.82,
  }));
}

function drawFrame() {
  ctx.clearRect(0, 0, width, height);

  for (let i = 0; i < nodes.length; i += 1) {
    const a = nodes[i];
    a.x += a.vx;
    a.y += a.vy;

    if (a.x < 0 || a.x > width) a.vx *= -1;
    if (a.y < 0 || a.y > height) a.vy *= -1;

    ctx.beginPath();
    ctx.arc(a.x, a.y, a.accent ? 2.1 : 1.5, 0, Math.PI * 2);
    ctx.fillStyle = a.accent ? "rgba(245, 158, 11, 0.55)" : "rgba(16, 185, 129, 0.5)";
    ctx.fill();

    for (let j = i + 1; j < nodes.length; j += 1) {
      const b = nodes[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 145) {
        const alpha = (1 - dist / 145) * 0.16;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(16, 185, 129, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    const pDist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
    if (pDist < 170) {
      const alpha = (1 - pDist / 170) * 0.25;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(pointer.x, pointer.y);
      ctx.strokeStyle = `rgba(52, 211, 153, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  requestAnimationFrame(drawFrame);
}

window.addEventListener("resize", initCanvas);
window.addEventListener("mousemove", (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
});
window.addEventListener("mouseleave", () => {
  pointer.x = -9999;
  pointer.y = -9999;
});

initCanvas();
drawFrame();
