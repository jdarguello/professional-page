# DevOpsDays Lima 2026 — slide outline **v2**

> Rebuild of [slides.md](slides.md) (v1). The security arc of v1 survives intact —
> it's the abstract's threat frame and the heart of the talk. **What v2 adds is
> the Platform-Engineering-evolution thread the title promises**, told through
> the SDLC and the three clocks every DevOps room already tracks
> (**Time-to-Market · Lead Time · Cycle Time**), as **bookends** around the
> security arc:
>
> **La disrupción** (la forma de trabajo agéntica, proyectada sobre el SDLC,
> comprime los relojes) → **el precio** (un agente comprometido a escala) →
> **el cómo** (aislamiento · mínimos privilegios · observabilidad) → **el
> destino** (el mismo patrón gobernado cubriendo todo el SDLC).
>
> Source visual: [`../sdlc-reach-diagram.html`](../sdlc-reach-diagram.html),
> now refined to **10 steps** (adds dev-env functional validation + the QA
> environment; SLI spans: TTM 1–10 · Lead 2–10 · Cycle 3–9). For slides it
> needs a **Spanish port re-skinned to the template design system**
> (Orbitron/Poppins, morado-verde) — see open questions.
>
> Everything else carries over from v1: audience is DevOpsDays (no Argo
> familiarity assumed — every tool introduced in one line), slide copy in
> Spanish with technical names in English, `notes:` in Spanish, status caveats
> in [brackets]. Layouts reference [template.html](template.html).
>
> Timing assumption: **30-min slot** → 18 slides, demo ~5 min. Tighter than v1
> by design: the two new slides are paid for by leaning the slide 7/8
> architecture pair (the prize slide now does motivational work they no longer
> have to).

---

## Slide 0 — Portada *(layout: title / hero)*

**Título (verbatim del abstract):** "De OpenClaw a EnterpriseClaw: evolución del
Platform Engineering hacia la Orquestación de Agentes"
**Speaker:** Juan David Argüello — InnerSource Program Lead · Credicorp

`notes:` Sin cambios vs v1. One-liner de apertura: "todos queremos un Jarvis en
el trabajo; hoy vemos qué pasa cuando se lo damos a una empresa de miles de
empleados — y cómo la plataforma, no el modelo, es lo que nos salva."

## Slide 1 — Sobre mí *(layout: speaker profile)*

* Foto: reutilizar `../presentation/assets/photos/3.jpeg` (copiar a `assets/`).
* Rol: InnerSource Program Lead @ Credicorp.
* Background en 3 bullets: MSc in Computer Science (University of Bath, UK) ·
  Postgrado en AI/ML (UT Austin) · Kubestronaut (camino a Golden Kubestronaut).
* [LinkedIn](https://www.linkedin.com/in/jdarp/)

`notes:` 30 segundos. Credicorp es un holding financiero — sembrar aquí que el
marco de amenaza de esta charla es mi realidad diaria; se cosecha en el slide 4.

## Slide 2 — Acto 1: 2026, el año de los agentes *(layout: content light)*

- Mockup estilo chat: el usuario le pide de todo a su asistente ("configura mi
  servicio nuevo… responde mis correos…") y el bot contesta feliz: "¡Listo!
  Desplegando a prod ✨".
- Caption: **OpenClaw** — el framework open source de agentes personales que se
  volvió viral; de chats que *responden* a agentes que *actúan* a nombre del
  usuario.
- Línea de cierre: *Todos queremos nuestro propio Jarvis. Y ahora todos lo
  quieren… en la oficina.*

`notes:` Sin cambios vs v1 (era el slide 2). Contarlo como historia. Dato
verificado: OpenClaw se lanzó a finales de 2025 y se viralizó a inicios de
2026 — decir "finales del año pasado". Transición nueva hacia el slide 3: "¿y
si trabajáramos *así*… para construir software?"




## Slide 4 — 🆕 Potenciando el SDLC *(layout: metrics dark — línea de 10 pasos + 3 barras)*

**El puente: la forma de trabajar del slide 2, proyectada sobre cómo
construimos software.** ¿Qué pasa si "ordenar en lenguaje natural → el agente
actúa" toca cada etapa del ciclo?

- Agentes que **redactan issues** desde la historia de la organización · que
  **escriben y validan código** en CI · que **prueban funcionalmente** en dev y
  QA · que **proponen la infraestructura** · que hacen **triage en
  producción**.
- Visual: la línea del SDLC en 10 pasos (idea → issues → dev/CI → seguridad →
  artefacto → infra → validación en dev → QA → delivery → producción) con las
  tres barras debajo:
  - **Time-to-Market** (pasos 1–10): de la idea al valor en producción.
  - **Lead Time** (pasos 2–10): del issue creado al cambio vivo — *la* métrica
    DORA que este público ya mide.
  - **Cycle Time** (pasos 3–9): el trabajo activo — donde vive el WIP.
- Punchline: la disrupción no es el chat — es que **cada espera humana en el
  SDLC es reloj corriendo**, y esta forma de trabajo puede comprimir los tres.

`notes:` El slide-puente que conecta el Jarvis personal con el trabajo: primero
la disrupción concreta (qué etapas tocaría), luego su medida (los relojes).
Vocabulario que la sala ya usa (DORA); cero cifras inventadas — hablamos de
*qué reloj* comprime cada automatización, nunca de porcentajes que no tenemos.
NO mostrar aún el mapa completo de 10 pasos a color con gates — eso es el
payoff del slide 15; aquí solo la línea + las tres barras. Transición: "ese es
el potencial. Pero hay una razón por la que no estamos trabajando así todavía…"

## Slide 4 — El precio: de tu laptop a la empresa *(layout: content dark)*

- En tu máquina personal, un agente comprometido es *tu* problema.
- En una empresa: miles de empleados · datos regulados · acceso a producción ·
  auditores.
- El escenario del abstract, casi verbatim: *"solo basta con que uno de los
  miles de empleados abra un email indebido en el momento incorrecto…"* → **un
  agente con acceso amplio, secuestrado por prompt injection.**
- Tres miedos (iconos ilustrados reutilizados de ArgoCon): **prompt
  injection** · **suplantación de usuario** · **fuga de secretos**.

`notes:` Era el slide 3 de v1; ahora aterriza MÁS fuerte porque el slide
anterior mostró la disrupción — el gap ya no es "¿usamos agentes?" sino
"queremos los relojes comprimidos SIN regalar la empresa". Este es "el security
setback que no nos deja trabajar así": la razón por la que la promesa del
slide 3 no se puede desplegar tal cual. Sigue siendo EL slide de amenaza y el
titular de Lima. No resolver nada todavía. Cierre hablado: "¿y entonces?
¿prohibimos los agentes en la empresa? Hay otra salida."

## Slide 5 — Tesis *(layout: metrics dark, divider de 2 líneas)*

> **La frontera de seguridad es el mesh — nunca el modelo.**
> **La IA propone; un pipeline gobernado y auditable dispone.**

`notes:` Sin cambios (era slide 4). Primera línea = respuesta al slide 4;
segunda línea = cómo se ve en la práctica. Todo lo que sigue son estas dos
ideas hechas mecanismo.

## Slide 6 — La evolución del Golden Path: del portal al chat *(layout: content light)*

- Platform Engineering hasta hoy: **golden paths** detrás de un portal (IDP),
  un ticket o una CLI.
- El siguiente paso: **el golden path conversacional** — pedir un servicio
  nuevo en Slack y que la *plataforma* (no un humano de guardia) lo haga
  realidad, gobernado de punta a punta.
- Hilo conductor de la charla: *"@EnterpriseClaw créame el servicio
  `payments-api` con su base de datos"* → PR → merge → infraestructura viva.
- El agente no reemplaza la plataforma: **es su nueva interfaz.** Y cada espera
  humana que elimina es **Lead Time** que devuelve (callback al slide 3).

`notes:` Igual que v1 pero con el callback explícito a los relojes — es lo que
"correlaciona" las dos mitades: la promesa de OpenClaw medida en métricas de
plataforma, gobernada por los principios que vienen. Dejar clara la
restricción antes del diagrama: el agente *propone* (un PR); la plataforma
*dispone*.

## Slide 7 — EnterpriseClaw: la arquitectura en un vistazo *(layout: components dark, diagrama full-slide)*

Un solo diagrama, la espina de izquierda a derecha (adaptar el diagrama maestro
de ArgoCon al design system morado-verde):

> **Slack** → gateway (Istio) → **Argo Events** (escucha) → **Argo Workflows**
> (un run efímero *por mensaje*) → **Session-Broker** (¿qué humano es?) →
> **agentgateway** (peaje L7) → **kagent** (el agente razona · Claude en AWS
> Bedrock) → herramientas vía **MCP** → **PR en GitHub** → merge humano →
> **Argo CD** + **Crossplane** → infraestructura real.

Cada bloque con su etiqueta de una línea (audiencia sin contexto Argo):
*Argo Events = "convierte el mensaje en un evento" · Argo Workflows = "un
pipeline efímero por mensaje" · Argo CD = "GitOps: lo que está en git, está en
el clúster" · Crossplane = "infraestructura declarada como recursos de
Kubernetes" · kagent/kmcp/agentgateway = "el runtime CNCF del agente y sus
herramientas" · Istio ambient = "el mesh que da identidad a cada workload".*

`notes:` v2: apuntar a ~60 segundos (v1 decía 60–90) — el slide 3 ya hizo la
motivación, así que aquí solo orientar. Nombrar el stack una sola vez y con
precisión: Argo (CNCF graduated), Istio ambient (no sidecar), OpenTofu, el
trío kagent/kmcp/agentgateway (CNCF Sandbox, pre-1.0 — decirlo honesto).

## Slide 8 — Una orden, de principio a fin *(layout: components light, diagrama de secuencia)*

La espina del slide 7 en orden temporal — la vida de UN mensaje:

1. Mención en Slack → Argo Events la convierte en evento (webhook verificado).
2. Nace **un Workflow efímero para ese mensaje** — nada corre en reposo.
3. **Paso 0: ¿qué humano es?** — Session-Broker resuelve `slack_user_id` →
   identidad corporativa real (Keycloak, federado a Google Workspace) → un
   **JWT del usuario** que viaja como parámetro por todos los pasos.
4. El agente razona (Claude vía Bedrock) y llama herramientas MCP — **cada
   llamada cruza agentgateway con ese JWT**.
5. Única salida con permiso de escritura: **un PR** con un Claim de Crossplane.
6. Un humano hace merge → Argo CD sincroniza → Crossplane reconcilia → el
   servicio y su dependencia existen.

`notes:` Caminar el cable UNA vez y rápido, señalando dónde vivirá cada
principio: efímero (slide 9), JWT + peaje (10–11), archivo + PR + git (12). El
gancho: "noten que la pregunta cero no es '¿qué pidió?' sino '¿QUIÉN pide?'".
[v2: este es el slide que se comprime si el slot resulta ser de 20–25 min.]

## Slide 9 — Principio 1: Aislamiento *(layout: content dark + columns)*

**Mecanismos reales, principio → implementación:**

- **Un run efímero por mensaje** (Argo Workflows): el cómputo del agente nace,
  ejecuta y muere con cada orden. Sin proceso residente que secuestrar; estado
  conversacional en el hilo de Slack, no en memoria.
- **Segmentación por mesh** (Istio ambient): agente, herramientas MCP y broker
  de identidad son workloads distintos con identidades distintas — mTLS entre
  todos, política L4 en ztunnel.
- **La puerta sin autenticar llega a casi nada**: un agente de triage **sin
  herramientas** y un MCP de GitHub físicamente `--read-only`.

Caption: *el blast radius se diseña, no se espera.*

`notes:` Sin cambios vs v1. Comparación que aterriza: el mismo salto de "pet
server" a contenedor efímero, aplicado al agente. [Verificar estado real en el
skill `enterpriseclaw` — el run efímero y la puerta read-only están
construidos; no sobre-afirmar lo demás.]

## Slide 10 — Principio 2: Mínimos privilegios — dos rieles de identidad *(layout: components dark)*

- **Riel 1 — identidad del workload**: Istio ambient da a cada pod una
  identidad **SPIFFE**; ztunnel impone mTLS. Responde *qué* está llamando.
- **Riel 2 — identidad del humano**: el **JWT de Keycloak** que el
  Session-Broker resolvió en el Paso 0, propagado como parámetro hasta cada
  llamada de herramienta. Responde *quién* está pidiendo.
- Los dos rieles se encuentran en **agentgateway** (el waypoint L7 del mesh):
  toda llamada agente↔herramienta↔LLM cruza por ahí y se autoriza por
  **ambos** — workload *y* claims del humano.
- Los claims de Keycloak deciden qué agentes, qué MCPs y qué **herramientas**
  puede alcanzar ese humano. **Allow-list en configuración del mesh — no en el
  system prompt.**

`notes:` Sin cambios vs v1 — corazón técnico de la charla. Frase para
fotografiar: "el privilegio es del humano que pide, no del bot que ejecuta —
se acabó el service account todopoderoso". [Estado verificado en la prep de
ArgoCon: JWT forwarding con gating por claims probado en dry-run — alice
ruteada, bob 403, token forjado 401. Seguro afirmarlo.]

## Slide 11 — El agente comprometido choca contra un muro *(layout: content dark)*

Payoff del slide 4 — el mismo escenario, ahora con la plataforma puesta:

- El email indebido llega, la inyección funciona: **el atacante controla el
  razonamiento del agente.** Asumámoslo por completo.
- Lo que NO puede hacer: acuñar una identidad SPIFFE · fabricar un claim de
  Keycloak · alcanzar una herramienta fuera de su allow-list — eso lo impone
  el mesh, y el mesh no lee prompts.
- Puerta sin login → agente sin herramientas + MCP `--read-only`.
- **Blast radius del compromiso total:** lee lo que ese humano ya podía leer y
  propone un PR que alguien debe aprobar.

Caption: *La frontera de seguridad es el mesh — nunca el modelo.* (la tesis,
ahora demostrada)

`notes:` Sin cambios vs v1. El slide que la gente de seguridad fotografía.
Volver explícitamente al email del slide 4: "¿recuerdan al empleado del
correo? Esto es lo peor que puede pasar ahora." Titular de Lima — darle aire.

## Slide 12 — Principio 3: Observabilidad (y auditabilidad) *(layout: content light)*

- Cada orden deja un rastro **nativo de la plataforma**, sin tooling adicional:
  - el **Workflow archivado** (un run por mensaje: quién, cuándo, qué pasos),
  - los **artefactos** del run (prompt, respuesta, manifiestos) en S3,
  - el cambio mismo: **un PR + historia de git**.
- El auditor lee git y la UI de Argo — **no logs de chat**.
- La línea que cierra el arco del miedo: **se acabó la era de "fue culpa del
  agente"** — cada acción tiene un humano, un run y un diff con nombre.

`notes:` Sin cambios vs v1. Para el público DevOps: la misma observabilidad
que ya exigen a un pipeline de CI — el agente no pidió excepción.
[Honestidad: archive + artifacts son target de producción; verificar en el
skill qué está verde — si hace falta, decir "por diseño" en vez de "en la
demo".]

## Slide 13 — La IA propone, GitOps dispone *(layout: components light, diagrama highlight PR→CD→Crossplane)*

- La única herramienta de *escritura* del agente abre un **PR** con un Claim de
  Crossplane — el agente **propone infraestructura, no la toca**.
- El humano aprueba en el gate de revisión **que ya existe** (el merge), no en
  uno nuevo inventado para la IA.
- **Argo CD** sincroniza, **Crossplane** reconcilia: el servicio y su base de
  datos nacen por el mismo camino GitOps que todo lo demás.
- El razonamiento de la IA queda *dentro* del pipeline gobernado — no
  alrededor.

`notes:` Sin cambios vs v1. Segunda línea de la tesis hecha mecanismo y cierre
del golden path conversacional del slide 6. Idea reutilizable: no construimos
un gate nuevo para la IA — la encajamos en los gates que la empresa ya confía.

## Slide 14 — Demo *(layout: metrics dark como divider → live)*

> Slack → agente → PR → merge → Argo CD → servicio vivo

`notes:` Sin cambios vs v1. Guiar con UIs, no con terminal: hilo de Slack en
vivo, dashboard de kagent, vista de agentgateway, árbol de Argo CD poniéndose
verde. Fallback pre-grabado listo. [Decisión pendiente: para la fecha de Lima
(27–28 ago), verificar contra el skill `enterpriseclaw` qué tramo está verde —
hoy el tramo Slack→agente→muro de login está vivo; el tramo Crossplane/write
es net-new. Peor caso: en vivo hasta el PR + reconcile pre-grabado.] (~5 min)

## Slide 15 — 🆕 La evolución completa: el mismo patrón por todo el SDLC *(layout: components dark, diagrama full-slide)*

**El reach map completo** (port en español del
[`sdlc-reach-diagram.html`](../sdlc-reach-diagram.html) refinado, re-skinned al
template): los **10 pasos** — historia → issues → desarrollo/CI → seguridad →
artefacto → infra → **validación funcional en dev** → **ambiente QA
(integración + perf/NFR)** → delivery → producción — coloreados por tipo
(agente / pipeline determinista) con los **gates humanos** marcados en rombo, y
las tres barras de relojes debajo (TTM 1–10 · Lead 2–10 · Cycle 3–9).

- Lo que vieron en la demo es **un paso de este mapa** (infra definitions) —
  resaltarlo visualmente como "lo de hoy".
- **Slack es solo el primer EventSource**: el mismo patrón gobernado
  (evento → intención filtrada → workflow efímero → agente con herramientas
  acotadas → dos rieles de identidad → rastro auditable) monta un trigger
  distinto en cada etapa — chat (1–2), webhooks de PR (3–5), eventos de
  registry y ambientes (6–9), alertas (10).
- Los rombos no se mueven: **la automatización comprime los relojes; los gates
  de responsabilidad humana se quedan.**

`notes:` El payoff del bookend — cierra el arco abierto en el slide 3: "les
prometí relojes comprimidos; este es el mapa de dónde". FRAMING CRÍTICO: esto
es **hacia dónde evoluciona el patrón**, no estado — decir explícitamente "hoy
está vivo el paso resaltado; el resto es la misma arquitectura montada en
otros triggers". Cero porcentajes inventados. Este slide ES la "evolución del
Platform Engineering" del título, hecha imagen.

## Slide 16 — El patrón, para llevar *(layout: content light, tabla 3 filas)*

| Principio (ya lo aplicas) | En orquestación de agentes |
|---|---|
| **Aislamiento** | Un run efímero por mensaje + segmentación del mesh |
| **Mínimos privilegios** | Dos rieles de identidad (humano + workload) + allow-lists de herramientas impuestas en L7 |
| **Observabilidad** | Workflows archivados + artefactos + PR e historia de git como audit trail |

- Nada de esto es un producto: es un **patrón** sobre proyectos CNCF que
  probablemente ya corres (Argo, Istio, Crossplane…).
- Tu estrategia de Platform Engineering no se reemplaza — **evoluciona**: los
  agentes son la siguiente clase de workload de tu plataforma, su nueva
  interfaz… y tu siguiente compresión de **Lead Time**.

`notes:` La tabla ES el abstract cumplido; el último bullet ahora ata los dos
hilos (principios + relojes). Cierre hablado: "el lunes no necesitan comprar
nada: necesitan preguntarse qué identidad, qué aislamiento y qué rastro
tendría un agente si viviera en SU plataforma — y qué reloj les comprimiría."

## Slide 17 — Gracias *(layout: closing)*

- QR / links: repos (EnterpriseClaw · Session-Broker), slides, LinkedIn.
- #DevOpsDaysLima

---

## Changelog vs v1

- **+ Slide 3 (nuevo):** "Potenciando el SDLC" — el puente OpenClaw → SDLC:
  primero la disrupción concreta (qué etapas del ciclo tocaría la forma de
  trabajo agéntica), luego su medida (los tres relojes TTM / Lead / Cycle en
  vocabulario DORA); versión *simple* del mapa (línea + 3 barras, sin el grid
  de 10 cajas). Absorbe el slide "El premio" de un borrador anterior de v2.
- **+ Slide 15 (nuevo):** el reach map completo de 10 pasos tras la demo, como
  payoff de la evolución — con el paso demostrado resaltado y framing explícito
  de visión-no-estado.
- **Slide 4 (antes 3):** misma amenaza, ahora enmarcada como el *setback* que
  impide desplegar tal cual la disrupción recién mostrada.
- **Slide 6:** + callback explícito a Lead Time.
- **Slides 7–8:** apuntar a ~60 s + secuencia más rápida (pagan los 2 slides
  nuevos); slide 8 es el candidato a comprimir si el slot es corto.
- **Slide 16 (antes 15):** último bullet ata principios + relojes.
- Numeración continua (v1 saltaba el 5).
- Fuente del mapa: `../sdlc-reach-diagram.html` actualizado a 10 pasos
  (dev-val + QA añadidos; Perf/NFR fusionado dentro de QA; spans TTM 1–10 ·
  Lead 2–10 · Cycle 3–9).

## Open questions (hereda las de v1 + nuevas)

1. **Slot real** — sigo asumiendo 30 min. Con 18 slides y demo de 5 min va
   justo; si es 20–25 min, comprimo el slide 8 y fusiono 12→13.
2. **Demo depth** — igual que v1: verificar contra el skill `enterpriseclaw`
   cerca de la fecha.
3. **Nivel de YAML** — propongo cero YAML, solo diagramas (igual que v1).
4. **Historia OpenClaw** — slide 2 asume que el público lo conoce de oídas.
5. **Diagrama maestro** — adaptar el de ArgoCon al design system del template
   y reusarlo con highlights en 7, 8, 9, 10 y 13.
6. **🆕 Port del reach map** — ¿hago ya la versión en español re-skinned
   (Orbitron/Poppins, morado-verde) como asset del deck
   (`assets/sdlc-reach-es.html` o SVG exportado), con la variante *simple*
   (línea + 3 barras) para el slide 3 y la completa para el 15?
7. **🆕 Nombres de los relojes** — en el slide 3 uso "Time-to-Market / Lead
   Time / Cycle Time" en inglés (así los conoce la industria). ¿De acuerdo, o
   prefieres glosarlos en español la primera vez?
