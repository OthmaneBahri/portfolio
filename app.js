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
      "Étudiant en Licence 3 Informatique à Bordeaux. Je développe des applications mobiles, des extensions navigateur, des petits systèmes embarqués et des projets d'algorithmique tout en préparant mon entrée en <strong>École d'Ingénieur</strong>.",
    cta_projects: "Voir mes projets",
    cta_contact: "Me contacter",
    m_edu: "Informatique · Bordeaux",
    m_proj: "Projets publics",
    m_priv: "Langages principaux",
    m_lang: "Langues",
    about_title: "À propos",
    about_p1:
      "J'aime construire des outils concrets de bout en bout : une application mobile d'écoute et de mémorisation, une extension Chrome locale en TypeScript, un montage Arduino en C++ ou un moteur de jeu en Python.",
    about_p2:
      "Actuellement en <strong>L3 Informatique à Bordeaux</strong>, je prépare mon admission en <strong>École d'Ingénieur</strong>.",
    projects_title: "Projets",
    spotlight_badge: "Projet en cours · v1.2",
    spotlight_sub: "Lecteur audio du Coran mains-libres (React Native / Expo)",
    spotlight_desc:
      "Application mobile conçue pour écouter et mémoriser le Coran verset par verset : téléchargement hors-ligne des sourates, répétitions Hifz et pauses natives entre versets, 7 récitateurs via HTTPS, signaux haptiques ou sonores configurables et plugin Android pour l'écran verrouillé.",
    btn_view_repo: "Voir le dépôt ↗",
    f_all: "Tous",
    f_mobile: "Mobile",
    f_systems: "Systèmes & Embarqué",
    f_web: "Web, Extensions & Algo",
    p_factulocale:
      "Extension Chrome / Edge (Manifest V3) locale pour préparer sa comptabilité e-commerce : nettoyeur CSV pour Excel/Sheets, collecteur de factures PDF avec contrôle %PDF-, vérification de licence Ed25519 hors-ligne et tests Vitest.",
    p_ayaflow:
      "Application mobile mains-libres en React Native / Expo : lecture verset par verset, mode hors-ligne, répétitions et pauses pour la mémorisation, signaux de transition et contrôles écran verrouillé.",
    p_tapetaupe:
      "Borne réflexe électronique sur Arduino Mega 2560 en C++ : 6 boutons arcade pull-down, 6 LEDs, écran LCD I2C, buzzer actif, gestion non bloquante via millis() et mode piège.",
    p_nim:
      "Jeu de Nim avec IA optimale basée sur le théorème de Sprague-Grundy (MEX + XOR) avec mémoïsation et animations Python Turtle.",
    p_rpg:
      "Jeu Rogue-like en terminal codé en Python POO : génération de donjons, combat au tour par tour, magie, inventaire et système de faim.",
    p_hangman:
      "Jeu du Pendu en JavaScript natif tirant ses mots des Misérables de Victor Hugo via fetch, potence SVG et support clavier.",
    btn_play_live: "▶ Jouer en ligne",
    stack_title: "Compétences techniques",
    s_lang: "Langages",
    s_app: "Mobile & Web",
    s_sys: "Systèmes & Embarqué",
    s_tools: "Outils & Workflow",
    journey_title: "Parcours académique",
    j1_title: "Licence 3 Informatique — Bordeaux",
    j1_desc:
      "Génie logiciel, algorithmique, systèmes et réseaux. Préparation des candidatures en <strong>Écoles d'Ingénieur</strong>.",
    j2_title: "Licence 2 Informatique",
    j2_desc:
      "Programmation orientée objet (Terminal RPG Engine), embarqué C++ sur Arduino Mega (Tape-Taupe) et théorie des jeux.",
    j3_title: "Licence 1 Informatique",
    j3_desc:
      "Bases de la programmation, structures de données, développement web natif (Hangman) et environnement Linux.",
    contact_title: "Contact",
    contact_lead:
      "Pour une question sur mes projets, un échange ou une candidature, tu peux m'écrire par e-mail ou passer par GitHub.",
    btn_copy: "Copier",
    lbl_location: "Localisation",
    f_name: "Nom",
    f_subject: "Sujet",
    f_msg: "Message",
    f_send: "Ouvrir dans mon client mail ↗",
    footer_note: "Hébergé sur GitHub Pages",
    toast_copied: "E-mail copié !",
  },
  en: {
    nav_about: "About",
    nav_projects: "Projects",
    nav_stack: "Stack",
    nav_journey: "Education",
    nav_contact: "Contact",
    hero_badge: "B.Sc. Computer Science (L3) · Bordeaux · Engineering School Track",
    hero_lead:
      "3rd-year Computer Science student in Bordeaux. I build mobile apps, browser extensions, embedded Arduino projects, and algorithmic games while preparing for French <strong>Engineering Schools</strong>.",
    cta_projects: "View projects",
    cta_contact: "Contact",
    m_edu: "B.Sc. CS · Bordeaux",
    m_proj: "Public repos",
    m_priv: "Main languages",
    m_lang: "Languages",
    about_title: "About",
    about_p1:
      "I enjoy building practical tools end to end: a mobile app for hands-free listening and memorization, a local Chrome extension in TypeScript, Arduino C++ hardware projects, and Python game engines.",
    about_p2:
      "Currently in my <strong>3rd year (L3) of Computer Science in Bordeaux</strong>, preparing applications for <strong>French Engineering Schools</strong>.",
    projects_title: "Projects",
    spotlight_badge: "Active project · v1.2",
    spotlight_sub: "Hands-free Quran audio player (React Native / Expo)",
    spotlight_desc:
      "Mobile app built for verse-by-verse listening and memorization: offline surah downloads, Hifz verse repetitions and native pauses, 7 HTTPS reciters, configurable haptic/audio cues, and a custom Android lock-screen plugin.",
    btn_view_repo: "View repository ↗",
    f_all: "All",
    f_mobile: "Mobile",
    f_systems: "Systems & Embedded",
    f_web: "Web, Extensions & Algo",
    p_factulocale:
      "Local Chrome / Edge Manifest V3 extension for e-commerce accounting: CSV cleaner for Excel/Sheets, sequential PDF invoice collector with %PDF- validation, offline Ed25519 license verification, and Vitest test suites.",
    p_ayaflow:
      "Hands-free React Native / Expo mobile app: verse-by-verse playback, offline downloads, Hifz repetition and pause tools, transition cues, and lock-screen controls.",
    p_tapetaupe:
      "Custom Arduino Mega 2560 Whac-A-Mole reflex cabinet in C++ with 6 arcade buttons, 6 LEDs, I2C LCD, active buzzer, non-blocking millis() timing, and trap events.",
    p_nim:
      "Nim game with an optimal Sprague-Grundy AI (MEX + XOR with memoization) and Python Turtle animations.",
    p_rpg:
      "Terminal Rogue-like RPG written in Object-Oriented Python: procedural dungeons, turn-based combat, magic, inventory, and hunger.",
    p_hangman:
      "Vanilla JavaScript Hangman SPA pulling words from Victor Hugo's Les Misérables via fetch, with SVG gallows and keyboard support.",
    btn_play_live: "▶ Play live",
    stack_title: "Technical Stack",
    s_lang: "Languages",
    s_app: "Mobile & Web",
    s_sys: "Systems & Embedded",
    s_tools: "Tools & Workflow",
    journey_title: "Education",
    j1_title: "B.Sc. Computer Science — Year 3 (L3) · Bordeaux",
    j1_desc:
      "Software engineering, algorithms, systems, and networking. Preparing for <strong>French Engineering Schools</strong>.",
    j2_title: "B.Sc. Computer Science — Year 2 (L2)",
    j2_desc:
      "Object-oriented programming (Terminal RPG Engine), embedded C++ on Arduino Mega (Tape-Taupe), and game theory.",
    j3_title: "B.Sc. Computer Science — Year 1 (L1)",
    j3_desc:
      "Programming fundamentals, data structures, vanilla web development (Hangman), and Linux.",
    contact_title: "Contact",
    contact_lead:
      "Questions about a project or want to get in touch? Send an email or reach out on GitHub.",
    btn_copy: "Copy",
    lbl_location: "Location",
    f_name: "Name",
    f_subject: "Subject",
    f_msg: "Message",
    f_send: "Open in email client ↗",
    footer_note: "Hosted on GitHub Pages",
    toast_copied: "Email copied!",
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
