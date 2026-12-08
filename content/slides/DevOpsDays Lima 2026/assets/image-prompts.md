# Prompts de imágenes — serie "OpenClaw potencia el SDLC" (slide 3 / slide 15)

> Una imagen por paso del SDLC (10 pasos). Convención de la serie: mockups
> flat/vector estilo UI real, texto en pantalla en **español**, corto (los
> modelos de imagen degradan texto largo), colores compatibles con el design
> system morado-verde del template. Si el generador arruina el texto, el plan B
> es un mockup HTML/CSS con la misma conversación y screenshot.

---

## Paso 1 — Idea (Teams: discusión de features entre roles)

**Prompt (EN, texto de chat en ES):**

Clean flat vector-style mockup of a Microsoft Teams chat window, dark theme
with purple accents, channel name "#ideas-producto" visible at top. A group
conversation between three coworkers with distinct human avatars (each name
followed by their role tag) and one AI assistant participant named
"Jarvis · OpenClaw" with a small "BOT" badge, a friendly geometric robot
avatar, and message bubbles with a subtle green accent border that sets it
apart from the human messages. Messages appear as Teams chat bubbles, in this
exact order with this exact Spanish text:

1. "Ana · Product Owner": "Los clientes piden pagos en cuotas 💳 ¿lo vemos
   para el Q3?"
2. "Jarvis · OpenClaw" (BOT): "Encontré 12 correos de clientes y 5 tickets
   pidiendo cuotas este mes 📧" — below this message, a small attachment-style
   summary card reading "Fuentes: correos · tickets · hilos de Teams"
3. "Luis · Tech Lead": "Eso pide un servicio nuevo: payments-api, con su base
   de datos"
4. "Diego · QA": "¿Y el fraude en cuotas? Hay que definirlo desde el inicio"

Typing indicator at the bottom showing "Jarvis · OpenClaw está escribiendo…".
Modern SaaS illustration style, crisp legible UI text, generous spacing,
subtle drop shadows, 16:9 aspect ratio, no watermark, no photorealistic faces
— simple friendly avatar illustrations with varied appearance.

**Negative / avoid:** blurry or garbled text, extra lorem-ipsum messages,
English UI misspellings, photorealism, cluttered sidebar, humanoid/uncanny
robot.

**Notas de uso:** es la etapa "historia / contexto de la organización" — y la
imagen ya muestra la disrupción: el agente participa en la conversación
aportando contexto que ningún humano tenía a mano (correos, tickets, hilos).
La tarjeta "Fuentes: …" es el detalle clave — Jarvis no opina, *trae
evidencia*. El typing indicator final ("Jarvis está escribiendo…") deja el
cliffhanger para el paso 2: lo que está escribiendo es el borrador del issue.
Verde para el bot + morado para la UI = el design system del template. Si el
slide es dark (`metrics dark` / `content dark`), pedir fondo transparente o
exportar el mockup HTML sobre fondo del template.

---

## Paso 2 — Issues (Slack: el Tech Lead asigna, Jarvis sugiere y crea en Jira)

**Prompt (EN, texto de chat en ES):**

Clean flat vector-style mockup of a Slack channel window, dark aubergine/purple
Slack theme, channel name "#equipo-pagos" visible at top, minimal sidebar.
Slack-style flat messages (avatar + bold name + text, no chat bubbles) from
two human coworkers and one AI assistant named "Jarvis · OpenClaw" with
Slack's small "APP" badge, a friendly geometric robot avatar, and a subtle
green accent bar on its messages. Messages appear in this exact order with
this exact Spanish text:

1. "Luis · Tech Lead": "Arrancamos payments-api 🚀 @Sofía el API de cuotas,
   @Diego los tests de fraude"
2. "Jarvis · OpenClaw" (APP): "Sugerencia 💡: el webhook de confirmación
   merece su propio issue — lo vi fallar en proyectos similares"
3. "Luis · Tech Lead": "Buena. Créalos y asígnalos así 👍"
4. "Jarvis · OpenClaw" (APP): "Listo ✅ 3 issues creados en Jira" — below
   this message, a small attachment-style card reading "PAY-101 · API de
   cuotas → Sofía" with a link line "acme.atlassian.net/browse/PAY-101", and
   a smaller line "+2 issues más"

A ✅ emoji reaction from Luis under the last message. Modern SaaS illustration
style, crisp legible UI text, generous spacing, 16:9 aspect ratio, no
watermark, no photorealistic faces — simple friendly avatar illustrations
with varied appearance.

**Negative / avoid:** blurry or garbled text, extra lorem-ipsum messages,
chat bubbles (Slack messages are flat), English misspellings, photorealism,
cluttered sidebar, humanoid/uncanny robot.

**Notas de uso:** continuidad con el paso 1: el issue nace de la idea de
cuotas, y lo que Jarvis "estaba escribiendo" ya es realidad. El orden de los
mensajes ES el gate humano del reach map: el Tech Lead asigna (1), Jarvis solo
*sugiere* (2), el humano aprueba (3) y solo entonces Jarvis ejecuta (4) — la
reacción ✅ de Luis remata la aprobación. La tarjeta con la URL de Jira
(acme.atlassian.net, dominio ficticio) es el "recibo": el agente devuelve un
artefacto verificable, no una promesa. En el guion hablado: "los criterios de
aceptación siguen siendo del equipo — Jarvis redacta, no decide."

---

## Paso 3 · escena 1 — Coding time (Cursor en local: la dev orquesta agentes)

**Prompt (EN, texto de UI en ES):**

Clean flat vector-style mockup of the Cursor AI code editor (modern VS
Code-like IDE), dark theme with purple accents, window title bar reading
"payments-api — Cursor". Three-panel layout. Left: a file-explorer sidebar
titled "PAYMENTS-API" showing a small tree with folders and files, exactly:
an open folder "src" containing "cuotas.ts" and "webhook.ts"; an open folder
"tests" containing "cuotas.test.ts" and "fraude.test.ts"; then "README.md"
and "package.json" at root level, with tiny file-type icons. Center: a code
editor with an open tab "cuotas.ts" showing a few lines of clean, slightly
out-of-focus generic TypeScript (soft focus, decorative, not meant to be
read). Right: the AI chat panel — the visual protagonist, roughly one third
of the window — showing a conversation in this exact order with this exact
Spanish text:

1. A user message: "Implementa el API de cuotas (PAY-101) con sus tests"
2. A tool-call chip with a small Jira-blue icon: "⚙ jira · issue PAY-101
   leído: criterios de aceptación cargados ✅"
3. Three agent task cards, each with a colored status dot and a green
   checkmark:
   - "⏺ agente backend — endpoints de cuotas listos ✅"
   - "⏺ agente qa — 12 tests de fraude generados ✅"
   - "⏺ agente manager — implementación validada contra los criterios de
     PAY-101 ✅"
4. An assistant summary message with a subtle green accent: "Todo en verde ✅
   ¿Abro el PR?"
5. A user reply: "sí 🚀"

Below the chat, a slim input box with a blinking cursor. Modern SaaS
illustration style, crisp legible UI text, generous spacing, subtle window
drop shadow, 16:9 aspect ratio, no watermark, no faces, no photos.

**Negative / avoid:** blurry or garbled text in the chat panel or file tree,
sharply readable or garbled code filling the editor, extra panels or fake
log spam, English misspellings, photorealism, cluttered UI.

**Notas de uso:** la mitad *local* del paso dev/CI — "coding time". La dev no
teclea código: **orquesta agentes con roles** (backend implementa, qa genera
los tests, manager valida contra los criterios de aceptación). La línea de
tool-call de Jira hace **explícito el consumo del issue**: el agente arranca
leyendo PAY-101 — el mismo que Jarvis creó en el paso 2 — y esos criterios son
el contrato contra el que el agente manager valida al final (el círculo
issue → código → validación se cierra en pantalla). Continuidad: PAY-101 y
los tests de fraude que pidió Diego.
El "¿Abro el PR?" + "sí 🚀" es el gate humano en miniatura y el empalme
directo con la escena 2: el PR que Sofía "abre" en GitHub nació aquí. En el
guion hablado: "así se ve el Cycle Time comprimiéndose — la dev pasa de
escribir código a dirigir un equipo de agentes."

---

## Paso 3 · escena 2 — Dev / CI → PR (GitHub: gates de calidad y seguridad, feedback de Jarvis, aprobación del Tech Lead)

**Prompt (EN, texto de UI en ES):**

Clean flat vector-style mockup of a GitHub pull request page, dark theme with
purple accents, showing the conversation timeline of a PR titled
"feat: API de cuotas · PAY-101" with an "Abierto" green status pill, opened
by "Sofía · Dev". The timeline shows, in this exact order with this exact
Spanish text:

1. A review comment from "Jarvis · OpenClaw" (small "bot" badge, friendly
   geometric robot avatar, subtle green accent bar): "Revisión automática ⚠️:
   falta un test para montos negativos en cuotas — dejé el test sugerido"
2. A reply from "Sofía · Dev": "Buen catch 🙌 agregado" with a small commit
   line "fix: test montos negativos" below it
3. A second comment from "Jarvis · OpenClaw" (bot): "Gates de calidad y
   seguridad confirmados ✅" — attached below it, a small checks card (styled
   like GitHub merge-box checks) listing three lines: "CI · 12 tests ✅" ·
   "Seguridad · SAST sin hallazgos ✅" · "Cobertura · 94% ✅"
4. An approval event from "Luis · Tech Lead" with the green approved-review
   icon: "Todo verde y confirmado. Aprobado 🚀"

At the bottom, a green "Merge pull request" button, enabled. Modern SaaS
illustration style, crisp legible UI text, generous spacing, 16:9 aspect
ratio, no watermark, no photorealistic faces — simple friendly avatar
illustrations.

**Negative / avoid:** blurry or garbled text, extra lorem-ipsum comments or
code, red failing checks, English misspellings, photorealism, cluttered file
diff view, humanoid/uncanny robot.

**Notas de uso:** cubre el tramo dev/CI extendido al PR (pasos 3–5 del mapa
comprimidos en una escena). La secuencia cuenta el flujo completo con Jarvis
como el que *provee el feedback en ambos momentos*: al abrirse el PR (revisión
agéntica: aporta un test, no solo opina) y al cierre del análisis (es Jarvis
quien confirma los gates de calidad y seguridad, con la tarjeta de checks
como evidencia — mismo patrón "recibo" de la URL de Jira del paso 2).
Continuidad: Sofía y PAY-101 vienen del paso 2, y el PR es el que ella aprobó
abrir al final de la escena 1 ("¿Abro el PR?" → "sí 🚀"). El gate humano no se mueve:
Jarvis revisa, sugiere y confirma, pero el "Aprobado" es de Luis, que aprueba
solo cuando todo está chequeado y confirmado. El botón de merge habilitado
deja el cliffhanger del paso siguiente (artefacto/delivery).

---

## Paso 5 — Artefacto (CI post-merge: del PR aprobado nace un artefacto firmado)

**Prompt (EN, texto de UI en ES):**

Clean flat vector-style mockup of a CI/CD pipeline run page (GitHub
Actions-like), dark theme with purple accents, page header reading
"payments-api · build #128" with a small subtitle line "Disparado por: merge
del PR · feat: API de cuotas · PAY-101" and a green "Éxito" status pill. The
main area shows a horizontal pipeline of five connected stage nodes, each a
rounded card with a green checkmark, joined left-to-right by a line, in this
exact order with this exact Spanish text: "Build ✅" → "Tests · 12 ✅" →
"Escaneo de seguridad ✅" → "Firma · cosign ✅" → "Publicación ✅".

Below the pipeline, the visual protagonist: a large artifact card with a
package icon 📦 and a subtle green glow, titled "payments-api:1.0.0", with
three small lines inside: "registry.acme.dev/payments-api" ·
"digest sha256:9f2c…" · "SBOM generado ✅ · firma verificada ✅".

At the bottom, a single chat-style notification message from
"Jarvis · OpenClaw" (small "bot" badge, friendly geometric robot avatar,
subtle green accent bar): "Artefacto publicado ✅ Es exactamente lo que el
equipo aprobó en el PR — listo para desplegar".

Modern SaaS illustration style, crisp legible UI text, generous spacing,
subtle window drop shadow, 16:9 aspect ratio, no watermark, no faces, no
photos.

**Negative / avoid:** blurry or garbled text, extra pipeline stages or fake
log spam, red failing stages, long unreadable hash strings, English
misspellings, photorealism, cluttered UI, humanoid/uncanny robot.

**Notas de uso:** el empalme directo con la escena del PR: el subtítulo
"Disparado por: merge del PR · PAY-101" convierte el botón de merge de la
escena anterior en la causa de esta imagen — aprobar el PR *es* generar el
artefacto, sin pasos manuales en medio. La idea que la imagen debe aterrizar:
el artefacto no es "un zip que alguien subió", es un **objeto verificable**
— versión, digest, SBOM y firma — que hereda la aprobación humana del PR
(la frase de Jarvis lo dice explícito: "es exactamente lo que el equipo
aprobó"). Mismo patrón "recibo" de la URL de Jira y la tarjeta de checks.
En el guion hablado: aquí está el gate de artefacto del reach map — nada
sin firma ni SBOM avanza; lo que se despliega después es *este* digest, no
"la última build". Cliffhanger: "listo para desplegar" apunta al paso
siguiente (definiciones de infra / despliegue en dev).

---

## Paso 6 — Infra (Slack: Luis pide provisionar por el Golden Path, Jarvis abre el PR de infra)

**Prompt (EN, texto de chat en ES):**

Clean flat vector-style mockup of a Slack channel window, dark aubergine/purple
Slack theme, channel name "#equipo-pagos" visible at top, minimal sidebar.
Slack-style flat messages (avatar + bold name + text, no chat bubbles) from
two human coworkers and one AI assistant named "Jarvis · OpenClaw" with
Slack's small "APP" badge, a friendly geometric robot avatar, and a subtle
green accent bar on its messages. Messages appear in this exact order with
this exact Spanish text:

1. "Luis · Tech Lead": "Jarvis, provisiona payments-api con el Golden Path
   de APIs 🛤️"
2. "Jarvis · OpenClaw" (APP): "Golden Path aplicado ✅ incluye: despliegue ·
   base de datos · observabilidad" — below this message, a small
   attachment-style card with a purple accent reading "🛤️ Golden Path ·
   api-service" with a smaller line "mantenido por el equipo de Plataforma"
3. "Jarvis · OpenClaw" (APP): "Abrí el PR con las definiciones de infra —
   nada se crea hasta que lo aprueben 🔒" — below this message, a small
   attachment-style card reading "PR #129 · infra: payments-api + base de
   datos" with a link line "github.com/acme/plataforma/pull/129"
4. "Carla · Platform": "Ese es el camino pavimentado 👏 revisando el PR"

A 👀 emoji reaction from Carla under the last Jarvis message. Modern SaaS
illustration style, crisp legible UI text, generous spacing, 16:9 aspect
ratio, no watermark, no photorealistic faces — simple friendly avatar
illustrations with varied appearance.

**Negative / avoid:** blurry or garbled text, extra lorem-ipsum messages,
chat bubbles (Slack messages are flat), YAML or code blocks in the chat,
English misspellings, photorealism, cluttered sidebar, humanoid/uncanny
robot.

**Notas de uso:** el paso donde la serie conecta con la estrategia de
Platform Engineering. Tres ideas en una escena: (1) el **Golden Path es un
producto del equipo de Plataforma** — la tarjeta "mantenido por el equipo de
Plataforma" y la entrada de Carla lo dicen sin discurso: Jarvis no inventa
infra, *consume el camino pavimentado* que la plataforma ya definió (por eso
sabe que "API" implica despliegue + base de datos + observabilidad); (2) la
tesis de la charla en miniatura: **la IA propone, GitOps dispone** — la línea
"nada se crea hasta que lo aprueben 🔒" es el gate humano explícito, y el
recibo vuelve a ser un PR verificable, no un `apply` directo; (3) es el
único paso de la serie que está en el spine del demo real de la charla — en
el guion hablado conviene decirlo: "esta escena es exactamente lo que les
voy a mostrar en vivo". Continuidad: payments-api + su base de datos vienen
de la idea de Luis en el paso 1; el artefacto "listo para desplegar" del
paso 5 es lo que estas definiciones despliegan. Cliffhanger: el merge de
este PR dispara el despliegue en dev (paso 7).

---

## Paso 7 — Dev (catálogo de servicios: Jarvis despliega en dev y valida las integraciones con los vecinos)

**Prompt (EN, texto de UI en ES):**

Clean flat vector-style mockup of an internal developer portal screen
showing a service dependency graph, dark navy/purple background matching a
modern SaaS dashboard, header at top reading "Catálogo de servicios ·
entorno: dev". The graph is the hero of the image, centered, with generous
spacing:

A large glowing central node labeled "payments-api" with a small green
"v1.0.0" tag, connected by three clearly drawn edges to three smaller
neighbor nodes: "checkout-web" (left), "fraud-service" (right), and
"notifications-service" (bottom). Each edge has a small pill-shaped label
along it, in this exact Spanish text: the edge to "checkout-web" reads
"contrato ✅", the edge to "fraud-service" reads "integración ✅", the edge
to "notifications-service" reads "webhook ✅". All three edges glow soft
green. Nodes are rounded hexagons or rounded rectangles with simple
service icons, purple outlines, no other nodes in the graph.

At the bottom of the screen, a single slim chat-style notification bar from
"Jarvis · OpenClaw" (small "bot" badge, friendly geometric robot avatar,
subtle green accent bar) with this exact Spanish text: "Desplegado en dev ✅
3 integraciones validadas · artefacto sha256:9f2c…".

Modern SaaS illustration style, crisp legible UI text, subtle glow on the
central node, 16:9 aspect ratio, no watermark, no faces, no photos.

**Negative / avoid:** blurry or garbled text, extra nodes or a dense
tangled graph, crossing edges, red failing labels, YAML or code blocks,
long unreadable hash strings, English misspellings, photorealism,
cluttered dashboard widgets, humanoid/uncanny robot.

**Notas de uso:** el segundo pago de la inversión en Platform Engineering:
el paso 6 dijo "el Golden Path es el camino pavimentado"; este dice **"el
catálogo es el mapa que el agente lee"**. Sin catálogo, "prueba las
integraciones" es una instrucción imposible — con Port/Backstage (decirlo
de palabra; la UI queda vendor-neutral a propósito, igual que en el paso
6), el grafo de dependencias es legible por máquina y Jarvis sabe *exactamente*
qué vecinos importan. Alcance honesto: solo los vecinos de primer grado —
checkout-web (consumidor), fraud-service (ya teníamos `fraude.test.ts` en
el paso 3) y notifications-service (el webhook de PAY-101) — en un entorno
dev acotado y aislado: aislamiento y mínimos privilegios aplicados también
a los entornos de prueba, no solo al runtime. Ojo al contraste para el
guion: **aquí no hay gate humano** — es deliberado; los gates están donde
el mapa los pone (2, 5, 8, 9), no en todas partes: "fíjense que aquí nadie
aprueba nada — autonomía donde es barata, gates donde es irreversible".
Continuidad: el digest `sha256:9f2c…` es el mismo del artefacto del paso 5
— lo que corre en dev es *ese* objeto aprobado, no "la última build".
Riesgo de generación: es la escena más arriesgada para un modelo de imagen
(grafo con etiquetas exactas); si las etiquetas de las aristas se degradan,
quitar primero los pills de las aristas y dejar solo los ✅; el mockup
HTML/CSS sigue siendo el plan B natural. Cliffhanger: con las integraciones
en verde, el paso siguiente es el ambiente de QA (paso 8) — y ahí vuelve
un gate humano.

---

## Paso 8 — QA (Slack: Diego pide escenarios de carga, Jarvis entrega reporte gráfico, Luis da el go-ahead)

**Prompt (EN, texto de chat en ES):**

Clean flat vector-style mockup of a Slack channel window, dark
aubergine/purple Slack theme, channel name "#equipo-pagos" visible at top,
minimal sidebar. Slack-style flat messages (avatar + bold name + text, no
chat bubbles) from two human coworkers with clearly distinct flat vector
avatars — "Diego · QA" has short dark curly hair, round glasses and a teal
shirt; "Luis · Tech Lead" has a short beard, brown swept-back hair and a
purple hoodie — and one AI assistant named "Jarvis · OpenClaw" with
Slack's small "APP" badge, a friendly geometric robot avatar, and a subtle
green accent bar on its messages. Messages appear in this exact order with
this exact Spanish text:

1. "Diego · QA": "Jarvis, diseña escenarios de carga para payments-api en
   QA 🧪"
2. "Jarvis · OpenClaw" (APP): "3 escenarios listos ✅ pico de tráfico ·
   carga sostenida · ráfaga de webhooks"
3. "Jarvis · OpenClaw" (APP): "Pruebas completadas ✅ aquí el reporte:" —
   below this message, an attachment-style report card with a purple
   accent, title "📊 Reporte de carga · payments-api", containing a small
   simple line chart with a smooth flat green line over a subtle grid, and
   three short metric lines: "p95 · 180 ms ✅", "errores · 0.02% ✅",
   "500 req/s sostenidos ✅"
4. "Luis · Tech Lead": "Números sólidos 💪 QA aprobado — adelante 🚀"

A ✅ emoji reaction from Diego under the report message. Modern SaaS
illustration style, crisp legible UI text, generous spacing, 16:9 aspect
ratio, no watermark, no photorealistic faces — simple friendly avatar
illustrations with varied appearance.

**Negative / avoid:** blurry or garbled text, extra lorem-ipsum messages,
chat bubbles (Slack messages are flat), complex chart with many series or
axis labels, red spiking lines, YAML or code blocks, English misspellings,
photorealism, cluttered sidebar, humanoid/uncanny robot.

**Notas de uso:** el gate humano **vuelve** después del paso autónomo — y
eso es lo primero que decir en el guion: paso 7 no pidió permiso, paso 8
sí, porque el mapa pone gate aquí. Tres ideas en la escena: (1) Jarvis no
solo *ejecuta* pruebas, las **diseña** — Diego pide escenarios de
requisitos no funcionales y Jarvis propone tres (la "ráfaga de webhooks"
es continuidad directa con PAY-101); el QA sube de nivel: de escribir
scripts de carga a dirigir la estrategia de calidad; (2) el recibo esta
vez es **gráfico** — el patrón de la serie (URL de Jira, tarjeta de
checks, digest del artefacto) evoluciona a un reporte con datos: p95,
errores, throughput; (3) **el gate decide sobre evidencia, no sobre
confianza** — Luis no aprueba porque "Jarvis dijo que está bien", aprueba
mirando números concretos: el go-ahead es informado, y eso es lo que hace
al gate significativo y no un ritual. Riesgo de generación: la mini-gráfica
dentro de la tarjeta es lo más frágil; si se degrada, simplificarla a una
sparkline sin grid, y si sigue fallando, quitar la gráfica y dejar solo las
tres métricas ✅. Cliffhanger: el go-ahead de Luis habilita el paso 9 —
Software Delivery, el último gate antes de producción.

---

## Paso 9 — Software Delivery (Slack: canary al 10% en producción, Jarvis reporta un hallazgo, cualquiera pregunta, Luis promueve)

**Prompt (EN, texto de chat en ES):**

> Clean flat vector-style mockup of a Slack channel window, dark
> aubergine/purple Slack theme, channel name "#equipo-pagos" visible at
> top, minimal sidebar. Slack-style flat messages (avatar + bold name +
> text, no chat bubbles) from two human coworkers with clearly distinct
> flat vector avatars — "Ana · PO" has long dark straight hair and a coral
> blazer; "Luis · Tech Lead" has a short beard, brown swept-back hair and
> a purple hoodie — and one AI assistant named "Jarvis · OpenClaw" with
> Slack's small "APP" badge, a friendly geometric robot avatar, and a
> subtle green accent bar on its messages. Messages appear in this exact
> order with this exact Spanish text:
>
> 1. "Jarvis · OpenClaw" (APP): "Canary desplegado en producción 🐤
>    observando métricas en vivo" — below this message, an
>    attachment-style status card with a green accent, title "🐤 Canary ·
>    payments-api v1.0.0", a single horizontal split bar that is 90%
>    purple and 10% green, labeled "10% canary · 90% estable", and one
>    metric line: "errores · 0.00% ✅"
> 2. "Jarvis · OpenClaw" (APP), this message with a soft amber/yellow
>    accent bar and a small ⚠️ icon: "⚠️ Hallazgo: p95 +40 ms en pagos en
>    cuotas — dentro del umbral, sigo observando"
> 3. "Ana · PO": "¿Eso afecta a los clientes? 🤔"
> 4. "Jarvis · OpenClaw" (APP): "No — 0 errores, solo respuestas un poco
>    más lentas en cuotas largas ✅"
> 5. "Luis · Tech Lead": "Gracias por vigilarlo 🙌 promuévelo al 100% 🚀"
>
> Modern SaaS illustration style, crisp legible UI text, generous spacing,
> 16:9 aspect ratio, no watermark, no photorealistic faces — simple
> friendly avatar illustrations with varied appearance.

**Negative / avoid:** blurry or garbled text, extra lorem-ipsum messages,
chat bubbles (Slack messages are flat), large red error banners, alarm or
siren imagery, complex monitoring dashboard with many charts, YAML or code
blocks, English misspellings, photorealism, cluttered sidebar,
humanoid/uncanny robot.

**Notas de uso:** este es el último gate antes del 100% — y la escena lo
cuenta con cuatro ideas: (1) **el despliegue es progresivo, no un
salto** — el canary recibe solo el 10% del tráfico; la barra 90/10 es el
héroe visual de la tarjeta y lo único que hay que leer; (2) **primer ⚠️
de toda la serie, y es deliberado** — hasta aquí todos los recibos eran
✅; un demo donde todo sale perfecto no se cree. Jarvis reporta el
hallazgo sin drama ("dentro del umbral, sigo observando") y eso es lo que
hace creíble la promesa de "notifica cualquier hallazgo". El hallazgo
además es continuidad narrativa: los +40 ms caen justo en *cuotas*, la
feature de PAY-101 que este release lleva a producción; (3)
**observabilidad democratizada** — quien pregunta no es un ingeniero, es
Ana, la PO, y pregunta en términos de negocio ("¿afecta a los
clientes?"); Jarvis traduce la telemetría a lenguaje humano. Ese es el
punto de "cualquiera puede pedir detalles": el grupo de chat convierte el
monitoreo en una conversación abierta, no en un dashboard que solo tres
personas saben leer; (4) **Jarvis observa y reporta; el humano
promueve** — el gate del paso 9 es la decisión de Luis de ir al 100%,
informada por la evidencia del canary, igual que el go-ahead del paso 8.
Continuidad: "payments-api v1.0.0" es el mismo artefacto de los pasos
5–8. Riesgo de generación: la barra 90/10 con su etiqueta es lo más
frágil; si se degrada, quitar la barra y dejar solo el texto "10% canary
· 90% estable" en la tarjeta; fallback final, mockup HTML/CSS. Cuidar que
el ⚠️ salga ámbar y discreto, no como alarma roja. Cliffhanger: al
promover al 100%, la pregunta obvia es "¿y ahora quién vigila?" — Jarvis
se queda: paso 10, producción y AIOps.

---

## Paso 10 — Producción / AIOps (Slack: Jarvis detecta la anomalía sin que nadie pregunte, propone mitigar, Luis aprueba, el ciclo se cierra con PAY-102)

**Prompt (EN, texto de chat en ES):**

> Clean flat vector-style mockup of a Slack channel window, dark
> aubergine/purple Slack theme, channel name "#equipo-pagos" visible at
> top, minimal sidebar. Slack-style flat messages (avatar + bold name +
> text, no chat bubbles) from one human coworker — "Luis · Tech Lead" has
> a short beard, brown swept-back hair and a purple hoodie — and one AI
> assistant named "Jarvis · OpenClaw" with Slack's small "APP" badge and
> a friendly geometric robot avatar. Messages appear in this exact order
> with this exact Spanish text:
>
> 1. "Jarvis · OpenClaw" (APP), with a soft amber/yellow accent bar and a
>    small ⚠️ icon: "⚠️ Anomalía en producción: p95 de cuotas superó el
>    umbral — pico de tráfico de quincena"
> 2. "Jarvis · OpenClaw" (APP), also with the amber accent bar: "Analicé
>    el pico — propongo mitigar ya:" — below this message, an
>    attachment-style card with an amber accent, title "🔎 Diagnóstico ·
>    payments-api", containing two short lines: "causa · consultas de
>    cuotas bajo carga real" and "propuesta · escalar ×2 + issue para el
>    fix de fondo"
> 3. "Luis · Tech Lead": "Escala ya ✅"
> 4. "Jarvis · OpenClaw" (APP), this message with a green accent bar:
>    "Escalado ✅ p95 de vuelta a 190 ms · creé PAY-102 para el fix de
>    fondo 🔁"
>
> Modern SaaS illustration style, crisp legible UI text, generous spacing,
> 16:9 aspect ratio, no watermark, no photorealistic faces — simple
> friendly avatar illustrations with varied appearance.

**Negative / avoid:** blurry or garbled text, extra lorem-ipsum messages,
chat bubbles (Slack messages are flat), large red error banners, alarm or
siren imagery, fire or explosion icons, complex monitoring dashboard with
charts, YAML or code blocks, English misspellings, photorealism, cluttered
sidebar, humanoid/uncanny robot.

**Notas de uso:** el cierre de la serie, y la única escena donde **Jarvis
habla primero** — en los nueve pasos anteriores siempre inicia un humano;
aquí nadie preguntó nada, y ese solo detalle *es* AIOps sin decir la
palabra. Cuatro ideas para el guion: (1) **el ⚠️ del paso 9 paga** — los
+40 ms "dentro del umbral" al 10% cruzan el umbral al 100% con el pico de
quincena (guiño LATAM: los pagos se disparan en quincena). No es que los
gates fallaran: las pruebas validan funcionalidad, pero el tráfico real de
producción es lo único que no se puede simular del todo — *por eso*
observabilidad es el tercer principio; (2) **mitigación ahora, fix por el
pipeline** — Jarvis propone escalar ×2 y Luis aprueba con dos palabras: el
gate basado en evidencia sigue en pie incluso bajo presión de incidente.
Nada de hotfix vaquero ni agente auto-remediando sin supervisión: hasta en
el incidente, la IA propone y el humano dispone; (3) **el ciclo se
cierra** — PAY-102 es un issue nuevo de Jira, es decir, el paso 1–2 otra
vez. La serie termina mordiéndose la cola: *el SDLC no es una línea, es un
ciclo — y ahora tiene un guardián que nunca duerme* (línea de cierre de la
charla); (4) el **arco emocional en una sola pantalla**: ámbar → decisión
→ verde, minutos y no horas, contra la versión tradicional de esta
historia (cliente que se queja, war room, 2 a. m.). Continuidad: cuotas /
PAY-101 → PAY-102, "escalado" del mismo payments-api de toda la serie.
Riesgo de generación: los dos acentos de color distintos (ámbar en 1–2,
verde en 4) son lo más frágil; si se degrada, dejar todos los mensajes de
Jarvis con su acento verde estándar y confiar en el ⚠️ y los ✅ del texto;
si la tarjeta de diagnóstico se rompe, quitar la tarjeta y pasar la
propuesta a texto plano del mensaje 2; fallback final, mockup HTML/CSS.
Con esto la serie de 10 pasos queda completa.
