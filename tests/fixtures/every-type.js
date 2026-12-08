/* One entry of every section type, in two languages, with every optional
   field filled in (minimal.js is the opposite: every optional field absent).
   Tests render both. It also lets you look at every screen type regardless
   of what content/profile.js uses:

     PROFILE=tests/fixtures/every-type.js npm run dev

   When you add a section type or a field, add it here too. */

const both = (en, es) => ({ en, es });

export default {
  site: { languages: ["en", "es"], theme: { hue: 250, mode: "auto" }, url: "https://example.com/" },

  identity: {
    name: { given: "Ada María", family: "Example Fixture" },
    monogram: "AE",
    headline: both("Reference Engineer", "Ingeniera de Referencia"),
    location: both("Anywhere", "Cualquier lugar"),
    availability: both("Available", "Disponible"),
    roles: [both("First role", "Primer rol"), both("Second role", "Segundo rol")],
    summary: both("A profile that exists to exercise every field.", "Un perfil que existe para ejercitar cada campo."),
    about: [both("First paragraph.", "Primer párrafo."), both("Second paragraph.", "Segundo párrafo.")],
    highlights: [{ value: "10+", label: both("Years", "Años") }, { value: "3", label: both("Things", "Cosas") }],
    skills: [{ name: both("Group", "Grupo"), items: ["One", both("Two", "Dos")] }],
  },

  links: {
    email: "ada@example.com",
    profiles: [{ label: "Site", url: "https://example.com/ada" }],
  },

  sections: [
    {
      id: "work",
      type: "timeline",
      label: both("Work", "Trabajo"),
      intro: both("An introduction under the title.", "Una introducción bajo el título."),
      groups: [
        {
          name: both("Group name", "Nombre del grupo"),
          items: [
            {
              id: "current-role",
              title: both("Current role", "Rol actual"),
              org: both("Example Org", "Organización Ejemplo"),
              start: "2022-03",
              end: null,
              kind: both("Kind", "Tipo"),
              location: both("Remote", "Remoto"),
              notes: [both("A note.", "Una nota.")],
              tags: [both("Tag", "Etiqueta")],
              url: "https://example.com/org",
            },
            { id: "bare-role", title: "Bare role", org: "No details", start: "2019", end: "2022-02" },
          ],
        },
      ],
    },
    {
      id: "talks",
      type: "talks",
      label: both("Talks", "Charlas"),
      items: [
        {
          id: "in-person",
          event: both("Example Conf", "Conf Ejemplo"),
          title: both("A talk", "Una charla"),
          date: "2025-06",
          category: "international",
          city: both("Lisbon", "Lisboa"),
          country: "PT",
          coords: [38.72, -9.14],
          desc: both("What it covered.", "De qué trató."),
          /* Slides as a deck: an HTML file under slides/, beside this file,
             shown on the page. "next-door" below has slides as a link. */
          links: {
            slides: "slides/sample-deck/index.html",
            talk: "https://example.com/conf/talk",
            video: "https://example.com/video",
            event: "https://example.com/conf",
          },
        },
        {
          id: "at-home",
          event: both("Local meetup", "Meetup local"),
          title: both("A talk at home", "Una charla en casa"),
          date: "2025-02",
          category: "local",
          city: "Oslo",
          country: "NO",
          coords: [59.91, 10.75],
        },
        /* Two talks in one place, which gives its marker a count, and that
           place close enough to Oslo for their labels to need room. */
        {
          id: "next-door",
          event: both("Regional conf", "Conf regional"),
          title: both("A talk next door", "Una charla al lado"),
          date: "2024-10",
          category: "international",
          city: "Aberdeen",
          country: "GB",
          coords: [57.15, -2.09],
          links: { slides: "https://example.com/slides" },
        },
        { id: "online", event: "Webinar", title: "An online talk", date: "2024", category: "interview" },
        {
          id: "next-door-again",
          event: "Regional meetup",
          title: "A second talk next door",
          date: "2023-05",
          category: "local",
          city: "Aberdeen",
          country: "GB",
          coords: [57.15, -2.09],
        },
      ],
    },
    {
      id: "projects",
      type: "projects",
      label: both("Projects", "Proyectos"),
      items: [
        {
          id: "full-project",
          name: both("Full project", "Proyecto completo"),
          tag: both("Tag", "Etiqueta"),
          desc: both("With every field.", "Con todos los campos."),
          tech: ["One", "Two"],
          url: "https://example.com/project",
          repo: "https://example.com/project.git",
        },
        { id: "bare-project", name: "Bare project", desc: "Only what is required." },
      ],
    },
    {
      id: "education",
      type: "education",
      label: both("Education", "Educación"),
      items: [
        {
          id: "degree",
          title: both("A degree", "Un título"),
          org: both("Example University", "Universidad Ejemplo"),
          start: "2010",
          end: "2014",
          award: both("An award", "Un premio"),
          notes: [both("A note.", "Una nota.")],
          url: "https://example.com/university",
        },
        { id: "course", title: "A course in progress", org: "Example School", end: null },
      ],
    },
    {
      id: "credentials",
      type: "credentials",
      label: both("Credentials", "Credenciales"),
      categories: [
        {
          id: "first",
          name: both("First category", "Primera categoría"),
          items: [
            {
              name: both("A credential", "Una credencial"),
              issuer: "Example Issuer",
              year: 2024,
              level: both("Advanced", "Avanzado"),
              url: "https://example.com/verify",
              featured: true,
            },
            { name: "A bare credential", issuer: "Example Issuer", year: "2020" },
          ],
        },
        { id: "second", name: "Second category", items: [{ name: "Another", issuer: "Other", year: 2019 }] },
      ],
    },
    {
      id: "publications",
      type: "publications",
      label: both("Publications", "Publicaciones"),
      items: [
        {
          id: "paper",
          title: both("A paper", "Un artículo"),
          authors: "A. Example, B. Sample",
          venue: both("Example Journal", "Revista Ejemplo"),
          date: "2023-09",
          kind: both("Article", "Artículo"),
          url: "https://example.com/paper",
        },
        { id: "note", title: "A bare note", date: "2021" },
      ],
    },
  ],

  contact: {
    heading: both("Say hello.", "Saluda."),
    sub: both("A line under the heading.", "Una línea bajo el título."),
    meta: [both("A footer line", "Una línea al pie")],
  },
};
