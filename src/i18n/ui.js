/* Interface copy — everything the template itself says.
   The owner's words live in content/profile.js, never here.
   To add a language: copy the `en` block under a new language code, translate
   it, and list the code in `site.languages`. `npm test` checks that every
   language has the same keys. */

const plural = (one, many) => (n) => `${n} ${n === 1 ? one : many}`;

export const UI = {
  en: {
    languageName: "English",
    skip: "Skip to content",
    nav: {
      label: "Sections",
      previous: "Previous",
      next: "Next",
      keys: "Navigate",
    },
    prefs: {
      language: "Language",
      useLight: "Switch to light theme",
      useDark: "Switch to dark theme",
    },
    common: {
      present: "Present",
      current: "Current",
      inProgress: "In progress",
      downloadCV: "Download CV",
      cvFileName: (name) => `${name} - CV`,
      getInTouch: "Get in touch",
      all: "All",
      website: "Website",
      repository: "Repository",
      verify: "Verify",
      featured: "Featured",
      read: "Read",
      online: "Online",
    },
    profile: { label: "Profile", about: "About", skills: "Skills" },
    timeline: { count: plural("role", "roles"), since: (year) => `since ${year}` },
    talks: {
      count: plural("talk", "talks"),
      countries: plural("country", "countries"),
      list: "All talks",
      filter: "Filter talks",
      slides: "Slides",
      talk: "Talk page",
      video: "Video",
      event: "Event",
      categories: {
        international: "International",
        local: "Local",
        interview: "Interview",
      },
      map: "Where the talks took place",
      mapHint: "Drag to rotate · pick a point",
      talksIn: (place) => `Talks in ${place}`,
      deck: {
        previous: "Previous slide",
        next: "Next slide",
        fullScreen: "Full screen",
        newTab: "Open in a new tab",
        close: "Close",
      },
    },
    projects: { count: plural("project", "projects") },
    education: { count: plural("program", "programs") },
    credentials: {
      count: plural("credential", "credentials"),
      categories: plural("category", "categories"),
    },
    publications: { count: plural("publication", "publications") },
    contact: {
      label: "Contact",
      heading: "Let's talk.",
      copy: "Copy address",
      copied: "Copied",
    },
  },

  es: {
    languageName: "Español",
    skip: "Saltar al contenido",
    nav: {
      label: "Secciones",
      previous: "Anterior",
      next: "Siguiente",
      keys: "Navegar",
    },
    prefs: {
      language: "Idioma",
      useLight: "Cambiar a tema claro",
      useDark: "Cambiar a tema oscuro",
    },
    common: {
      present: "Actualidad",
      current: "Actual",
      inProgress: "En curso",
      downloadCV: "Descargar CV",
      cvFileName: (name) => `${name} - CV`,
      getInTouch: "Hablemos",
      all: "Todas",
      website: "Sitio web",
      repository: "Repositorio",
      verify: "Verificar",
      featured: "Destacada",
      read: "Leer",
      online: "En línea",
    },
    profile: { label: "Perfil", about: "Sobre mí", skills: "Habilidades" },
    timeline: { count: plural("rol", "roles"), since: (year) => `desde ${year}` },
    talks: {
      count: plural("charla", "charlas"),
      countries: plural("país", "países"),
      list: "Todas las charlas",
      filter: "Filtrar charlas",
      slides: "Diapositivas",
      talk: "Página de la charla",
      video: "Video",
      event: "Evento",
      categories: {
        international: "Internacional",
        local: "Local",
        interview: "Entrevista",
      },
      map: "Dónde fueron las charlas",
      mapHint: "Arrastra para girar · elige un punto",
      talksIn: (place) => `Charlas en ${place}`,
      deck: {
        previous: "Diapositiva anterior",
        next: "Diapositiva siguiente",
        fullScreen: "Pantalla completa",
        newTab: "Abrir en una pestaña nueva",
        close: "Cerrar",
      },
    },
    projects: { count: plural("proyecto", "proyectos") },
    education: { count: plural("programa", "programas") },
    credentials: {
      count: plural("credencial", "credenciales"),
      categories: plural("categoría", "categorías"),
    },
    publications: { count: plural("publicación", "publicaciones") },
    contact: {
      label: "Contacto",
      heading: "Hablemos.",
      copy: "Copiar dirección",
      copied: "Copiado",
    },
  },
};

export const UI_LANGUAGES = Object.keys(UI);
