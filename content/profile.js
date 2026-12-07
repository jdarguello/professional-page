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
    name: { given: "Juan David", family: "Argüello Plata" },
    headline: {
      en: "Open Source Program Office Lead & Cloud Architect",
      es: "Líder de Oficina Open Source y Arquitecto Cloud",
    },
    location: "Bucaramanga, Colombia",
    photo: null, // "assets/profile.jpg" — until then a monogram card is shown
    roles: [
      { en: "Open source governance lead", es: "Líder de gobierno open source" },
      { en: "Kubernetes-certified cloud architect", es: "Arquitecto cloud certificado en Kubernetes" },
      { en: "PhD candidate in Engineering", es: "Candidato a doctor en Ingeniería" },
      { en: "Fulbright–Minciencias scholar", es: "Becario Fulbright–Minciencias" },
      { en: "Co-inventor of a patented extraction plant", es: "Coinventor de una planta de extracción patentada" },
    ],
    summary: {
      en: "I run Bancolombia's Open Source Program Office and its team of 15 developers. I led the resolution of open source compliance issues that could have cost the bank nearly US$6 million in legal action, and defined GenAI-based quality and security controls for Grupo Cibest that cut time to market by more than 30%. I came to software from mechanical engineering, writing Python tools that automated structural design and engineering simulation.",
      es: "Dirijo la Oficina Open Source de Bancolombia y su equipo de 15 desarrolladores. Lideré la resolución de problemas de cumplimiento de licencias open source que podrían haberle costado al banco cerca de US$6 millones en acciones legales, y establecí para el Grupo Cibest controles de calidad y seguridad basados en GenAI que redujeron en más de un 30% el tiempo de salida a producción. Llegué al software desde la ingeniería mecánica, escribiendo en Python herramientas que automatizaban el diseño estructural y la simulación numérica.",
    },
    about: [
      {
        en: "If it doesn't exist, build it. In my first job as a mechanical engineer, at the metal-structures manufacturer SIMMA, that meant leaving behind Python software that designed structural members and produced cost reports, engineering reports to international standards and CAD drawings on its own. In my master's research at Universidad Industrial de Santander (UIS), it meant writing CFD-DEM simulation software in Python and C++ to design a solids-separation process that reached nearly 90% separation.",
        es: "Si no existe, créalo. En mi primer trabajo como ingeniero mecánico, en SIMMA, una empresa de estructuras metálicas, eso significó dejar un software en Python que diseñaba los miembros estructurales y generaba por sí solo los reportes económicos, los informes de ingeniería según normas internacionales y los planos CAD. En mi investigación de maestría en la Universidad Industrial de Santander (UIS), significó escribir en Python y C++ un software de simulación CFD-DEM para diseñar un proceso de separación de sólidos que llegó a separar cerca del 90% de los sólidos.",
      },
      {
        en: "Whatever I learn, I pass on. At Tata Consultancy Services I trained more than a hundred developers in Java, Python, TypeScript, Angular, Spring Boot and CI/CD, and advised Sura and Bancolombia on Open Banking, API architecture and cloud security built on IAM and RBAC. At UIS I taught software development, testing and secure coding to more than 200 students.",
        es: "Lo que aprendo, lo enseño. En Tata Consultancy Services formé a más de cien desarrolladores en Java, Python, TypeScript, Angular, Spring Boot y CI/CD, y asesoré a Sura y a Bancolombia en Open Banking, arquitectura de APIs y seguridad en la nube basada en IAM y RBAC. En la UIS les enseñé desarrollo de software, pruebas y desarrollo seguro a más de 200 estudiantes.",
      },
      {
        en: "My recent study follows the direction of my work at the bank, toward AI and secure cloud platforms: a postgraduate program in AI and machine learning at UT Austin, and in 2025 the CKS, KCSA and KCNA certifications on top of my CKA and CKAD.",
        es: "Mis estudios recientes siguen la misma dirección que mi trabajo en el banco, hacia la IA y las plataformas cloud seguras: un posgrado en inteligencia artificial y machine learning en UT Austin y, en 2025, las certificaciones CKS, KCSA y KCNA, que se suman a mis CKA y CKAD.",
      },
    ],
    highlights: [
      { value: "~US$6M", label: { en: "Legal exposure averted through OSS compliance", es: "Riesgo legal evitado con cumplimiento open source" } },
      { value: "30%+", label: { en: "Shorter time to market with GenAI controls", es: "Menos tiempo de salida a producción con controles GenAI" } },
      { value: "100+", label: { en: "Developers trained at TCS", es: "Desarrolladores formados en TCS" } },
      { value: "5", label: { en: "Kubernetes certifications", es: "Certificaciones de Kubernetes" } },
    ],
    skills: [
      {
        name: { en: "Open source governance", es: "Gobierno open source" },
        items: [
          { en: "License compliance", es: "Cumplimiento de licencias" },
          "InnerSource",
          { en: "Governance models", es: "Modelos de gobierno" },
          { en: "GenAI quality and security controls", es: "Controles de calidad y seguridad con GenAI" },
        ],
      },
      {
        name: { en: "Cloud & security", es: "Cloud y seguridad" },
        items: ["Kubernetes", "Docker", "AWS", "GitHub Actions", "DevSecOps", "IAM / RBAC", "OPA", "Falco", "gVisor"],
      },
      {
        name: { en: "Software development", es: "Desarrollo de software" },
        items: ["Python", "Java", "Spring Boot", "TypeScript", "Angular", "Django", "Go", "C++", "PostgreSQL", "MongoDB"],
      },
      {
        name: { en: "AI & machine learning", es: "IA y machine learning" },
        items: [
          "Machine learning",
          "Deep learning",
          "TensorFlow",
          { en: "Computer vision", es: "Visión por computador" },
          { en: "Natural language processing", es: "Procesamiento de lenguaje natural" },
        ],
      },
      {
        name: { en: "Numerical simulation", es: "Simulación numérica" },
        items: ["FEM", "CFD", "DEM", "gmsh"],
      },
    ],
  },

  links: {
    email: "juandavidarguello@gmail.com",
    profiles: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/jdap" },
      { label: "GitHub", url: "https://github.com/jdarguello" },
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
