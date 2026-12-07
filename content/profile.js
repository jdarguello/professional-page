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
      { en: "Istio Day speaker, KubeCon NA 2026", es: "Ponente en el Istio Day, KubeCon NA 2026" },
      { en: "Speaker, DevOpsDays Lima 2025 and 2026", es: "Ponente en DevOpsDays Lima 2025 y 2026" },
      { en: "MSc student, University of Bath", es: "Estudiante de maestría, Universidad de Bath" },
      { en: "Fulbright–Minciencias scholar", es: "Becario Fulbright–Minciencias" },
      { en: "Patent co-inventor", es: "Coinventor de una patente" },
    ],
    summary: {
      en: "I lead corporate InnerSource and platform strategy for all 15 subsidiaries of the Credicorp group. Before that I ran Bancolombia's Open Source Program Office, where I put the bank's open source licensing in order and spared it legal action that could have cost nearly US$6 million. At KubeCon + CloudNativeCon North America 2026 I spoke on governing AI agent identities with Istio.",
      es: "Desde el holding de Credicorp lidero la estrategia de InnerSource y plataformas de las 15 subsidiarias del grupo. Antes dirigí la Oficina Open Source de Bancolombia, donde puse en regla el uso de licencias open source y le evité al banco acciones legales que podían costarle cerca de US$6 millones. En KubeCon + CloudNativeCon North America 2026 hablé sobre cómo gobernar con Istio la identidad de los agentes de IA.",
    },
    about: [
      {
        en: "Since May 2026 I have led the InnerSource program at Credicorp, in Lima. InnerSource brings open source ways of working inside a company: a team that needs something from a shared framework, template or service does not wait for it; it uses it, or contributes back. My job covers three fronts for every company in the group: that culture, AI-orchestrated platform capabilities and responsible innovation.",
        es: "Desde mayo de 2026 lidero el programa InnerSource de Credicorp, en Lima. InnerSource lleva la forma de trabajar del open source al interior de una empresa: el equipo que necesita algo de un framework, una plantilla o un servicio compartido no se queda esperando; lo usa o le aporta mejoras. Mi trabajo abarca tres frentes para todas las empresas del grupo: esa cultura, capacidades de plataforma orquestadas por IA e innovación responsable.",
      },
      {
        en: "The question I am working on now: what if a company's whole infrastructure were an InnerSource project, open for anyone in the company to extend? With Oscar Lobaton Salas I prepared a roadmap for InnerSource Summit 2026 that answers it with GitOps: a pull request as the unit of contribution, guardrails as policy-as-code instead of approval boards, and a control plane where merged means deployed.",
        es: "La pregunta que me ocupa ahora: ¿y si toda la infraestructura de una empresa fuera un proyecto InnerSource, que cualquier persona de la empresa pudiera extender? Con Oscar Lobaton Salas preparamos para InnerSource Summit 2026 una hoja de ruta que responde con GitOps: el pull request como unidad de contribución, los guardrails como políticas en código en lugar de comités de aprobación y un plano de control donde hacer merge es desplegar.",
      },
      {
        en: "At KubeCon + CloudNativeCon North America 2026 I gave the Istio Day talk “Governing AI Agent Identities with Istio”. Its question: your AI agent opens a GitHub issue, so who is accountable? On every request the service mesh reads two identities, the workload's and the human's, and they decide which Model Context Protocol (MCP) servers and tools the agent can reach. The MCP server then acts on GitHub as that person, so the issue is theirs, not a bot's. The model is not the security boundary; the mesh is.",
        es: "En KubeCon + CloudNativeCon North America 2026 di en el Istio Day la charla «Governing AI Agent Identities with Istio». Su pregunta: si tu agente de IA abre un issue en GitHub, ¿quién responde por él? En cada solicitud, el service mesh lee dos identidades, la del workload y la de la persona, y con ellas decide a qué servidores y herramientas MCP (Model Context Protocol) llega el agente. Después, el servidor MCP actúa en GitHub con la identidad de esa persona, y el issue queda a su nombre, no al de un bot. El límite de seguridad no es el modelo: es el service mesh.",
      },
      {
        en: "From February 2023 to May 2026 I was Tech Manager at Bancolombia, running its Open Source Program Office with a team of 15 developers. The bank then had thousands of developers, more than 10,000 repositories and close to 2,000 pipeline runs a day. I directed cloud-modernization initiatives built on open source technology that cut operating costs by close to US$1 million a year. I also set quality and security guidelines for the whole banking group and enforced them through GenAI-based controls, which raised efficiency by more than 20%.",
        es: "De febrero de 2023 a mayo de 2026 fui Tech Manager en Bancolombia, al frente de su Oficina Open Source y de un equipo de 15 desarrolladores. El banco tenía entonces miles de desarrolladores, más de 10.000 repositorios y cerca de 2.000 ejecuciones de pipelines al día. Dirigí iniciativas de modernización en la nube con tecnologías open source que bajaron los costos operativos en cerca de US$1 millón al año. También definí los lineamientos de calidad y seguridad del grupo bancario y los apliqué con controles de IA generativa que subieron la eficiencia más de un 20%.",
      },
      {
        en: "I have not stepped away from the technical work. At DevOpsDays Lima 2025 I led a workshop on federating security and monitoring standards across clusters with GitOps, FluxCD, Crossplane, Prometheus, Falco and Backstage, and I was back as a speaker in 2026. After earning five Kubernetes certifications in 2024 and 2025, I became a Kubestronaut in January 2026; by March I had added seven more Linux Foundation certifications, from Argo to Istio and Kyverno. That month I also began an MSc in Computer Science at the University of Bath.",
        es: "No me he alejado de lo técnico. En DevOpsDays Lima 2025 dicté un taller sobre cómo federar estándares de seguridad y monitoreo entre clústeres con GitOps, FluxCD, Crossplane, Prometheus, Falco y Backstage, y en 2026 volví como ponente. Tras obtener cinco certificaciones de Kubernetes en 2024 y 2025, en enero de 2026 me convertí en Kubestronaut; para marzo ya sumaba siete certificaciones más de The Linux Foundation, de Argo a Istio y Kyverno. Ese mismo mes empecé la maestría en Ciencias de la Computación de la Universidad de Bath.",
      },
      {
        en: "If it doesn't exist, build it. As a mechanical engineering student at Universidad Industrial de Santander (UIS), I designed and built the prototype of an extraction plant for botanical extracts, and I am a co-inventor on its patent. At SIMMA I left behind a finished Python tool that designed metal structures down to their CAD drawings; for my master's I wrote Python and C++ software that predicts how solids and fluid separate during extraction.",
        es: "Si no existe, créalo. Como estudiante de ingeniería mecánica en la Universidad Industrial de Santander (UIS), diseñé y construí el prototipo de una planta que produce extractos vegetales, y soy coinventor de su patente. En SIMMA dejé terminado un software en Python que diseñaba estructuras metálicas y generaba sus planos CAD; en la maestría escribí en Python y C++ un software que predice cómo se separan sólidos y fluido durante la extracción.",
      },
      {
        en: "Whatever I learn, I pass on: I trained more than 100 developers at Tata Consultancy Services and taught programming to more than 200 students at UIS. In 2024 I completed the University of Texas at Austin's postgraduate program in AI and machine learning and was awarded a Fulbright–Minciencias scholarship.",
        es: "Lo que aprendo, lo enseño: formé a más de 100 desarrolladores en Tata Consultancy Services y di clases de programación a más de 200 estudiantes en la UIS. En 2024 terminé el programa de posgrado en inteligencia artificial y machine learning de la Universidad de Texas en Austin y recibí la beca Fulbright–Minciencias.",
      },
    ],
    highlights: [
      { value: "15", label: { en: "Subsidiaries, one strategy", es: "Subsidiarias, una estrategia" } },
      { value: "~US$6M", label: { en: "Legal exposure averted", es: "Riesgo legal evitado" } },
      { value: "30%+", label: { en: "Cut in time to market", es: "Menos tiempo a producción" } },
      { value: "~US$1M", label: { en: "Saved a year in operating costs", es: "Ahorro anual en costos operativos" } },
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
        en: "Today I lead InnerSource and platform strategy across Credicorp's 15 subsidiaries. Before that, I ran Bancolombia's Open Source Program Office and led the resolution of license-compliance issues that could have cost the bank nearly US$6 million in legal action.",
        es: "Hoy lidero la estrategia de InnerSource y plataformas para las 15 subsidiarias del Grupo Credicorp. Antes dirigí la Oficina Open Source de Bancolombia, donde resolver los problemas de cumplimiento de licencias le evitó al banco acciones legales que podían costarle cerca de US$6 millones.",
      },
      groups: [
        {
          items: [
            {
              id: "credicorp-innersource-lead",
              title: "InnerSource Program Lead",
              org: "Credicorp",
              start: "2026-05",
              end: null,
              kind: { en: "Holding company", es: "Holding" },
              location: { en: "Lima, Peru", es: "Lima, Perú" },
              notes: [
                {
                  en: "Laid the foundations of Credicorp's InnerSource strategy, so that the holding company and its subsidiaries can work together on multi-company projects.",
                  es: "Senté las bases de la estrategia de InnerSource de Credicorp para que el holding y sus subsidiarias puedan colaborar en proyectos multiempresa.",
                },
                {
                  en: "Led Credicorp's Agile strategy, which has saved the holding company nearly US$1 million.",
                  es: "Lideré la estrategia Agile de Credicorp, con la que el holding ha ahorrado cerca de US$1 millón.",
                },
                {
                  en: "Built DevSecOps practices into the development lifecycle of InnerSource assets, the code that Credicorp's companies can reuse and contribute to.",
                  es: "Integré prácticas DevSecOps en el ciclo de vida de los activos InnerSource: el software que las empresas de Credicorp pueden reutilizar y mejorar.",
                },
                {
                  en: "Defined a GitOps-based model for governing the infrastructure behind internal platforms and products.",
                  es: "Definí un modelo basado en GitOps para gobernar la infraestructura de las plataformas y los productos internos.",
                },
              ],
              tags: [
                { en: "Multi-company projects", es: "Proyectos multiempresa" },
                { en: "Nearly US$1M saved", es: "Cerca de US$1M de ahorro" },
                "DevSecOps",
                "GitOps",
              ],
            },
            {
              id: "bancolombia-ospo",
              title: { en: "Tech Manager, Open Source Program Office", es: "Tech Manager, Oficina Open Source" },
              org: "Bancolombia",
              start: "2023-02",
              end: "2026-05",
              kind: { en: "Banking", es: "Banca" },
              location: "Medellín, Colombia",
              notes: [
                {
                  en: "Defined the bank's open source governance model so that its more than 10,000 repositories comply with the terms of every license they use.",
                  es: "Definí el modelo de gobierno open source del banco para que sus más de 10.000 repositorios cumplan con los términos de cada licencia que usan.",
                },
                {
                  en: "Cut time to market by more than 30% and raised overall efficiency by more than 20% with GenAI controls that apply centralized quality and security guidelines to open source and InnerSource projects across Grupo Bancolombia.",
                  es: "Reduje en más de un 30% el tiempo de salida a producción y aumenté en más de un 20% la eficiencia operativa con controles basados en IA generativa, que aplican lineamientos centralizados de calidad y seguridad a los proyectos open source e InnerSource del Grupo Bancolombia.",
                },
                {
                  en: "Led 15 developers in modernizing the bank with open source technology in the cloud, a strategy named Journey to Open that has cut costs by close to US$1 million.",
                  es: "Dirigí a 15 desarrolladores en la modernización del banco con tecnologías open source en la nube, una estrategia llamada Journey to Open que ha reducido los costos en cerca de US$1 millón.",
                },
                {
                  en: "At DevOpsDays Lima 2025, gave a workshop on federating security and monitoring standards across organizations with more than 1,000 developers, using GitOps, Backstage and custom CLIs.",
                  es: "En DevOpsDays Lima 2025 dicté un taller sobre cómo federar estándares de seguridad y monitoreo en empresas con más de 1.000 desarrolladores, apoyado en GitOps, Backstage y CLI personalizadas.",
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
                { en: "Cloud modernization", es: "Modernización en la nube" },
              ],
            },
            {
              id: "tcs-technical-lead",
              title: "Tech Lead",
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
              org: "SIMMA Ltda",
              start: "2017-08",
              end: "2018-09",
              kind: { en: "Manufacturing", es: "Manufactura" },
              location: "Bucaramanga, Colombia",
              notes: [
                {
                  en: "As a newly graduated engineer, wrote Python software that designed the company's shelving automatically and generated quotes, engineering reports to international standards and 2D and 3D CAD drawings.",
                  es: "Recién graduado, desarrollé en Python un software que diseñaba automáticamente las estanterías de la empresa y generaba la cotización, la memoria de cálculo según normas internacionales y los planos CAD en 2D y 3D.",
                },
                {
                  en: "Designed and built a fingerprint-based attendance system, with a web platform, to record when staff arrived at work.",
                  es: "Diseñé y construí un sistema biométrico de control de llegada del personal, con lector de huellas dactilares y plataforma web.",
                },
              ],
              tags: [
                { en: "Design automation", es: "Automatización del diseño" },
                "Python",
              ],
            },
          ],
        },
      ],
    },

    {
      id: "speaking",
      type: "talks",
      label: { en: "Speaking", es: "Charlas" },
      intro: {
        en: "One question runs through my talks, from a GitOps workshop in Lima to Istio Day at KubeCon North America 2026: how to govern a cloud-native platform without slowing down the business or the developers who build on it.",
        es: "Una pregunta recorre mis charlas, desde un taller de GitOps en Lima hasta Istio Day en KubeCon North America 2026: cómo gobernar una plataforma cloud-native sin frenar al negocio ni a los desarrolladores que construyen sobre ella.",
      },
      items: [
        {
          id: "istio-day-kubecon-na-2026",
          event: "Istio Day · KubeCon + CloudNativeCon North America 2026",
          title: "Translating Mesh Identity into MCP Impersonation: Governing AI Agent Identities with Istio",
          date: "2026-11",
          category: "international",
          city: "Salt Lake City",
          country: "US",
          coords: [40.76, -111.89],
          desc: {
            en: "The model is not the security boundary; the mesh is. I explained how Istio takes the identity of the person behind each agent request and translates it into the identity the MCP server uses on third-party platforms such as GitHub, so an issue the agent opens is authored by that person, not by a bot.",
            es: "La frontera de seguridad no está en el modelo, sino en el service mesh. Expliqué cómo Istio toma la identidad de la persona detrás de cada solicitud del agente y la traduce a la que usa el servidor MCP en plataformas de terceros como GitHub: así, el issue que abre el agente queda a nombre de esa persona, no de un bot.",
          },
          links: {
            slides: "https://github.com/jdarguello/istio-day/blob/main/presentation.pdf",
            talk: "https://events.linuxfoundation.org/kubecon-cloudnativecon-north-america/program/schedule/?id=1336104",
            video: "https://www.youtube.com/watch?v=-8CkIZZN09U",
          },
        },
        {
          id: "innersource-summit-2026",
          event: "InnerSource Summit 2026",
          title: "GitOps in InnerSource: A Roadmap for Enterprise Infrastructure Governance",
          date: "2026-11",
          category: "international",
          city: "San Francisco",
          country: "US",
          coords: [37.77, -122.42],
          desc: {
            en: "What if a company's whole infrastructure platform were an InnerSource project? At this online summit, Oscar Lobaton Salas and I laid out the GitOps roadmap: pull requests as the unit of contribution, Trusted Committers written into CODEOWNERS, policy-as-code guardrails instead of approval boards, and a control plane where merged means deployed.",
            es: "¿Y si toda la plataforma de infraestructura de una empresa fuera un proyecto InnerSource? En esta cumbre en línea, Oscar Lobaton Salas y yo presentamos la hoja de ruta para lograrlo con GitOps: el pull request como unidad de contribución, los Trusted Committers definidos en CODEOWNERS, controles automáticos con políticas como código en lugar de comités de aprobación y un plano de control donde hacer merge es desplegar.",
          },
          links: {
            slides: "https://jdarguello.github.io/innersource-summit-2026/",
            event: "https://innersourcecommons.org/list-events/innersource-summit-2026/",
          },
        },
        {
          id: "mitocode-cafe-con-mito-2026",
          event: "Café con Mito · MitoCode",
          title: { en: "From Mechanical Engineer to Tech Leader", es: "De Ingeniero mecánico a Líder Tech" },
          date: "2026-09",
          category: "interview",
          city: "Lima",
          country: "PE",
          coords: [-12.05, -77.04],
          desc: {
            en: "MitoCode opened the fourth season of its Café con Mito podcast with me as the guest: 36 minutes, in Spanish, on my path from mechanical engineering to tech leadership, and on what I have learned about InnerSource in large companies.",
            es: "MitoCode abrió la cuarta temporada de su podcast Café con Mito con una entrevista conmigo: 36 minutos, en español, sobre mi camino de la ingeniería mecánica al liderazgo tecnológico y sobre lo que he aprendido de InnerSource en grandes empresas.",
          },
          links: { video: "https://www.youtube.com/watch?v=N1CVLgFAQsA" },
        },
        {
          id: "jueves-de-quack-innersource-2026",
          event: "Jueves de Quack · GitHub",
          title: { en: "InnerSource with Credicorp", es: "InnerSource con Credicorp" },
          date: "2026-09",
          category: "interview",
          city: "San Francisco",
          country: "US",
          coords: [37.77, -122.42],
          desc: {
            en: "GitHub's Jueves de Quack show had me on a live online episode to talk about the InnerSource program I have led at Credicorp since May 2026.",
            es: "Jueves de Quack, el show de GitHub, me invitó a un episodio en vivo y en línea para hablar del programa InnerSource que lidero en Credicorp desde mayo de 2026.",
          },
          links: { video: "https://www.youtube.com/watch?v=aWz3BWj3d00" },
        },
        {
          id: "devopsdays-lima-2026",
          event: "DevOpsDays Lima 2026",
          title: {
            en: "From OpenClaw to EnterpriseClaw: Platform Engineering's Evolution Toward Agent Orchestration",
            es: "De OpenClaw a EnterpriseClaw: evolución del Platform Engineering hacia la Orquestación de Agentes",
          },
          date: "2026-08",
          category: "international",
          city: "Lima",
          country: "PE",
          coords: [-12.05, -77.04],
          desc: {
            en: "A year after my GitOps governance workshop and the Open Space on Platform Engineering I shared with Carlos Candela, I was again among the conference's speakers.",
            es: "Un año después de mi taller de gobierno cloud-native con GitOps y del Open Space sobre Platform Engineering que compartí con Carlos Candela, volví a estar entre los ponentes de la conferencia.",
          },
          links: {
            slides: "https://talks.devopsdays.org/media/devopsdays-lima-2026/question_uploads/q462-Q9KAZV_fgh9Lrn.pdf",
            talk: "https://talks.devopsdays.org/devopsdays-lima-2026/talk/Q9KAZV/",
          },
        },
        {
          id: "devopsdays-lima-2025-workshop",
          event: "DevOpsDays Lima 2025",
          title: {
            en: "Cloud-Native Governance with GitOps: Pillars of Security and Monitoring",
            es: "Gobierno Cloud-Native con GitOps: Pilares de Seguridad y Monitoreo",
          },
          date: "2025-08",
          category: "international",
          city: "Lima",
          country: "PE",
          coords: [-12.05, -77.04],
          desc: {
            en: "I showed how IT companies with more than 1,000 developers can use GitOps to federate security and monitoring standards across multicluster environments without slowing the business down. We then applied FluxCD, Crossplane, Prometheus and Falco to real banking cases, such as managing bank accounts and term deposits.",
            es: "Mostré cómo una compañía de TI con más de 1.000 desarrolladores puede usar GitOps para federar sus estándares de seguridad y monitoreo en entornos multicluster sin frenar la velocidad del negocio. Luego aplicamos FluxCD, Crossplane, Prometheus y Falco a casos reales de la banca, como la gestión de cuentas bancarias y de depósitos a plazo.",
          },
          links: {
            slides: "https://talks.devopsdays.org/media/devopsdays-lima-2025/submissions/GLLH88/resources/Workshop.pptx_tb4Y5IW.pdf",
            talk: "https://talks.devopsdays.org/devopsdays-lima-2025/talk/GLLH88/",
          },
        },
        {
          id: "devopsdays-lima-2025-open-space",
          event: "DevOpsDays Lima 2025",
          title: { en: "Open Space on Platform Engineering", es: "Open Space sobre Platform Engineering" },
          date: "2025-08",
          category: "international",
          city: "Lima",
          country: "PE",
          coords: [-12.05, -77.04],
          desc: {
            en: "Carlos Candela and I looked at what Interbank's and Bancolombia's platform engineering journeys have in common, and at what to weigh when bringing in GenAI to improve developer experience.",
            es: "Con Carlos Candela analizamos qué tienen en común las trayectorias de Interbank y Bancolombia en Platform Engineering y qué tener en cuenta al implementar GenAI para mejorar la experiencia del desarrollador.",
          },
          links: { talk: "https://talks.devopsdays.org/devopsdays-lima-2025/talk/ATQBTH/" },
        },
        {
          id: "bancolombia-tech-2025-gitops",
          event: { en: "Bancolombia Tech community", es: "Comunidad Bancolombia Tech" },
          title: { en: "GitOps for developer experience", es: "GitOps para la experiencia del desarrollador" },
          date: "2025-07",
          category: "local",
          city: "Medellín",
          country: "CO",
          coords: [6.25, -75.56],
          desc: {
            en: "The bank then had thousands of developers, more than 10,000 repositories and close to 2,000 pipeline runs a day, and governing infrastructure that large can be overwhelming with traditional DevOps practices. In a 60-minute session with a demo, I showed how GitOps can transform developer experience and speed up the continuous delivery of value.",
            es: "El banco tenía entonces miles de desarrolladores, más de 10.000 repositorios y cerca de 2.000 ejecuciones de pipelines al día, y gobernar una infraestructura tan amplia puede ser algo abrumador con prácticas DevOps tradicionales. En una sesión de 60 minutos, con demo incluida, mostré cómo GitOps puede transformar la experiencia del desarrollador y acelerar la entrega continua de valor.",
          },
        },
        {
          id: "devsecops-fest-credicorp-2024",
          event: "DevSecOps Fest Credicorp 2024",
          title: "Latin Tech Revolution",
          date: "2024-11",
          category: "international",
          city: "Lima",
          country: "PE",
          coords: [-12.05, -77.04],
          desc: {
            en: "I spoke on this panel alongside other experts from Latin America. The fifth edition brought together speakers from the region, Spain and the United States to discuss topics such as SRE, AI and System Development Life Cycle (SDLC) modernization.",
            es: "Participé como expositor en este conversatorio junto a otros expertos de Latinoamérica. La quinta edición reunió a ponentes de la región, España y Estados Unidos para hablar de temas como SRE, IA y la modernización del System Development Life Cycle (SDLC).",
          },
          links: { event: "https://web.archive.org/web/20241112231211/https://devsecopsfest.com/" },
        },
        {
          id: "github-universe-2023-interview",
          event: "GitHub Universe 2023",
          title: { en: "Innovation and Open Source at Bancolombia", es: "Innovación y Open Source en Bancolombia" },
          date: "2023-11",
          category: "interview",
          city: "San Francisco",
          country: "US",
          coords: [37.77, -122.42],
          desc: {
            en: "GitHub sat down with me at Universe 2023, in my first year running Bancolombia's Open Source Program Office, for a special Spanish-language episode of its podcast. I shared my view of AI's global impact and explained how the bank manages open source and fosters both contribution and responsible use.",
            es: "GitHub me entrevistó en Universe 2023, en mi primer año al frente de la Oficina Open Source de Bancolombia, para un episodio especial en español de su podcast. Compartí mi visión sobre el impacto global de la inteligencia artificial y expliqué cómo el banco gestiona el open source y fomenta tanto la contribución como su uso responsable.",
          },
          links: { video: "https://www.youtube.com/watch?v=xrhhYFZxeug" },
        },
      ],
    },

    {
      id: "research",
      type: "timeline",
      label: { en: "Research & teaching", es: "Investigación y docencia" },
      intro: {
        en: "I co-invented a patented extraction plant that takes an analytical lab technique to industrial scale, wrote the Python and C++ software that simulates its solid–fluid separation, and taught programming to more than 200 students.",
        es: "Fui coinventor de una planta de extracción patentada que lleva a escala industrial una técnica analítica de laboratorio, escribí en Python y C++ el software que simula su separación sólido-fluido y enseñé programación a más de 200 estudiantes.",
      },
      groups: [
        {
          name: { en: "Research", es: "Investigación" },
          items: [
            {
              id: "graduate-research-assistant",
              title: { en: "Research Assistant", es: "Auxiliar de investigación" },
              org: {
                en: "Industrial University of Santander · CIBIMOL/CENIVAM",
                es: "Universidad Industrial de Santander · CIBIMOL/CENIVAM",
              },
              start: "2019-04",
              end: "2020-12",
              notes: [
                {
                  en: "Wrote Python and C++ software that simulates sediment collection during extraction, and used it to reach nearly 90% solids separation.",
                  es: "Desarrollé en Python y C++ un software que simula la recolección de sedimentos durante la extracción, y con él logré casi un 90% de separación de sólidos.",
                },
                {
                  en: "Automated the design of a sedimentation system for dense substances through coupled fluid–particle models (CFD-DEM), using open-source tools and my own gmsh-based meshing libraries.",
                  es: "Automaticé el diseño de un sistema de sedimentación de sustancias densas mediante modelos acoplados fluido-partícula (CFD-DEM), con herramientas de código abierto y librerías de mallado propias basadas en gmsh.",
                },
                {
                  en: "Improved the extraction plant's structural design with the finite element method (FEM).",
                  es: "Mejoré el diseño estructural de la planta de extracción con el método de elementos finitos (FEM).",
                },
                {
                  en: "Made the plant's filtering design my 2021 master's thesis, and presented its computational fluid dynamics (CFD) and discrete element (DEM) model at a conference the same year.",
                  es: "Dediqué mi tesis de maestría (2021) al diseño del sistema de filtrado de la planta, y ese mismo año presenté en un congreso su modelo de dinámica de fluidos computacional (CFD) y elementos discretos (DEM).",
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
                  en: "Co-invented the patented extraction plant, which pairs a ball mill redesigned as a pressure vessel with a process that recovers the extraction solvent.",
                  es: "Fui coinventor de la planta de extracción patentada, que combina un molino de bolas rediseñado como recipiente a presión con un proceso que recupera el solvente de extracción.",
                },
                {
                  en: "Studied matrix solid-phase dispersion (MSPD) at lab scale, where it is used to analyze organic samples, and defined the mechanisms needed to scale it up for mass production.",
                  es: "Estudié la dispersión de matriz en fase sólida (MSPD) a escala de laboratorio, donde se usa para analizar muestras orgánicas, y definí los mecanismos necesarios para escalarla a producción masiva.",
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
              title: { en: "Programming Instructor", es: "Profesor" },
              org: { en: "Industrial University of Santander", es: "Universidad Industrial de Santander" },
              start: "2021-04",
              end: "2022-01",
              kind: { en: "Software development", es: "Desarrollo de software" },
              notes: [
                {
                  en: "Designed and taught programming lessons for more than 200 students, covering Python, Java, SQL, Angular, Git and Django.",
                  es: "Enseñé Python, Java, SQL, Angular, Git y Django a más de 200 estudiantes, en clases que yo mismo diseñé.",
                },
                {
                  en: "Went beyond syntax to teach the checks a team runs before code ships: static code analysis, unit and integration testing, and vulnerability scanning.",
                  es: "Más allá de la sintaxis, enseñé los controles que un equipo aplica antes de llevar código a producción: análisis estático, pruebas unitarias y de integración, y escaneo de vulnerabilidades.",
                },
              ],
              tags: [
                { en: "Code quality", es: "Calidad de código" },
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
        en: "I came to computer science through mechanical engineering, where I co-invented a patented extraction plant and wrote my own simulation software; in 2024 I won a Fulbright–Minciencias scholarship, and I am now studying for an MSc in Computer Science at Bath.",
        es: "Llegué a la computación desde la ingeniería mecánica, donde fui coinventor de una planta de extracción patentada y escribí mi propio software de simulación; en 2024 obtuve la beca Fulbright–Minciencias y hoy curso una maestría en Ciencias de la Computación en la Universidad de Bath.",
      },
      items: [
        {
          id: "msc-computer-science-bath",
          title: { en: "MSc in Computer Science", es: "Maestría en Ciencias de la Computación" },
          org: "University of Bath",
          start: "2026-03",
          end: null,
          logo: "assets/orgs/university-of-bath.svg",
          notes: [
            {
              en: "The program's units range from algorithms and complexity to artificial intelligence and machine learning.",
              es: "El programa abarca desde algoritmos y complejidad hasta inteligencia artificial y machine learning.",
            },
            {
              en: "Bath is 8th in the UK, and 10th for computer science, in The Times and The Sunday Times Good University Guide 2027.",
              es: "Bath ocupa el puesto 8 del Reino Unido, y el 10 en ciencias de la computación, en la guía 2027 de The Times and The Sunday Times.",
            },
            {
              en: "Worldwide, it ties for 125th of 1,504 universities in the QS World University Rankings 2027.",
              es: "En el QS World University Rankings 2027 comparte el puesto 125 entre 1.504 universidades del mundo.",
            },
            {
              en: "I began this MSc in March 2026, by which time I had added seven Linux Foundation certifications to the Kubestronaut title I earned in January.",
              es: "Empecé la maestría en marzo de 2026, cuando ya sumaba siete certificaciones más de The Linux Foundation desde que me convertí en Kubestronaut, en enero.",
            },
          ],
        },
        {
          id: "ut-austin-ai-ml",
          title: {
            en: "Post Graduate Program in AI and Machine Learning",
            es: "Programa de posgrado en inteligencia artificial y machine learning",
          },
          org: "The University of Texas at Austin",
          start: "2023-06",
          end: "2024-07",
          logo: "assets/orgs/ut-austin.png",
          notes: [
            {
              en: "Studied Python foundations, machine learning, computer vision and natural language processing.",
              es: "Estudié fundamentos de Python, machine learning, visión por computador y procesamiento de lenguaje natural.",
            },
          ],
        },
        {
          id: "msc-mechanical-engineering",
          title: { en: "MSc in Mechanical Engineering", es: "Maestría en Ingeniería Mecánica" },
          org: "Universidad Industrial de Santander",
          start: "2019-08",
          end: "2021-08",
          logo: "assets/orgs/uis.png",
          notes: [
            {
              en: "Reached nearly 90% solids separation in simulation by optimizing sediment collection with Python and C++ software I wrote to model the fluid and the particles together.",
              es: "Logré en simulación casi un 90 % de separación de sólidos optimizando la recolección de sedimentos con un software propio en Python y C++ que modela a la vez el fluido y las partículas.",
            },
            {
              en: "Thesis: designed the elution and filtering process of an extraction plant.",
              es: "Tesis: diseñé el proceso de elución y filtrado de una planta de extracción.",
            },
            {
              en: "Came out of a mechanical engineering degree knowing C++, clean architecture, software quality and how to automate numerical methods.",
              es: "Salí de una maestría en ingeniería mecánica sabiendo C++, arquitectura limpia, calidad de software y cómo automatizar métodos numéricos.",
            },
          ],
        },
        {
          id: "be-mechanical-engineering",
          title: { en: "BE in Mechanical Engineering", es: "Ingeniería Mecánica" },
          org: "Universidad Industrial de Santander",
          start: "2012-09",
          end: "2017-06",
          logo: "assets/orgs/uis.png",
          award: {
            en: "Co-inventor of a patented industrial-scale extraction plant",
            es: "Coinventor de una planta de extracción industrial patentada",
          },
          notes: [
            {
              en: "Thesis: designed an extraction plant to mass-produce vegetable extracts with matrix solid-phase dispersion (MSPD), a lab method for analyzing organic samples.",
              es: "Tesis: diseñé una planta de extracción para producir extractos vegetales a gran escala con dispersión de matriz en fase sólida (MSPD), un método de laboratorio para analizar muestras orgánicas.",
            },
            {
              en: "Simulated the crushing and filtering stages of MSPD extraction with the discrete element and finite volume methods, in a paper for the 11th Colombian Congress on Numerical Methods (2017).",
              es: "Simulé las etapas de molienda y filtrado de la extracción por MSPD con los métodos de elementos discretos y de volúmenes finitos, en una ponencia para el XI Congreso Colombiano de Métodos Numéricos (2017).",
            },
          ],
        },
      ],
    },

    {
      id: "certifications",
      type: "credentials",
      label: { en: "Certifications", es: "Certificaciones" },
      intro: {
        en: "Between December 2025 and March 2026 I earned ten Linux Foundation certifications and the Kubestronaut title, moving from Kubernetes security to platform engineering. In May 2026 I became Credicorp's InnerSource Program Lead, leading platform strategy across its 15 subsidiaries.",
        es: "Entre diciembre de 2025 y marzo de 2026 obtuve diez certificaciones de la Linux Foundation y el título de Kubestronaut: empecé por la seguridad en Kubernetes y llegué a la ingeniería de plataformas. En mayo de 2026 pasé a liderar el programa InnerSource de Credicorp y su estrategia de plataformas en las 15 subsidiarias del grupo.",
      },
      // `level` carries each certificate's dates exactly as Certifications.csv gives them; lapsed ones show their window.
      categories: [
        {
          id: "kubernetes",
          name: "Kubernetes",
          items: [
            {
              name: "Kubestronaut",
              issuer: "The Linux Foundation",
              year: 2026,
              featured: true,
              url: "https://www.credly.com/badges/374a613f-f7c8-44a8-bede-cb3678f049d9/linked_in_profile",
            },
            {
              name: "CKS: Certified Kubernetes Security Specialist",
              issuer: "The Linux Foundation",
              year: 2025,
              featured: true,
              level: { en: "Valid until Dec 2027", es: "Vigente hasta dic. 2027" },
              url: "https://www.credly.com/badges/18c45a7c-f821-44ce-80e7-d9cd6922a46e/linked_in_profile",
            },
            {
              name: "KCSA: Kubernetes and Cloud Native Security Associate",
              issuer: "The Linux Foundation",
              year: 2025,
              level: { en: "Valid until Dec 2027", es: "Vigente hasta dic. 2027" },
              url: "https://www.credly.com/badges/752cfa96-45e8-4d5f-a825-4de07b390468/linked_in_profile",
            },
            {
              name: "KCNA: Kubernetes and Cloud Native Associate",
              issuer: "The Linux Foundation",
              year: 2025,
              level: { en: "Valid until Dec 2027", es: "Vigente hasta dic. 2027" },
              url: "https://www.credly.com/badges/6e76b132-7d57-4422-a877-cc10ac141730/linked_in_profile",
            },
            {
              name: "CKA: Certified Kubernetes Administrator",
              issuer: "The Linux Foundation",
              year: 2024,
              level: { en: "Validity: Jul 2024 – Jul 2026", es: "Vigencia: jul. 2024 – jul. 2026" },
            },
            {
              name: "CKAD: Certified Kubernetes Application Developer",
              issuer: "The Linux Foundation",
              year: 2024,
              level: { en: "Validity: Jun 2024 – Jun 2026", es: "Vigencia: jun. 2024 – jun. 2026" },
              url: "https://www.credly.com/badges/06349961-3445-49c2-9b36-b0f7a01c5186/linked_in_profile",
            },
          ],
        },
        {
          id: "platform-gitops",
          name: { en: "Platform engineering & GitOps", es: "Ingeniería de plataformas y GitOps" },
          items: [
            {
              name: "CNPA: Certified Cloud Native Platform Engineering Associate",
              issuer: "The Linux Foundation",
              year: 2026,
              level: { en: "Valid until Mar 2028", es: "Vigente hasta mar. 2028" },
              url: "https://www.credly.com/badges/b06401ea-ec88-488e-b597-913bb916d674/linked_in_profile",
            },
            {
              name: "CAPA: Certified Argo Project Associate",
              issuer: "The Linux Foundation",
              year: 2026,
              level: { en: "Valid until Jan 2028", es: "Vigente hasta ene. 2028" },
              url: "https://www.credly.com/badges/2e603acd-8a1e-49cc-bc3a-b1bb81dd607d/linked_in_profile",
            },
            {
              name: "CGOA: Certified GitOps Associate",
              issuer: "The Linux Foundation",
              year: 2026,
              level: { en: "Valid until Jan 2028", es: "Vigente hasta ene. 2028" },
              url: "https://www.credly.com/badges/8b845965-311c-4caa-a8e0-ae919ec963ee/linked_in_profile",
            },
          ],
        },
        {
          id: "observability-mesh-policy",
          name: { en: "Observability, service mesh & policy", es: "Observabilidad, service mesh y políticas" },
          items: [
            {
              name: "OTCA: OpenTelemetry Certified Associate",
              issuer: "The Linux Foundation",
              year: 2026,
              level: { en: "Valid until Mar 2028", es: "Vigente hasta mar. 2028" },
              url: "https://www.credly.com/badges/85326347-3c6d-4cbf-ba1f-48de31fc2b27/linked_in_profile",
            },
            {
              name: "KCA: Kyverno Certified Associate",
              issuer: "The Linux Foundation",
              year: 2026,
              level: { en: "Valid until Mar 2028", es: "Vigente hasta mar. 2028" },
              url: "https://www.credly.com/badges/1dec579f-f50b-471d-8834-87a0e63db490/linked_in_profile",
            },
            {
              name: "PCA: Prometheus Certified Associate",
              issuer: "The Linux Foundation",
              year: 2026,
              level: { en: "Valid until Feb 2028", es: "Vigente hasta feb. 2028" },
              url: "https://www.credly.com/badges/99df6d2b-60ae-486f-bf83-2b9d6a388b30/linked_in_profile",
            },
            {
              name: "ICA: Istio Certified Associate",
              issuer: "The Linux Foundation",
              year: 2026,
              level: { en: "Valid until Feb 2028", es: "Vigente hasta feb. 2028" },
              url: "https://www.credly.com/badges/336282b3-e384-48b7-8ba7-a923087bcd8b/linked_in_profile",
            },
          ],
        },
        {
          id: "cloud-devops",
          name: { en: "Cloud & DevOps", es: "Nube y DevOps" },
          items: [
            {
              name: "GitHub Administration",
              issuer: "Microsoft",
              year: 2026,
              featured: true,
              level: { en: "Valid until Apr 2028", es: "Vigente hasta abr. 2028" },
              url: "https://learn.microsoft.com/api/credentials/share/en-us/JuanDavidArguelloPlata-1904/CF9C6D60E36B670B?sharingId=2D130258E724B21F",
            },
            {
              name: "AWS Certified Developer – Associate",
              issuer: "Amazon Web Services",
              year: 2022,
              level: { en: "Validity: Sep 2022 – Sep 2025", es: "Vigencia: sep. 2022 – sep. 2025" },
              url: "https://www.credly.com/badges/b5f35dbb-62e8-4a9b-a707-8cecd1a31b81/linked_in_profile",
            },
          ],
        },
        {
          id: "language",
          name: { en: "Language", es: "Idiomas" },
          items: [
            {
              name: { en: "TOEFL iBT · English C1 (95/120)", es: "TOEFL iBT · inglés C1 (95/120)" },
              issuer: "ETS",
              year: 2024,
              level: { en: "Validity: Mar 2024 – Mar 2026", es: "Vigencia: mar. 2024 – mar. 2026" },
            },
          ],
        },
      ],
    },

    {
      id: "publications",
      type: "publications",
      label: { en: "Publications", es: "Publicaciones" },
      intro: {
        en: "In 2016–17 I built the prototype behind a 2018 patent for an extraction plant that makes botanical extracts, its ball mill redesigned as a pressure vessel. My later publications moved from simulating that plant to applying machine learning in precision agriculture, in a 2024 study of Coffea arabica seedlings.",
        es: "Entre 2016 y 2017 construí el prototipo que dio origen a una patente en 2018: una planta que produce extractos vegetales, con un molino de bolas rediseñado como recipiente a presión. Después, mis publicaciones pasaron de simular esa planta a aplicar aprendizaje automático en agricultura de precisión, con un estudio de 2024 sobre plántulas de Coffea arabica.",
      },
      items: [
        {
          id: "coffea-ml-thesis",
          title: "Analysis of Coffea arabica seedling growth by implementing machine learning in precision agriculture",
          authors: "Cristian Hernández, Octavio González, Juan David Argüello",
          venue: "Universidad Industrial de Santander",
          date: "2024",
          kind: { en: "Thesis", es: "Tesis" },
          url: "https://noesis.uis.edu.co/handle/20.500.14071/44039",
        },
        {
          id: "coffea-agronomic-design",
          title: {
            en: "Experimental design on the agronomic properties of Coffea arabica seedlings",
            es: "Diseño experimental sobre las propiedades agronómicas en plántulas de Coffea arabica",
          },
          authors: "Juan David Argüello Plata, Octavio Andrés González, Cristian Hernández",
          venue: { en: "Santo Domingo, Dominican Republic", es: "Santo Domingo, República Dominicana" },
          date: "2024",
          kind: { en: "Conference paper", es: "Ponencia" },
        },
        {
          id: "cfd-dem-filtering",
          title: "Numerical design of the filtering process of a matrix solid-phase dispersion based extraction plant using computational fluid dynamics and the discrete element method",
          authors: "Juan David Argüello Plata, Octavio Andrés González Estrada, Omar Armando Gélvez Arocha",
          venue: "IOPscience · Bucaramanga",
          date: "2021",
          kind: { en: "Conference paper", es: "Ponencia" },
          url: "https://iopscience.iop.org/article/10.1088/1742-6596/2046/1/012004",
        },
        {
          id: "msc-thesis",
          title: "Design of the elution and filtering system of an extraction plant",
          authors: "Juan David Argüello Plata",
          venue: "Universidad Industrial de Santander",
          date: "2021",
          kind: { en: "Master's thesis", es: "Tesis de maestría" },
          url: "https://noesis.uis.edu.co/handle/20.500.14071/42008",
        },
        {
          id: "extraction-plant-patent",
          title: {
            en: "Equipment, process and product obtained from plant material with biological properties",
            es: "Equipo, proceso y producto obtenido a partir de material vegetal con propiedades biológicas",
          },
          authors: "Juan David Argüello Plata, Omar Armando Gélvez Arocha, et al.",
          venue: "Google Patents",
          date: "2018-11",
          kind: { en: "Patent", es: "Patente" },
          url: "https://patents.google.com/patent/CO2018013023A1/es",
        },
        {
          id: "dem-fvm-mspd",
          title: "Numerical simulation through the Discrete Element Method (DEM) and the Finite Volume Method (FVM) of the crushing and filtering processes for the production of vegetable extracts by the Matrix Solid-Phase Dispersion (MSPD)",
          authors: "Juan David Argüello Plata, Elena Stashenko, et al.",
          venue: {
            en: "11th Colombian Congress on Numerical Methods, vol. 1, pp. 57–66 · Universidad Industrial de Santander, Bucaramanga",
            es: "XI Congreso Colombiano de Métodos Numéricos, vol. 1, pp. 57–66 · Universidad Industrial de Santander, Bucaramanga",
          },
          date: "2017",
          kind: { en: "Conference paper", es: "Ponencia" },
        },
        {
          id: "undergraduate-thesis",
          title: "Design of an extraction plant through the Matrix Solid-Phase Dispersion method",
          authors: "Juan David Argüello Plata et al.",
          venue: "Universidad Industrial de Santander",
          date: "2017",
          kind: { en: "Undergraduate thesis", es: "Tesis de pregrado" },
          url: "https://noesis.uis.edu.co/handle/20.500.14071/35690",
        },
      ],
    },
  ],

  contact: {
    heading: { en: "If it doesn't exist, let's build it.", es: "Si no existe, creémoslo." },
    sub: {
      en: "Write to me about AI-orchestrated platforms and InnerSource culture: I lead Credicorp's group-wide strategy for both, across its 15 subsidiaries. At Bancolombia, my GenAI-based controls cut time to market by more than 30%.",
      es: "Escríbeme para hablar de plataformas orquestadas por IA y cultura InnerSource: lidero la estrategia corporativa de Credicorp para impulsarlas en sus 15 subsidiarias. En Bancolombia implanté controles basados en IA generativa que recortaron más de un 30% el tiempo de salida a producción.",
    },
    meta: [
      { en: "Based in Bucaramanga, Colombia", es: "Desde Bucaramanga, Colombia" },
      { en: "Spanish · English C1 (TOEFL iBT)", es: "Español · Inglés C1 (TOEFL iBT)" },
    ],
  },
};
