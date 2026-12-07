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
    photo: "assets/profile.jpg",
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
      { label: "LinkedIn", url: "https://www.linkedin.com/in/jdarp" },
      { label: "GitHub", url: "https://github.com/jdarguello" },
    ],
  },

  /* Each entry becomes a screen, in this order. Remove what you don't need,
     reorder freely, or use a type twice (two timelines below). */
  sections: [
    {
      id: "career",
      type: "timeline",
      label: { en: "Experience", es: "Experiencia" },
      intro: {
        en: "Today I lead InnerSource and platform strategy for the 15 subsidiaries of Grupo Credicorp; before that I ran Bancolombia's Open Source Program Office, where resolving license-compliance issues headed off legal action that could have cost nearly US$6 million.",
        es: "Hoy lidero la estrategia de InnerSource y plataformas para las 15 subsidiarias del Grupo Credicorp. Antes dirigí la Oficina Open Source de Bancolombia, donde resolver los problemas de cumplimiento de licencias le evitó al banco acciones legales que podían costarle cerca de US$6 millones.",
      },
      groups: [
        {
          items: [
            {
              id: "credicorp-innersource-lead",
              title: { en: "InnerSource Program Lead", es: "Líder del Programa InnerSource" },
              org: "Credicorp",
              start: "2026-05",
              end: null,
              kind: "Holding",
              location: { en: "Lima, Peru", es: "Lima, Perú" },
              notes: [
                {
                  en: "Lead Credicorp's InnerSource and platform strategy from the holding, and promote responsible innovation across all 15 of its subsidiaries.",
                  es: "Desde el holding, lidero la estrategia de InnerSource y plataformas de Credicorp e impulso la innovación responsable en sus 15 subsidiarias.",
                },
                {
                  en: "Work toward AI-orchestrated platform capabilities for the group, and an InnerSource culture that connects the corporate vision with the talent in each company.",
                  es: "Trabajo para habilitar capacidades de plataforma orquestadas por IA y una cultura InnerSource que conecte la visión corporativa con el talento de cada empresa del grupo.",
                },
                {
                  en: "With Oscar Lobaton Salas, took a roadmap to InnerSource Summit 2026 for running the whole infrastructure platform as an InnerSource project: pull requests as the unit of contribution, guardrails as policy-as-code instead of approval boards.",
                  es: "Con Oscar Lobaton Salas llevé a InnerSource Summit 2026 una hoja de ruta para gestionar toda la plataforma de infraestructura como un proyecto InnerSource: el pull request como unidad de contribución y las reglas como policy-as-code, en lugar de comités de aprobación.",
                },
                {
                  en: "Spoke at Istio Day, KubeCon North America 2026, on governing AI agents' identities with a service mesh, so that every action an agent takes is attributed to the person behind it.",
                  es: "En el Istio Day de KubeCon North America 2026 expuse cómo gobernar con una malla de servicios la identidad de los agentes de IA, para que cada acción de un agente quede atribuida a la persona que lo usa.",
                },
              ],
              tags: [
                { en: "15 subsidiaries", es: "15 subsidiarias" },
                { en: "AI-orchestrated platforms", es: "Plataformas orquestadas por IA" },
              ],
            },
            {
              id: "bancolombia-ospo",
              title: { en: "Tech Manager, Open Source Program Office", es: "Tech Manager de la Oficina Open Source" },
              org: "Bancolombia",
              start: "2023-02",
              end: "2026-05",
              kind: { en: "Banking", es: "Banca" },
              location: "Medellín, Colombia",
              notes: [
                {
                  en: "Defined the bank's open source governance rules for license compliance, and led the resolution of compliance issues that could have cost it nearly US$6 million in legal action.",
                  es: "Definí las reglas de gobierno open source para cumplir las licencias del software que usa el banco, y lideré la solución de incumplimientos que podían costarle cerca de US$6 millones en acciones legales.",
                },
                {
                  en: "Led the 15-developer team behind Journey to Open, the strategy that took the bank from proprietary on-premise technology toward open source in the cloud and produced efficiencies close to US$1 million.",
                  es: "Dirigí el equipo de 15 desarrolladores de Journey to Open, la estrategia que llevó al banco de tecnologías privativas on-premise hacia open source en la nube y generó eficiencias cercanas a US$1 millón.",
                },
                {
                  en: "Set quality and security guidelines for open source and InnerSource projects across Grupo Bancolombia, enforced through GenAI-based controls that raised efficiency by more than 20% and cut time to market by more than 30%.",
                  es: "Fijé los lineamientos de calidad y seguridad de los proyectos open source e InnerSource de todo el Grupo Bancolombia y los apliqué con controles basados en IA generativa: la eficiencia subió más de un 20% y el tiempo de salida a producción bajó más de un 30%.",
                },
                {
                  en: "Ran the bank's tech communities, OpenTalks, Elixir Colombia and Bancolombia Tech, and at Bancolombia Tech showed how GitOps can govern more than 10,000 repositories and close to 2,000 pipeline runs a day.",
                  es: "Estuve a cargo de las comunidades técnicas del banco (OpenTalks, Elixir Colombia y Bancolombia Tech), y en Bancolombia Tech mostré cómo gobernar con GitOps más de 10.000 repositorios y cerca de 2.000 ejecuciones de pipelines al día.",
                },
                {
                  en: "Named one of the winners of Efitón 2025, Bancolombia's recognition for solutions that strengthen the bank's efficiency and sustainability.",
                  es: "Fui uno de los ganadores de Efitón 2025, el reconocimiento de Bancolombia a las soluciones que fortalecen la eficiencia y la sostenibilidad del banco.",
                },
              ],
              tags: [
                { en: "License compliance", es: "Cumplimiento de licencias" },
                { en: "GenAI controls", es: "Controles con IA generativa" },
                "GitOps",
              ],
            },
            {
              id: "tcs-technical-lead",
              title: { en: "Tech Lead", es: "Líder técnico" },
              org: "Tata Consultancy Services (TCS)",
              start: "2022-03",
              end: "2023-02",
              kind: { en: "IT consulting", es: "Consultoría de TI" },
              location: "Medellín, Colombia",
              notes: [
                {
                  en: "Trained more than 100 of the company's developers in Java, Python, TypeScript, Angular, Spring Boot, Django and CI/CD.",
                  es: "Formé a más de 100 desarrolladores de la compañía en Java, Python, TypeScript, Angular, Spring Boot, Django y CI/CD.",
                },
                {
                  en: "Advised banking and insurance clients, leading strategy work with them on Open Banking, Open Insurance and API architecture.",
                  es: "Asesoré a clientes de banca y seguros y lideré con ellos estrategias de Open Banking, Open Insurance y arquitectura de APIs.",
                },
                {
                  en: "With the same clients, defined cloud-security controls based on IAM and RBAC, using tools such as Falco, OPA and gVisor sandboxing.",
                  es: "Con esos mismos clientes, definí controles de seguridad en la nube basados en IAM y RBAC, con herramientas como Falco, OPA y el sandboxing de gVisor.",
                },
              ],
              tags: [
                { en: "Open Banking", es: "Open Banking" },
                { en: "Cloud security", es: "Seguridad en la nube" },
              ],
            },
            {
              id: "simma-mechanical-engineer",
              title: { en: "Mechanical Engineer, R&D", es: "Ingeniero mecánico de I+D" },
              org: "Simma Estanterías",
              start: "2017-08",
              end: "2018-09",
              kind: { en: "Manufacturing", es: "Manufactura" },
              location: "Bucaramanga, Colombia",
              notes: [
                {
                  en: "Joined straight out of my degree and wrote Python software that designed the company's shelving automatically, producing the quote, the engineering report to international standards and the 2D and 3D CAD drawings.",
                  es: "Recién graduado, desarrollé en Python un software que diseñaba automáticamente las estanterías de la empresa y generaba la cotización, la memoria de cálculo según normas internacionales y los planos CAD en 2D y 3D.",
                },
                {
                  en: "Analyzed structural connections with the finite element method (FEM).",
                  es: "Analicé conexiones estructurales con el método de elementos finitos (FEM).",
                },
                {
                  en: "Designed and built a fingerprint-based system, with a web platform, to record when staff arrived at work.",
                  es: "Diseñé y construí un sistema biométrico de control de llegada del personal, con lector de huellas dactilares y plataforma web.",
                },
              ],
              tags: [
                { en: "Design automation", es: "Automatización del diseño" },
                "Python",
                "FEM",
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
        en: "At the Industrial University of Santander I helped scale a lab method for producing plant extracts into a patented industrial process, then came back for my master's to write the Python and C++ software that simulates its solid–fluid separation.",
        es: "En la Universidad Industrial de Santander ayudé a convertir un método de laboratorio para obtener extractos vegetales en un proceso industrial patentado; después volví para hacer la maestría y escribir en Python y C++ el software que simula su separación sólido-fluido.",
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
                  en: "Wrote Python and C++ software that simulates sediment collection during extraction, and used it to reach nearly 90% solids separation.",
                  es: "Desarrollé en Python y C++ un software que simula la recolección de sedimentos durante la extracción, y con él logré casi un 90% de separación de sólidos.",
                },
                {
                  en: "Built it on open-source tools and my own gmsh meshing libraries to automate the design of a sedimentation system for dense substances from coupled fluid–particle (CFD-DEM) models.",
                  es: "Lo construí sobre herramientas de código abierto y librerías de mallado propias basadas en gmsh, para automatizar el diseño de un sistema de sedimentación de sustancias densas a partir de modelos acoplados fluido-partícula (CFD-DEM).",
                },
                {
                  en: "Improved the extraction plant's structural design with the finite element method (FEM).",
                  es: "Mejoré el diseño estructural de la planta de extracción con el método de elementos finitos (FEM).",
                },
                {
                  en: "Made the plant's filtering design my 2021 master's thesis, and presented its CFD and DEM model at a conference the same year.",
                  es: "Dediqué mi tesis de maestría (2021) al diseño del sistema de filtrado de la planta, y ese mismo año presenté en un congreso su modelado con CFD y DEM.",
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
                  en: "Studied MSPD at lab scale, where it is used to analyze organic samples, and defined the mechanisms needed to scale it up for mass production.",
                  es: "Estudié la MSPD a escala de laboratorio, donde se usa para analizar muestras orgánicas, y definí los mecanismos necesarios para escalarla a producción masiva.",
                },
                {
                  en: "Designed and built the plant's prototype, which processes organic matter into extracts.",
                  es: "Diseñé y construí el prototipo de la planta, que transforma materia orgánica en extractos.",
                },
              ],
              tags: [
                { en: "Patent", es: "Patente" },
                { en: "Lab to industrial scale", es: "De laboratorio a escala industrial" },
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
                  en: "Went beyond syntax to teach the checks a team runs before code ships: static code analysis, unit and integration testing, and vulnerability scanning.",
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
      label: { en: "Education", es: "Formación" },
      intro: {
        en: "I built the prototype of a patented extraction plant, wrote simulation software in Python and C++, and then moved into AI and machine learning; in 2024 I was awarded a Fulbright – Minciencias scholarship.",
        es: "Construí el prototipo de una planta de extracción patentada, escribí software de simulación en Python y C++ y luego di el salto a la inteligencia artificial y al aprendizaje automático; en 2024 obtuve la beca Fulbright – Minciencias.",
      },
      items: [
        {
          id: "phd-engineering",
          title: { en: "PhD Candidate in Engineering", es: "Candidato a Doctor en Ingeniería" },
          org: "Universidad Industrial de Santander",
          start: "2021-02",
          end: null,
        },
        {
          id: "ut-austin-ai-ml",
          title: "Post-Graduate Program in AI and ML: Business Applications",
          org: "The University of Texas at Austin",
          start: "2023",
          end: "2024",
          notes: [
            {
              en: "Coursework in Python foundations, machine learning, computer vision and natural language processing.",
              es: "Cursos de fundamentos de Python, aprendizaje automático, visión por computador y procesamiento de lenguaje natural.",
            },
          ],
        },
        {
          id: "msc-mechanical-engineering",
          title: { en: "MSc in Mechanical Engineering", es: "Magíster en Ingeniería Mecánica" },
          org: "Universidad Industrial de Santander",
          start: "2019-02",
          end: "2021-08",
          notes: [
            {
              en: "Thesis: design of the elution and filtering process of an extraction plant.",
              es: "Tesis: diseño del proceso de elución y filtrado de una planta de extracción.",
            },
            {
              en: "As a graduate research assistant, I wrote Python and C++ software that predicts how solids settle out of the fluid, coupling computational fluid dynamics with the discrete element method (CFD-DEM).",
              es: "Como auxiliar de investigación, desarrollé en Python y C++ un software que predice la sedimentación de los sólidos, con dinámica de fluidos computacional acoplada al método de elementos discretos (CFD-DEM).",
            },
            {
              en: "With it, I optimized sediment collection, achieving nearly 90% solids separation.",
              es: "Con él optimicé la recolección de sedimentos y logré cerca del 90 % de separación de sólidos.",
            },
          ],
        },
        {
          id: "be-mechanical-engineering",
          title: { en: "BE in Mechanical Engineering", es: "Ingeniero Mecánico" },
          org: "Universidad Industrial de Santander",
          start: "2012-08",
          end: "2017-06",
          award: {
            en: "Co-inventor of a patented extraction plant that runs matrix solid-phase dispersion at industrial scale",
            es: "Coinventor de una planta de extracción patentada que aplica la dispersión de matriz en fase sólida a escala industrial",
          },
          notes: [
            {
              en: "In my thesis I designed an extraction plant that turns matrix solid-phase dispersion, a laboratory method for analyzing samples, into a way to mass-produce botanical extracts.",
              es: "En mi tesis diseñé una planta de extracción que convierte la dispersión de matriz en fase sólida, un método de laboratorio para analizar muestras, en un proceso de producción masiva de extractos vegetales.",
            },
            {
              en: "I designed and built the plant's prototype.",
              es: "Diseñé y construí el prototipo de la planta.",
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
    heading: { en: "If it doesn't exist, let's build it.", es: "Si no existe, creémoslo." },
    sub: {
      en: "Talk to me about open source governance, InnerSource or cloud architecture. At Bancolombia I lead the Open Source Program Office, where I put in place GenAI-based quality and security controls that cut time to production by more than 30%.",
      es: "Hablemos de gobierno del software open source, InnerSource o arquitectura cloud. En Bancolombia lidero la Oficina Open Source, donde implanté controles de calidad y seguridad basados en IA generativa que redujeron en más de un 30 % el tiempo de salida a producción.",
    },
    meta: [
      { en: "Based in Bucaramanga, Colombia", es: "Desde Bucaramanga, Colombia" },
      { en: "Spanish · English C1 (TOEFL iBT)", es: "Español · Inglés C1 (TOEFL iBT)" },
    ],
  },
};
