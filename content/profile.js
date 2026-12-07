/* ============================================================
   YOUR PROFILE — the only file you need to edit.

   Everything on the page comes from here. The person below is a fictional
   sample; replace her with you. Field-by-field reference: content/README.md.
   After editing, run `npm run validate` (or `npm test`).

   Text can be a plain string (same in every language) or an object keyed by
   language: { en: "Career", es: "Carrera" }.
   Dates are "YYYY" or "YYYY-MM". `end: null` means "still going".
   Files (photo, logos, CV) are paths under public/, e.g. "assets/profile.jpg".
   ============================================================ */

export default {
  site: {
    languages: ["en", "es"], // the first one is the default
    theme: {
      hue: 155, // accent colour, 0–360 on the OKLCH wheel (155 = green, 250 = blue, 28 = vermilion)
      mode: "auto", // "auto" follows the visitor's system; or force "light" / "dark"
    },
    url: null, // your public address, e.g. "https://you.github.io/professional-page/"
  },

  identity: {
    name: { given: "Lucía", family: "Herrera Vidal" },
    headline: { en: "Data & ML Platform Engineer", es: "Ingeniera de Plataformas de Datos y ML" },
    location: { en: "Bogotá, Colombia", es: "Bogotá, Colombia" },
    availability: { en: "Open to speaking invitations", es: "Disponible para charlas" },
    photo: null, // "assets/profile.jpg" — until then a monogram card is shown
    roles: [
      { en: "Data platform engineer", es: "Ingeniera de plataformas de datos" },
      { en: "ML infrastructure lead", es: "Líder de infraestructura de ML" },
      { en: "Conference speaker", es: "Conferencista" },
      { en: "Open-source maintainer", es: "Mantenedora de código abierto" },
    ],
    summary: {
      en: "I build the data and machine-learning platforms that product teams rely on every day: pipelines that finish on time, features that mean the same thing everywhere, and models that are boring to operate.",
      es: "Construyo las plataformas de datos y aprendizaje automático de las que dependen los equipos de producto: pipelines que terminan a tiempo, features que significan lo mismo en todas partes y modelos aburridos de operar.",
    },
    about: [
      {
        en: "Nine years in, I still enjoy the unglamorous part of data work most. I started out writing nightly batch jobs for a logistics startup, and since then I have moved steadily toward the platform side: scheduling, lineage, feature stores and the tooling around them.",
        es: "Tras nueve años, lo que más disfruto sigue siendo la parte menos vistosa del trabajo con datos. Empecé escribiendo procesos batch nocturnos en una startup de logística y desde entonces me he movido hacia la plataforma: orquestación, linaje, feature stores y las herramientas que los rodean.",
      },
      {
        en: "I teach a data-systems course one evening a week, co-organize a local meetup, and maintain a few small open-source tools that came out of problems I kept solving twice.",
        es: "Dicto un curso de sistemas de datos una noche por semana, coorganizo un meetup local y mantengo algunas herramientas de código abierto que nacieron de problemas que resolví más de una vez.",
      },
    ],
    highlights: [
      { value: "9", label: { en: "Years in data engineering", es: "Años en ingeniería de datos" } },
      { value: "40+", label: { en: "Models in production", es: "Modelos en producción" } },
      { value: "5", label: { en: "Conference talks", es: "Charlas en conferencias" } },
      { value: "3", label: { en: "Open-source tools", es: "Herramientas de código abierto" } },
    ],
    skills: [
      {
        name: { en: "Data platforms", es: "Plataformas de datos" },
        items: ["Apache Spark", "Kafka", "Airflow", "dbt", "DuckDB", "PostgreSQL"],
      },
      {
        name: { en: "Machine learning", es: "Aprendizaje automático" },
        items: ["Feature stores", "MLflow", "PyTorch", "Model serving", "Evaluation"],
      },
      {
        name: { en: "Cloud & delivery", es: "Nube y entrega" },
        items: ["AWS", "Google Cloud", "Kubernetes", "Terraform", "GitHub Actions"],
      },
      {
        name: { en: "Languages", es: "Lenguajes" },
        items: ["Python", "SQL", "Go", "Rust"],
      },
    ],
  },

  links: {
    email: "hello@example.com",
    cv: "assets/cv-es.pdf", // one file for everyone, or one per language: { en: "assets/cv-en.pdf", es: "assets/cv-es.pdf" }
    profiles: [
      { label: "GitHub", url: "https://example.com/github" },
      { label: "LinkedIn", url: "https://example.com/linkedin" },
      { label: "Google Scholar", url: "https://example.com/scholar" },
    ],
  },

  /* Each entry becomes a screen, in this order. Remove what you don't need,
     reorder freely, or use a type twice (two timelines below). */
  sections: [
    {
      id: "career",
      type: "timeline",
      label: { en: "Career", es: "Carrera" },
      groups: [
        {
          name: { en: "Professional experience", es: "Experiencia profesional" },
          items: [
            {
              id: "kite-staff",
              title: { en: "Staff Data Platform Engineer", es: "Ingeniera Staff de Plataforma de Datos" },
              org: "Kite Analytics",
              start: "2023-04",
              end: null,
              kind: { en: "Engineering", es: "Ingeniería" },
              location: { en: "Bogotá · Hybrid", es: "Bogotá · Híbrido" },
              logo: "assets/orgs/kite.svg",
              notes: [
                {
                  en: "Lead the platform group that runs scheduling, lineage and the feature store for 14 product teams.",
                  es: "Lidero el grupo de plataforma que opera la orquestación, el linaje y el feature store para 14 equipos de producto.",
                },
                {
                  en: "Cut the median time to ship a new model from six weeks to nine days by standardizing training and serving.",
                  es: "Reduje la mediana para llevar un modelo a producción de seis semanas a nueve días al estandarizar entrenamiento y despliegue.",
                },
                {
                  en: "Introduced cost reporting per pipeline, which removed about a third of the nightly compute bill.",
                  es: "Introduje reportes de costo por pipeline, lo que eliminó cerca de un tercio del gasto nocturno de cómputo.",
                },
              ],
              tags: [
                { en: "Feature store", es: "Feature store" },
                { en: "Lineage", es: "Linaje" },
                { en: "6 weeks → 9 days", es: "6 semanas → 9 días" },
              ],
            },
            {
              id: "aurora-senior",
              title: { en: "Senior Data Engineer", es: "Ingeniera de Datos Senior" },
              org: "Aurora Freight",
              start: "2020-02",
              end: "2023-03",
              kind: { en: "Engineering", es: "Ingeniería" },
              logo: "assets/orgs/aurora.svg",
              notes: [
                {
                  en: "Rebuilt the shipment-tracking pipeline on streaming, taking data freshness from hours to under two minutes.",
                  es: "Reconstruí el pipeline de seguimiento de envíos sobre streaming, llevando la frescura de los datos de horas a menos de dos minutos.",
                },
                {
                  en: "Mentored four engineers; two now lead their own teams.",
                  es: "Fui mentora de cuatro ingenieros; dos lideran hoy sus propios equipos.",
                },
              ],
              tags: [
                { en: "Streaming", es: "Streaming" },
                { en: "Mentoring", es: "Mentoría" },
              ],
            },
            {
              id: "tayrona-engineer",
              title: { en: "Data Engineer", es: "Ingeniera de Datos" },
              org: "Tayrona Labs",
              start: "2017-07",
              end: "2020-01",
              kind: { en: "Startup", es: "Startup" },
              notes: [
                {
                  en: "First data hire. Set up the warehouse, the nightly jobs and the first dashboards the company ran on.",
                  es: "Primera contratación de datos. Monté la bodega, los procesos nocturnos y los primeros tableros con los que operó la empresa.",
                },
              ],
              tags: [{ en: "Warehouse from zero", es: "Bodega desde cero" }],
            },
          ],
        },
        {
          name: { en: "Teaching", es: "Docencia" },
          items: [
            {
              id: "meridiano-lecturer",
              title: { en: "Adjunct Lecturer, Data Systems", es: "Profesora de cátedra, Sistemas de Datos" },
              org: "Instituto Tecnológico Meridiano",
              start: "2021-08",
              end: null,
              kind: { en: "Teaching", es: "Docencia" },
              logo: "assets/orgs/meridiano.svg",
              notes: [
                {
                  en: "Teach a graduate evening course on storage engines, batch and streaming; about 30 students per term.",
                  es: "Dicto un curso nocturno de posgrado sobre motores de almacenamiento, batch y streaming; cerca de 30 estudiantes por semestre.",
                },
              ],
            },
          ],
        },
      ],
    },

    {
      id: "research",
      type: "timeline",
      label: { en: "Research & teaching", es: "Investigación y docencia" },
      intro: {
        en: "At Industrial University of Santander I helped scale a lab extraction method into a patented industrial plant, then came back for my master's to write the Python and C++ software that simulates its solid–fluid separation.",
        es: "En la Universidad Industrial de Santander ayudé a llevar un método de extracción de laboratorio a una planta industrial patentada, y volví en la maestría para escribir en Python y C++ el software que simula su separación sólido-fluido.",
      },
      groups: [
        {
          name: { en: "Research", es: "Investigación" },
          items: [
            {
              id: "graduate-research-assistant",
              title: { en: "Graduate Research Assistant", es: "Auxiliar de investigación de posgrado" },
              org: {
                en: "Industrial University of Santander · CIBIMOL/CENIVAM",
                es: "Universidad Industrial de Santander · CIBIMOL/CENIVAM",
              },
              start: "2019",
              end: "2020-12",
              notes: [
                {
                  en: "Wrote Python and C++ software that predicts solid–fluid separation during extraction through a coupled fluid–particle (CFD-DEM) simulation, and used it to optimise sediment collection to nearly 90% solids separation.",
                  es: "Desarrollé en Python y C++ un software que predice la separación sólido-fluido durante la extracción con una simulación acoplada fluido-partícula (CFD-DEM), y con él optimicé la recolección de sedimentos hasta casi un 90% de separación de sólidos.",
                },
                {
                  en: "Automated the design of a sedimentation system for dense substances with open-source tools, Jupyter and my own meshing libraries built on gmsh.",
                  es: "Automaticé el diseño de un sistema de sedimentación de sustancias densas con herramientas de código abierto, Jupyter y librerías de mallado propias basadas en gmsh.",
                },
                {
                  en: "Improved the extraction plant's structural design with the finite element method (FEM), and analysed a ball mill's structural behaviour with FEM and the discrete element method (DEM).",
                  es: "Mejoré el diseño estructural de la planta de extracción con elementos finitos (FEM) y, combinándolos con elementos discretos (DEM), analicé el comportamiento estructural de un molino de bolas.",
                },
                {
                  en: "Researched and specified the vacuum evaporator that produces the extracts and recovers the solvent.",
                  es: "Investigué y definí el evaporador al vacío que produce los extractos y recupera el solvente.",
                },
              ],
              tags: [
                "Python · C++",
                "CFD-DEM",
                { en: "Nearly 90% solids separation", es: "Casi 90% de separación de sólidos" },
              ],
            },
            {
              id: "undergraduate-research-assistant",
              title: { en: "Undergraduate Research Assistant", es: "Auxiliar de investigación de pregrado" },
              org: {
                en: "Industrial University of Santander · CIBIMOL/CENIVAM",
                es: "Universidad Industrial de Santander · CIBIMOL/CENIVAM",
              },
              start: "2016-04",
              end: "2017-06",
              notes: [
                {
                  en: "Co-invented the patented extraction plant that applies matrix solid-phase dispersion (MSPD) on an industrial scale.",
                  es: "Fui coinventor de la planta de extracción patentada que aplica la dispersión de matriz en fase sólida (MSPD) a escala industrial.",
                },
                {
                  en: "Studied MSPD at lab scale, where it is used to analyse organic samples, and defined the mechanisms needed to scale it up for mass production.",
                  es: "Estudié la MSPD a escala de laboratorio, donde se usa para analizar muestras orgánicas, y definí los mecanismos necesarios para escalarla a producción masiva.",
                },
                {
                  en: "Designed and built the plant's prototype, which processes organic matter into extracts.",
                  es: "Diseñé y construí el prototipo de la planta, que transforma materia orgánica en extractos.",
                },
              ],
              tags: [
                { en: "Patent", es: "Patente" },
                { en: "Lab to industrial scale", es: "Del laboratorio a la industria" },
              ],
            },
          ],
        },
        {
          name: { en: "Teaching", es: "Docencia" },
          items: [
            {
              id: "programming-instructor",
              title: { en: "Programming Instructor", es: "Profesor de programación" },
              org: { en: "Industrial University of Santander", es: "Universidad Industrial de Santander" },
              start: "2021-05",
              end: "2021-12",
              notes: [
                {
                  en: "Designed and taught programming lessons for more than 200 students, covering Python, Java, JavaScript, Angular, Django and Spring Boot.",
                  es: "Enseñé Python, Java, JavaScript, Angular, Django y Spring Boot a más de 200 estudiantes, en clases que yo mismo diseñé.",
                },
                {
                  en: "Taught the checks a team runs before code ships, not just the syntax: static code analysis, unit and integration testing, and vulnerability scanning.",
                  es: "Más allá de la sintaxis, enseñé los controles que un equipo aplica antes de llevar código a producción: análisis estático, pruebas unitarias y de integración, y escaneo de vulnerabilidades.",
                },
              ],
              tags: [
                { en: "200+ students", es: "Más de 200 estudiantes" },
                { en: "Secure development", es: "Desarrollo seguro" },
              ],
            },
          ],
        },
      ],
    },

    {
      id: "education",
      type: "education",
      label: { en: "Education", es: "Educación" },
      items: [
        {
          id: "applied-statistics",
          title: { en: "Specialization in Applied Statistics", es: "Especialización en Estadística Aplicada" },
          org: "Escuela Abierta de Datos",
          start: "2026-02",
          end: null,
          notes: [
            {
              en: "Part-time program focused on experiment design and causal inference.",
              es: "Programa de medio tiempo enfocado en diseño de experimentos e inferencia causal.",
            },
          ],
        },
        {
          id: "msc-computer-science",
          title: { en: "M.Sc. Computer Science", es: "Maestría en Ciencias de la Computación" },
          org: "Instituto Tecnológico Meridiano",
          start: "2018-01",
          end: "2019-12",
          logo: "assets/orgs/meridiano.svg",
          award: { en: "Graduated with distinction", es: "Graduada con distinción" },
          notes: [
            {
              en: "Thesis on incremental scheduling for data pipelines.",
              es: "Tesis sobre orquestación incremental de pipelines de datos.",
            },
          ],
        },
        {
          id: "beng-systems",
          title: { en: "B.Eng. Systems Engineering", es: "Ingeniería de Sistemas" },
          org: "Universidad Altiplano",
          start: "2012-01",
          end: "2016-12",
          notes: [
            {
              en: "Teaching assistant for databases and algorithms.",
              es: "Monitora de bases de datos y algoritmos.",
            },
          ],
        },
      ],
    },

    {
      id: "certifications",
      type: "credentials",
      label: { en: "Certifications", es: "Certificaciones" },
      categories: [
        {
          id: "cloud",
          name: { en: "Cloud", es: "Nube" },
          items: [
            { name: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services", year: 2024, level: "Associate", featured: true, url: "https://example.com/verify/aws-saa" },
            { name: "Google Cloud Professional Data Engineer", issuer: "Google Cloud", year: 2023, level: "Professional", featured: true },
            { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: 2021, level: "Foundational" },
            { name: "Microsoft Azure Fundamentals", issuer: "Microsoft", year: 2021, level: "Foundational" },
          ],
        },
        {
          id: "data-ml",
          name: { en: "Data & ML", es: "Datos y ML" },
          items: [
            { name: "Databricks Certified Data Engineer Professional", issuer: "Databricks", year: 2025, level: "Professional", featured: true },
            { name: "dbt Analytics Engineering Certification", issuer: "dbt Labs", year: 2024 },
            { name: "TensorFlow Developer Certificate", issuer: "Google", year: 2022 },
          ],
        },
        {
          id: "platform",
          name: { en: "Platform & delivery", es: "Plataforma y entrega" },
          items: [
            { name: "Certified Kubernetes Administrator", issuer: "The Linux Foundation", year: 2024 },
            { name: "HashiCorp Certified: Terraform Associate", issuer: "HashiCorp", year: 2023, level: "Associate" },
            { name: "GitHub Actions", issuer: "GitHub", year: 2023 },
          ],
        },
        {
          id: "practice",
          name: { en: "Ways of working", es: "Formas de trabajo" },
          items: [{ name: "Professional Scrum Master I", issuer: "Scrum.org", year: 2020 }],
        },
      ],
    },

    {
      id: "publications",
      type: "publications",
      label: { en: "Publications", es: "Publicaciones" },
      items: [
        {
          id: "lineage-aware-scheduling",
          title: "Lineage-aware scheduling for incremental data pipelines",
          authors: "L. Herrera Vidal, M. Ortega, S. Kim",
          venue: "Workshop on Data Systems Engineering",
          date: "2024-06",
          kind: { en: "Conference paper", es: "Artículo de conferencia" },
          url: "https://example.com/papers/lineage-aware-scheduling",
        },
        {
          id: "feature-reuse-field-study",
          title: "A field study of feature reuse in mid-size ML teams",
          authors: "L. Herrera Vidal, A. Duarte",
          venue: "Journal of Applied Data Engineering",
          date: "2022-11",
          kind: { en: "Journal article", es: "Artículo de revista" },
          url: "https://example.com/papers/feature-reuse",
        },
        {
          id: "msc-thesis",
          title: {
            en: "Incremental scheduling of data pipelines under freshness constraints",
            es: "Orquestación incremental de pipelines de datos con restricciones de frescura",
          },
          authors: "L. Herrera Vidal",
          venue: "Instituto Tecnológico Meridiano",
          date: "2019",
          kind: { en: "Master's thesis", es: "Tesis de maestría" },
        },
      ],
    },
  ],

  contact: {
    heading: { en: "Let's build something useful.", es: "Construyamos algo útil." },
    sub: {
      en: "Data platforms, ML infrastructure, or a stage to share what worked. Email is the fastest way to reach me.",
      es: "Plataformas de datos, infraestructura de ML o un escenario para contar lo que funcionó. El correo es la forma más rápida de encontrarme.",
    },
    meta: [
      { en: "Based in Bogotá, Colombia · UTC−5", es: "Bogotá, Colombia · UTC−5" },
      { en: "English · Spanish", es: "Inglés · Español" },
    ],
  },
};
