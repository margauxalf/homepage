const translations = {
  fr: {
    nav_projects: "Projets",
    nav_about: "À propos",
    nav_contact: "Contact",
    intro_title: "Salut, c'est Margaux!",
    intro_sub: "Science du climat, alimentation et dataviz.",
    about_title: "À propos de moi",
    about_p1: `Hello! Moi, c’est Margaux—une Française qui a grandi aux Antilles et qui a vécu près de 10 ans à Montréal. 
    En 2022, j’ai déménagé à New York pour poursuivre un Master en Sciences et Politique du Climat à l’Université 
    Columbia. J'ai travaillé 3 ans comme chargée de projet au sein du Département d’études environnementales de l'Université de New York, 
    spécialisée dans l'analyse des données climatiques. En résumé, j'utilisais Python pour exploiter 
    des données climatiques, les visualiser (sous forme de cartes et/ou graphiques), et ainsi aider à la publication 
    d’articles scientifiques. J'ai également fait partie d'<a href="https://www.in-net.network/">iN-Net</a>, un “réseau international de réseaux” et projet financé 
    par la NSF dont la mission est de combler le fossé entre la science et l'action en matière de pollution par l’azote. 
    En tant que Data Manager, j'ai mené le développemment d'un <a href="https://data-dashboard.in-net.network/">data dashboard</a> en libre accès visant à rendre les données sur 
    l’azote plus accessibles et simples d’utilisation. L’objectif est d'aider les décideurs politiques, les chercheurs et 
    la société civile dans son ensemble à élaborer des plans d'action nationaux afin de réduire de moitié les déchets azotés.`,
    about_p2: `Je co-dirige également une newsletter mensuelle, <a href="https://www.who-wants-seconds.com/">Who Wants Seconds?</a>. Chaque mois, nous 
      publions des articles sur les systèmes alimentaires et le changement climatique, qui se veulent à la fois instructifs et accessibles.`,
    projects_title: "Projets",
    projects_text: "Bientôt disponible.",
    contact_title: "CONTACT",
  },
};

// Save the original English text so we can switch back
const elements = document.querySelectorAll("[data-i18n]");
elements.forEach((el) => {
  el.dataset.en = el.innerHTML;
});

const button = document.getElementById("lang-toggle");

function setLanguage(lang) {
  elements.forEach((el) => {
    const key = el.dataset.i18n;
    el.innerHTML =
      lang === "fr" ? (translations.fr[key] ?? el.dataset.en) : el.dataset.en;
  });
  document.documentElement.lang = lang;
  button.textContent = lang === "fr" ? "EN" : "FR";
  try {
    localStorage.setItem("lang", lang);
  } catch (e) {}
}

button.addEventListener("click", () => {
  setLanguage(document.documentElement.lang === "fr" ? "en" : "fr");
});

// Remember the visitor's choice
let saved = null;
try {
  saved = localStorage.getItem("lang");
} catch (e) {}
if (saved === "fr") setLanguage("fr");
