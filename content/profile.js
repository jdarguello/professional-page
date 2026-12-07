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
      { en: "PhD candidate in Engineering", es: "Candidato a doctor en Ingeniería" },
      { en: "Fulbright–Minciencias scholar", es: "Becario Fulbright–Minciencias" },
      { en: "Patent co-inventor", es: "Coinventor de una patente" },
    ],
    summary: {
      en: "I run Bancolombia's Open Source Program Office and its team of 15 developers. I spared the bank legal action that could have cost nearly US$6 million by leading the work that resolved its open source compliance issues. Across the banking group, I defined GenAI-based quality and security controls that cut time to market by more than 30%.",
      es: "Dirijo la Oficina Open Source de Bancolombia y su equipo de 15 desarrolladores. Le evité al banco acciones legales que podían costarle cerca de US$6 millones liderando el trabajo que resolvió sus problemas de cumplimiento en software open source. En todo el grupo bancario definí controles de calidad y seguridad basados en GenAI que recortaron en más de un 30% el tiempo de salida a producción.",
    },
    about: [
      {
        en: "If it doesn't exist, build it. As an undergraduate researcher at Universidad Industrial de Santander (UIS), I designed and built the prototype of a plant that produces vegetable extracts. The plant was patented, and I am one of its co-inventors. For my master's, I designed the filtering stage of a plant of the same kind and wrote Python and C++ software that predicts how the solids separate from the fluid. In simulation, the design separated nearly 90% of the solids.",
        es: "Si no existe, créalo. Cuando era estudiante de pregrado y auxiliar de investigación en la Universidad Industrial de Santander (UIS), diseñé y construí el prototipo de una planta que produce extractos vegetales. La planta quedó patentada y soy uno de sus coinventores. En la maestría diseñé la etapa de filtrado de una planta del mismo tipo y escribí en Python y C++ un software que predice cómo se separan los sólidos del fluido. En la simulación, el diseño logró separar cerca del 90% de los sólidos.",
      },
      {
        en: "Between the two degrees, I worked as a mechanical engineer at SIMMA, a manufacturer of metal structures. When I left, I handed over a finished design tool written in Python. It designed structural members automatically and produced cost reports, engineering reports to international standards, and 2D and 3D CAD drawings.",
        es: "Entre el pregrado y la maestría trabajé como ingeniero mecánico en SIMMA, un fabricante de estructuras metálicas. Al irme, le dejé a la empresa un software de diseño terminado, hecho en Python. El programa diseñaba automáticamente los miembros estructurales y generaba los informes de costos, los informes de ingeniería según normas internacionales y los planos CAD en 2D y 3D.",
      },
      {
        en: "Whatever I learn, I pass on. As a technical lead at Tata Consultancy Services (TCS), I was in charge of training more than 100 developers in programming languages, frameworks and CI/CD. At UIS, I taught more than 200 students programming, code quality and security practices, in lessons I designed myself.",
        es: "Lo que aprendo, lo enseño. Como líder técnico en Tata Consultancy Services (TCS), dirigí la formación de más de 100 desarrolladores en lenguajes de programación, frameworks y CI/CD. En la UIS diseñé y dicté clases de programación, prácticas de calidad y desarrollo seguro a más de 200 estudiantes.",
      },
      {
        en: "Security runs through my cloud work. For TCS's clients, I led cloud security design: access control based on IAM and RBAC, and tools such as Falco, OPA and gVisor sandboxing. Since 2024 I have earned five Kubernetes certifications, including Certified Kubernetes Security Specialist.",
        es: "La seguridad atraviesa mi trabajo en la nube. Para los clientes de TCS lideré las definiciones de seguridad en la nube: control de acceso basado en IAM y RBAC, y herramientas como Falco, OPA y el sandboxing de gVisor. Desde 2024 he obtenido cinco certificaciones de Kubernetes, entre ellas la Certified Kubernetes Security Specialist.",
      },
      {
        en: "In 2024 I completed a postgraduate program in AI and machine learning at the University of Texas at Austin, the same year I was awarded a Fulbright–Minciencias scholarship. I am a PhD candidate in Engineering at UIS.",
        es: "En 2024 terminé el programa de posgrado en inteligencia artificial y machine learning de la Universidad de Texas en Austin, el mismo año en que recibí la beca Fulbright–Minciencias. Soy candidato a doctor en Ingeniería en la UIS.",
      },
    ],
    highlights: [
      { value: "~US$6M", label: { en: "Legal exposure averted", es: "Riesgo legal evitado" } },
      { value: "30%+", label: { en: "Cut in time to market", es: "Menos tiempo a producción" } },
      { value: "15", label: { en: "Developers led", es: "Desarrolladores a cargo" } },
      { value: "100+", label: { en: "Developers trained", es: "Desarrolladores formados" } },
    ],
    skills: [
      {
        name: { en: "Open source governance", es: "Gobernanza open source" },
        items: [
          "OSPO",
          { en: "OSS compliance", es: "Cumplimiento de OSS" },
          "InnerSource",
          { en: "Governance models", es: "Modelos de gobernanza" },
          { en: "GenAI quality and security controls", es: "Controles de calidad y seguridad con GenAI" },
        ],
      },
      {
        name: { en: "Cloud & security", es: "Nube y seguridad" },
        items: ["Kubernetes", "Docker", "AWS", "GitHub Actions", "DevSecOps", "IAM / RBAC", "OPA", "Falco", "gVisor"],
      },
      {
        name: { en: "Software development", es: "Desarrollo de software" },
        items: ["Python", "Java", "Spring Boot", "TypeScript", "Angular", "Django", "Go", "C++", "PostgreSQL", "MongoDB"],
      },
      {
        name: { en: "AI & machine learning", es: "Inteligencia artificial" },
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
