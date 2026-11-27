// Diccionario de traducción propio (sin librerías de i18n de terceros).
// Inglés es el contenido PRINCIPAL (mercado objetivo: EE.UU.), español es la
// traducción para la diáspora venezolana — no al revés.

export const languages = {
  en: "English",
  es: "Español",
} as const;

export const defaultLang = "en";

// Mapa de rutas equivalentes entre idiomas. La clave es el nombre lógico de
// la página; el valor es el slug (sin barras) que le corresponde en cada
// idioma. Home usa slug vacío.
export const routes = {
  home: { en: "", es: "" },
  donate: { en: "donate", es: "donar" },
  about: { en: "about", es: "acerca" },
  news: { en: "news", es: "noticias" },
  privacy: { en: "privacy", es: "privacidad" },
  terms: { en: "terms", es: "terminos" },
} as const;

export const ui = {
  en: {
    "meta.title": "Venezuela NOW",
    "meta.description":
      "Venezuela NOW, Inc. is a 501(c)(3) nonprofit dedicated to supporting survivors of the Venezuela earthquakes with food, shelter, and medical care.",

    "nav.ourWork": "Our Work",
    "nav.ministries": "Ministries",
    "nav.getInvolved": "Get Involved",
    "nav.about": "About",
    "nav.news": "News",
    "nav.donate": "Donate",
    "nav.homeAria": "Venezuela NOW – Home",
    "nav.openMenu": "Open navigation menu",
    "nav.closeMenu": "Close navigation menu",
    "nav.langLabel": "Language",

    "hero.sectionAria": "Homepage banner",
    "hero.title": "Help survivors of the Venezuela earthquakes",
    "hero.subtitle":
      "Thousands of Venezuelan families have lost everything. Your support brings food, shelter, and hope today.",
    "hero.ctaPrimary": "Donate now",
    "hero.ctaSecondary": "Learn about the crisis",
    "hero.trustBadge": "Secure · Processed by Stripe · Tax-deductible",
    "hero.scrollHint": "Learn more",
    "hero.urgencyBadge": "Active emergency response",
    "hero.newsLabel": "Latest from the ground",
    "hero.newsDotAria": "View update:",
    "hero.newsPause": "Pause updates gallery",
    "hero.newsPlay": "Play updates gallery",
    "hero.newsReplay": "Replay updates gallery",

    "situation.eyebrow": "Humanitarian scale",
    "situation.heading": "The crisis in Venezuela",
    "situation.body":
      "The earthquakes that struck Venezuela left tens of thousands of families without homes, clean water, or medical care. This humanitarian crisis demands an urgent response — and you can be part of the solution.",
    "situation.stat1Label": "People affected",
    "situation.stat1Desc": "Venezuelans directly affected by the 2024 earthquakes.",
    "situation.stat2Label": "Families displaced",
    "situation.stat2Desc": "Homes completely destroyed that need urgent help.",
    "situation.stat3Label": "Lives lost",
    "situation.stat3Desc":
      "Venezuelan lives lost in the earthquakes — each one a family left searching for hope.",

    "response.eyebrow": "On the ground",
    "response.heading": "Our response, in numbers",
    "response.cardOpen": "Read story:",
    "response.cardClose": "Close story:",
    "response.intro":
      "In the weeks since the earthquakes, Venezuela Now's ministries have responded together — bringing school supplies and play back to children through Grow School, medical care through mobile clinics with Wesley Medical Center, and the presence of the Global Methodist Church in the hardest-hit communities. This is what your support has already made possible.",

    "stories.eyebrow": "From the field",
    "stories.heading": "Stories and news",
    "stories.subtitle": "What's happening on the ground.",
    "stories.viewAll": "View all →",
    "stories.readMore": "Read more →",

    "organizations.heading": "One mission, six ministries",
    "organizations.subtitle":
      "Venezuela Now carries out its work through a network of foundations and programs, each reaching a different part of the country's needs.",
    "organizations.linkMore": "Learn more",

    "showcase.heading": "One mission, six ministries",
    "showcase.subtitle":
      "Explore how Venezuela Now carries out its work — from theological training to medical care on the ground.",
    "showcase.prevAria": "Previous ministry",
    "showcase.nextAria": "Next ministry",
    "showcase.closeAria": "Close",

    "about.eyebrow": "Who we are",
    "about.titlePre": "Real help, driven by",
    "about.titleHighlight": "faith.",
    "about.titlePost": "",
    "about.tagline": "We sow hope and cultivate a thriving future for Venezuelan families.",
    "about.heritageLabel": "Our trajectory",
    "about.milestone1Year": "1996",
    "about.milestone1Text": "Mission founded",
    "about.milestone2Year": "2015",
    "about.milestone2Text": "100% Venezuelan-led",
    "about.body":
      "Since 1996, Venezuela Now has brought medical care, education, and humanitarian aid to communities across Venezuela — through a network of local clinics, schools, and trained leaders. Fully Venezuelan-led since 2015, our work is rooted in faith and proven by results: thousands of patients treated, hundreds of children educated, and communities rebuilt from the ground up.",
    "about.linkMore": "Learn more about our mission",
    "about.videoAlt": "A Venezuela Now medical volunteer comforting a community member outdoors",
    "about.videoPlayAria": "Play video: our work in Venezuela",
    "about.videoTitle": "Video: our work in Venezuela",
    "about.cinemaBadge": "In the field since 1996",
    "about.watchFilm": "Watch our story",
    "about.videoComingSoon": "Our documentary film is in final post-production and will be available soon.",
    "about.videoCloseAria": "Close video dialog",
    "about.since": "Since 1996",
    "about.stat1Label": "Students at SEMWESVEN",
    "about.stat2Label": "Leaders trained (ILI)",
    "about.stat3Label": "Congregations established",
    "about.stat4Label": "Patients served at Wesley Medical Centers",
    "about.stat4Badge": "2025 Impact",

    "cta.eyebrow": "Take action now",
    "cta.heading": "Donate today",
    "cta.body": "Every dollar goes directly to survivors. Let's not wait — they need help now.",
    "cta.button": "Donate now",
    "cta.footnote": "Your donation is tax-deductible · Secure payment processed by Stripe",

    "footer.srHeading": "Footer",
    "footer.mission":
      "Venezuela NOW, Inc. is a 501(c)(3) nonprofit dedicated to supporting survivors of natural disasters in Venezuela.",
    "footer.navHeading": "Navigation",
    "footer.legalHeading": "Legal",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Use",
    "footer.donateButton": "Donate now",
    "footer.orgLine": "Venezuela NOW, Inc. · 501(c)(3) nonprofit organization",
    "footer.allRightsReserved": "All rights reserved.",
    "footer.stripeLine1": "Payments securely processed by Stripe.",
    "footer.stripeLine2": "We do not store card data.",

    "donate.heading": "Donate to Venezuela NOW",
    "donate.body": "Our secure donation form is coming soon.",

    "aboutPage.heading": "About Venezuela NOW",
    "aboutPage.body": "Our full story is coming soon.",

    "newsPage.heading": "News",

    "news.chipAll": "All",
    "news.chipNews": "News",
    "news.chipStory": "Story",
    "news.chipReport": "Report",
    "news.viewAllButton": "View all news",
    "news.fallbackBadge": "English only",
    "news.fallbackNotice": "This article isn't translated into Spanish yet. Showing the English version.",
    "news.downloadReport": "Download report",
    "news.emptyState": "No articles yet. Check back soon.",
    "news.moreNews": "More news",
    "news.breadcrumbHome": "Home",
    "news.breadcrumbNews": "News",
    "news.paginationPrev": "Previous",
    "news.paginationNext": "Next",
    "news.paginationAria": "News pagination",
    "news.pageLabel": "Page",
    "news.articleNotFound": "We couldn't find that article.",
    "news.skeletonLabel": "Loading news…",
  },
  es: {
    "meta.title": "Venezuela NOW",
    "meta.description":
      "Venezuela NOW, Inc. es una organización sin fines de lucro 501(c)(3) dedicada a apoyar a los sobrevivientes de los terremotos en Venezuela con alimentos, refugio y atención médica.",

    "nav.ourWork": "Nuestro trabajo",
    "nav.ministries": "Ministerios",
    "nav.getInvolved": "Involucrarse",
    "nav.about": "Quiénes somos",
    "nav.news": "Noticias",
    "nav.donate": "Donar",
    "nav.homeAria": "Venezuela NOW – Inicio",
    "nav.openMenu": "Abrir menú de navegación",
    "nav.closeMenu": "Cerrar menú de navegación",
    "nav.langLabel": "Idioma",

    "hero.sectionAria": "Portada",
    "hero.title": "Ayuda a los sobrevivientes de los terremotos en Venezuela",
    "hero.subtitle":
      "Miles de familias venezolanas lo han perdido todo. Tu apoyo les da comida, refugio y esperanza hoy.",
    "hero.ctaPrimary": "Donar ahora",
    "hero.ctaSecondary": "Conocer la situación",
    "hero.trustBadge": "Seguro · Procesado por Stripe · Deducible de impuestos",
    "hero.scrollHint": "Conocer más",
    "hero.urgencyBadge": "Respuesta de emergencia activa",
    "hero.newsLabel": "Últimas noticias del terreno",
    "hero.newsDotAria": "Ver actualización:",
    "hero.newsPause": "Pausar galería de noticias",
    "hero.newsPlay": "Reproducir galería de noticias",
    "hero.newsReplay": "Repetir galería de noticias",

    "situation.eyebrow": "Magnitud de la crisis",
    "situation.heading": "La situación en Venezuela",
    "situation.body":
      "Los terremotos que sacudieron Venezuela dejaron a decenas de miles de familias sin hogar, sin agua potable y sin acceso a atención médica. La crisis humanitaria exige una respuesta urgente — y tú puedes ser parte de la solución.",
    "situation.stat1Label": "Personas afectadas",
    "situation.stat1Desc": "Venezolanos impactados directamente por los sismos de 2024.",
    "situation.stat2Label": "Familias sin hogar",
    "situation.stat2Desc": "Hogares completamente destruidos que requieren ayuda urgente.",
    "situation.stat3Label": "Vidas perdidas",
    "situation.stat3Desc":
      "Vidas venezolanas perdidas en los sismos — cada una, una familia que busca esperanza.",

    "response.eyebrow": "En el terreno",
    "response.heading": "Nuestra respuesta, en cifras",
    "response.cardOpen": "Leer historia:",
    "response.cardClose": "Cerrar historia:",
    "response.intro":
      "En las semanas desde los terremotos, los ministerios de Venezuela Now han respondido juntos — llevando útiles escolares y alegría a los niños a través de Zonas Crecer, atención médica mediante clínicas móviles con el Centro Médico Wesley, y la presencia de la Iglesia Metodista Global en las comunidades más golpeadas. Esto es lo que tu apoyo ya hizo posible.",

    "stories.eyebrow": "Desde el terreno",
    "stories.heading": "Historias y noticias",
    "stories.subtitle": "Lo que está pasando en el terreno.",
    "stories.viewAll": "Ver todas →",
    "stories.readMore": "Leer más →",

    "organizations.heading": "Una misión, seis ministerios",
    "organizations.subtitle":
      "Venezuela Now realiza su trabajo a través de una red de fundaciones y programas, cada uno enfocado en una necesidad distinta del país.",
    "organizations.linkMore": "Conocer más",

    "showcase.heading": "Una misión, seis ministerios",
    "showcase.subtitle":
      "Descubre cómo Venezuela Now lleva a cabo su trabajo — desde la formación teológica hasta la atención médica en el terreno.",
    "showcase.prevAria": "Ministerio anterior",
    "showcase.nextAria": "Ministerio siguiente",
    "showcase.closeAria": "Cerrar",

    "about.eyebrow": "Quiénes somos",
    "about.titlePre": "Ayuda real, impulsada por",
    "about.titleHighlight": "la fe.",
    "about.titlePost": "",
    "about.tagline": "Sembramos esperanza y cultivamos un futuro próspero para las familias venezolanas.",
    "about.heritageLabel": "Nuestra trayectoria",
    "about.milestone1Year": "1996",
    "about.milestone1Text": "Inicio de la misión",
    "about.milestone2Year": "2015",
    "about.milestone2Text": "Liderazgo 100% venezolano",
    "about.body":
      "Desde 1996, Venezuela Now lleva atención médica, educación y ayuda humanitaria a comunidades venezolanas en crisis, a través de una red de clínicas, escuelas y líderes formados. Con liderazgo completamente venezolano desde 2015, nuestro trabajo nace de la fe y se demuestra en resultados: miles de pacientes atendidos, cientos de niños educados y comunidades reconstruidas desde sus bases.",
    "about.linkMore": "Conoce más sobre nuestra misión",
    "about.videoAlt": "Voluntaria médica de Venezuela Now acompañando a una vecina de la comunidad",
    "about.videoPlayAria": "Reproducir video: nuestra labor en Venezuela",
    "about.videoTitle": "Video: nuestra labor en Venezuela",
    "about.cinemaBadge": "En el terreno desde 1996",
    "about.watchFilm": "Ver nuestra historia",
    "about.videoComingSoon": "Nuestro documental está en etapa final de edición y estará disponible muy pronto.",
    "about.videoCloseAria": "Cerrar ventana de video",
    "about.since": "Desde 1996",
    "about.stat1Label": "Estudiantes en SEMWESVEN",
    "about.stat2Label": "Líderes capacitados (ILI)",
    "about.stat3Label": "Congregaciones consolidadas",
    "about.stat4Label": "Pacientes atendidos en Centros Médicos Wesley",
    "about.stat4Badge": "Impacto 2025",

    "cta.eyebrow": "Actúa ahora",
    "cta.heading": "Dona hoy",
    "cta.body": "Cada dólar llega directamente a los sobrevivientes. No esperemos más — ellos necesitan ayuda ahora.",
    "cta.button": "Donar ahora",
    "cta.footnote": "Tu donación es deducible de impuestos · Pago seguro procesado por Stripe",

    "footer.srHeading": "Pie de página",
    "footer.mission":
      "Venezuela NOW, Inc. es una organización sin fines de lucro 501(c)(3) dedicada a apoyar a los sobrevivientes de los desastres naturales en Venezuela.",
    "footer.navHeading": "Navegación",
    "footer.legalHeading": "Legal",
    "footer.privacy": "Política de privacidad",
    "footer.terms": "Términos de uso",
    "footer.donateButton": "Donar ahora",
    "footer.orgLine": "Venezuela NOW, Inc. · Organización 501(c)(3)",
    "footer.allRightsReserved": "Todos los derechos reservados.",
    "footer.stripeLine1": "Pagos procesados de forma segura por Stripe.",
    "footer.stripeLine2": "No almacenamos datos de tarjeta.",

    "donate.heading": "Dona a Venezuela NOW",
    "donate.body": "Nuestro formulario de donación seguro estará disponible pronto.",

    "aboutPage.heading": "Acerca de Venezuela NOW",
    "aboutPage.body": "Nuestra historia completa estará disponible pronto.",

    "newsPage.heading": "Noticias",

    "news.chipAll": "Todas",
    "news.chipNews": "Noticias",
    "news.chipStory": "Historia",
    "news.chipReport": "Informe",
    "news.viewAllButton": "Ver todas las noticias",
    "news.fallbackBadge": "Solo en inglés",
    "news.fallbackNotice": "Este artículo aún no está traducido al español. Mostrando la versión en inglés.",
    "news.downloadReport": "Descargar informe",
    "news.emptyState": "Todavía no hay artículos. Vuelve pronto.",
    "news.moreNews": "Más noticias",
    "news.breadcrumbHome": "Inicio",
    "news.breadcrumbNews": "Noticias",
    "news.paginationPrev": "Anterior",
    "news.paginationNext": "Siguiente",
    "news.paginationAria": "Paginación de noticias",
    "news.pageLabel": "Página",
    "news.articleNotFound": "No pudimos encontrar ese artículo.",
    "news.skeletonLabel": "Cargando noticias…",
  },
} as const;
