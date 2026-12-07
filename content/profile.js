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
      en: "InnerSource Program Lead at Credicorp · Kubestronaut",
      es: "Líder del Programa InnerSource en Credicorp · Kubestronaut",
    },
    location: "Bucaramanga, Colombia",
    photo: "assets/profile.jpg",
    roles: [
      "Kubestronaut",
      { en: "Istio Day speaker, KubeCon NA 2026", es: "Ponente en el Istio Day, KubeCon NA 2026" },
      { en: "MSc Computer Science student, University of Bath", es: "Estudiante del MSc in Computer Science, Universidad de Bath" },
      { en: "Fulbright–Minciencias scholar", es: "Becario Fulbright–Minciencias" },
      { en: "Patent co-inventor", es: "Coinventor de una patente" },
    ],
    summary: {
      en: "At Credicorp's holding company, I lead the corporate InnerSource and platform strategy for all 15 subsidiaries in the group. Before that I ran Bancolombia's Open Source Program Office, where I led the resolution of license-compliance issues that could have cost the bank nearly US$6 million in legal action, and defined GenAI-based quality and security controls that cut time to market by more than 30%. I am a Kubestronaut and spoke at Istio Day, KubeCon + CloudNativeCon North America 2026.",
      es: "Desde el holding de Credicorp, lidero la estrategia corporativa de InnerSource y plataformas para las 15 subsidiarias del grupo. Antes dirigí la Oficina Open Source de Bancolombia, donde encabecé la resolución de problemas de cumplimiento de licencias que podían costarle al banco cerca de US$6 millones en acciones legales, y definí controles de calidad y seguridad basados en IA generativa que redujeron en más de un 30% el tiempo de salida a producción. Soy Kubestronaut y fui ponente en el Istio Day de KubeCon + CloudNativeCon North America 2026.",
    },
    about: [
      {
        en: "Since May 2026 I have been InnerSource Program Lead at Credicorp, in Lima. Across the group's 15 subsidiaries I am working toward two things: platform capabilities orchestrated by AI, and an InnerSource culture that connects the holding company's corporate vision with the talent in each company.",
        es: "Desde mayo de 2026 soy Líder del Programa InnerSource en Credicorp, en Lima. Mi trabajo en las 15 subsidiarias del grupo apunta a dos cosas: capacidades de plataforma orquestadas por IA y una cultura InnerSource que conecte la visión corporativa del holding con el talento de cada empresa.",
      },
      {
        en: "From February 2023 to May 2026 I was Tech Manager at Bancolombia, running its Open Source Program Office and a team of 15 developers. The bank has thousands of developers, more than 10,000 repositories and close to 2,000 pipeline runs a day. I led the resolution of the bank's open source license-compliance issues, heading off legal action that could have cost it nearly US$6 million, and directed cloud modernization on open source technology that cut operating costs by close to US$1 million a year. For the whole banking group, I defined centralized quality and security guidelines and applied them through GenAI-based controls: efficiency rose by more than 20%, and time to market fell by more than 30%.",
        es: "De febrero de 2023 a mayo de 2026 fui Tech Manager en Bancolombia, al frente de su Oficina Open Source y de un equipo de 15 desarrolladores. Es un banco con miles de desarrolladores, más de 10.000 repositorios y cerca de 2.000 ejecuciones de pipelines al día. Encabecé la resolución de sus problemas de cumplimiento de licencias open source, lo que le evitó acciones legales que podían costarle cerca de US$6 millones, y dirigí una modernización en la nube con tecnologías open source que redujo los costos operativos en cerca de US$1 millón al año. Para todo el grupo bancario definí lineamientos centralizados de calidad y seguridad y los apliqué con controles basados en IA generativa: la eficiencia subió más de un 20% y el tiempo de salida a producción bajó más de un 30%.",
      },
      {
        en: "My talks show where I am heading. At Istio Day, during KubeCon + CloudNativeCon North America 2026, I showed how Istio can govern the identities of AI agents. On every request the service mesh reads two identities, the workload's and the human's, and uses them to decide which Model Context Protocol (MCP) servers and tools the agent may reach. It then translates the human's identity into the one the MCP server uses on the third-party platform, so the person, not a bot, authors the action. The model is not the security boundary; the mesh is. At InnerSource Summit 2026 I co-presented a roadmap for governing enterprise infrastructure as an InnerSource project with GitOps: a pull request as the unit of contribution, guardrails as policy as code instead of approval boards, and merged means deployed.",
        es: "Mis charlas muestran hacia dónde voy. En el Istio Day de KubeCon + CloudNativeCon North America 2026 mostré cómo Istio puede gobernar las identidades de los agentes de IA. En cada solicitud, el service mesh lee dos identidades, la del workload y la de la persona, y con ellas decide a qué servidores y herramientas del Model Context Protocol (MCP) puede llegar el agente. Después traduce la identidad de la persona a la que usa el servidor MCP en la plataforma externa, para que el autor de la acción sea la persona y no un bot. El límite de seguridad no es el modelo: es el service mesh. En InnerSource Summit 2026 presenté, junto a un colega, una hoja de ruta para gobernar la infraestructura empresarial como un proyecto InnerSource con GitOps: el pull request como unidad de contribución, los guardrails como políticas en código en lugar de comités de aprobación, y un merge que equivale a un despliegue.",
      },
      {
        en: "I have not stepped away from the technical work. At DevOpsDays Lima 2025 I led a workshop on federating security and monitoring standards across multicluster environments with GitOps, using FluxCD, Crossplane, Prometheus, Falco and Backstage. After the five Kubernetes certifications (CKA, CKAD, CKS, KCNA and KCSA), I became a Kubestronaut in January 2026, and by March I had added Linux Foundation certifications in Argo, GitOps, Istio, Prometheus, OpenTelemetry, Kyverno and cloud native platform engineering. That same March I began an MSc in Computer Science at the University of Bath.",
        es: "No me he alejado de lo técnico. En DevOpsDays Lima 2025 dicté un taller sobre cómo federar estándares de seguridad y monitoreo en entornos multicluster con GitOps y herramientas como FluxCD, Crossplane, Prometheus, Falco y Backstage. Tras las cinco certificaciones de Kubernetes (CKA, CKAD, CKS, KCNA y KCSA), en enero de 2026 me convertí en Kubestronaut, y para marzo ya había sumado certificaciones de The Linux Foundation en Argo, GitOps, Istio, Prometheus, OpenTelemetry, Kyverno e ingeniería de plataformas cloud native. Ese mismo mes empecé la maestría en Ciencias de la Computación (MSc in Computer Science) de la Universidad de Bath.",
      },
      {
        en: "If it doesn't exist, build it. I trained as a mechanical engineer at Universidad Industrial de Santander (UIS), where I designed and built the prototype of a plant that produces vegetable extracts; the plant was patented, and I am one of its co-inventors. At SIMMA I left behind a finished Python tool that designed metal structures and produced their CAD drawings, and for my master's I wrote Python and C++ software that predicts how solids separate from the fluid. Teaching has come with all of it: I trained more than 100 developers at Tata Consultancy Services and taught more than 200 students at UIS. In 2024 I completed the University of Texas at Austin's postgraduate program in AI and machine learning, and was awarded a Fulbright–Minciencias scholarship.",
        es: "Si no existe, créalo. Me formé como ingeniero mecánico en la Universidad Industrial de Santander (UIS), donde diseñé y construí el prototipo de una planta que produce extractos vegetales; la planta quedó patentada y soy uno de sus coinventores. En SIMMA dejé terminado un software en Python que diseñaba estructuras metálicas y generaba sus planos CAD, y en la maestría escribí en Python y C++ un software que predice cómo se separan los sólidos del fluido. Enseñar ha ido siempre de la mano: formé a más de 100 desarrolladores en Tata Consultancy Services y di clase a más de 200 estudiantes en la UIS. En 2024 terminé el programa de posgrado en inteligencia artificial y machine learning de la Universidad de Texas en Austin y recibí la beca Fulbright–Minciencias.",
      },
    ],
    highlights: [
      { value: "15", label: { en: "Subsidiaries, one strategy", es: "Subsidiarias, una estrategia" } },
      { value: "~US$6M", label: { en: "Legal exposure averted", es: "Riesgo legal evitado" } },
      { value: "30%+", label: { en: "Cut in time to market", es: "Menos tiempo a producción" } },
      { value: "100+", label: { en: "Developers trained", es: "Desarrolladores formados" } },
    ],
    skills: [
      {
        name: { en: "InnerSource & open source", es: "InnerSource y open source" },
        items: [
          "InnerSource",
          "OSPO",
          { en: "License compliance", es: "Cumplimiento de licencias" },
          { en: "Governance models", es: "Modelos de gobierno" },
          { en: "GenAI quality and security controls", es: "Controles de calidad y seguridad con IA generativa" },
          { en: "Developer experience (DevEx)", es: "Experiencia del desarrollador (DevEx)" },
        ],
      },
      {
        name: { en: "Platform engineering", es: "Ingeniería de plataformas" },
        items: ["Kubernetes", "GitOps", "Argo", "FluxCD", "Crossplane", "Backstage", "Prometheus", "OpenTelemetry", "Docker", "AWS", "GitHub Actions"],
      },
      {
        name: { en: "Security & identity", es: "Seguridad e identidad" },
        items: [
          "Istio",
          "SPIFFE / mTLS",
          { en: "AI agent identity (MCP)", es: "Identidad de agentes de IA (MCP)" },
          "Kyverno",
          "OPA",
          "Falco",
          "gVisor",
          "IAM / RBAC",
          "DevSecOps",
        ],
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
        en: "From mechanical engineer to IT lead: I started by automating metal-structure design in Python, went back to university to build simulation software and teach programming, and today I set the open-source rules for a Latin American banking group.",
        es: "De ingeniero mecánico a líder TI: empecé automatizando en Python el diseño de estructuras metálicas, volví a la universidad a desarrollar software de simulación y a enseñar programación, y hoy defino las reglas del open source en un grupo bancario latinoamericano.",
      },
      groups: [
        {
          items: [
            {
              id: "bancolombia-ospo",
              title: { en: "Lead, Open Source Program Office", es: "Líder de la Oficina Open Source" },
              org: "Bancolombia",
              start: "2023-02",
              end: null,
              kind: { en: "Banking", es: "Banca" },
              location: "Medellín, Colombia",
              notes: [
                {
                  en: "Led the resolution of the bank's open-source compliance issues, heading off legal action that could have cost it nearly US$6 million.",
                  es: "Lideré la resolución de problemas de cumplimiento en software open source, lo que libró al banco de acciones legales que podrían haberle costado cerca de US$6 millones.",
                },
                {
                  en: "Headed open-source governance and InnerSource strategy, setting centralized quality and security guidelines across Grupo Cibest, a Latin American banking corporation.",
                  es: "Encabecé el gobierno del software open source y la estrategia InnerSource, y establecí lineamientos centralizados de calidad y seguridad para el Grupo Cibest, una corporación bancaria latinoamericana.",
                },
                {
                  en: "Applied those guidelines through GenAI-based controls that improved developer experience, raising efficiency by more than 20% and cutting time to market by more than 30%.",
                  es: "Apliqué esos lineamientos con controles basados en IA generativa que mejoraron la experiencia del desarrollador: la eficiencia subió más de un 20% y el tiempo de salida a producción bajó más de un 30%.",
                },
                {
                  en: "Directed cloud-modernization initiatives built on open-source technology, cutting the bank's operating costs by close to US$1 million a year.",
                  es: "Dirigí iniciativas de modernización en la nube basadas en tecnologías open source, que redujeron los costos operativos del banco en cerca de US$1 millón al año.",
                },
              ],
              tags: [
                { en: "Team of 15 developers", es: "Equipo de 15 desarrolladores" },
                { en: "InnerSource", es: "InnerSource" },
              ],
            },
            {
              id: "tcs-technical-lead",
              title: { en: "Technical Lead", es: "Líder técnico" },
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
              title: { en: "Mechanical Engineer", es: "Ingeniero mecánico" },
              org: "SIMMA Ltda",
              start: "2017-08",
              end: "2018-10",
              kind: { en: "Manufacturing", es: "Manufactura" },
              location: "Santander, Colombia",
              notes: [
                {
                  en: "Joined a metal-structures manufacturer as a new graduate and built Python software that automated the design of its structures.",
                  es: "Entré recién graduado a una empresa de estructuras metálicas y desarrollé en Python un software que automatizó el diseño de esas estructuras.",
                },
                {
                  en: "By the time I left, the software was fully developed: it designed the structural members and produced cost reports, engineering reports to international standards, and 2D and 3D CAD drawings.",
                  es: "Cuando salí de la empresa, el software ya estaba terminado: diseñaba los elementos estructurales y generaba reportes económicos, informes de ingeniería según normas internacionales y planos CAD en 2D y 3D.",
                },
              ],
              tags: [
                { en: "Design automation", es: "Automatización del diseño" },
                { en: "Python", es: "Python" },
                { en: "CAD", es: "CAD" },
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
