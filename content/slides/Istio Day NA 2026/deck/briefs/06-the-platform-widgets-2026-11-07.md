# Encargo · lámina 5 en pantalla = `deck/slides/06-the-platform.html` (clase `.p06`) · 7 Nov 2026

Raíz: `Istio Day/` (deck Istio Day NA 2026 · v2, 1280×720, inglés). Salida: `v2.html` (la ensambla el manager; tú NO la tocas).
Brief visual: `deck/design-brief.md` (léelo entero antes de empezar; §4 anatomía del fragmento, §5 componentes, §6 SVG, §7.2 hover/pick, §10 herramientas).
Herramientas (desde `Istio Day/`): `node deck/tools/render.mjs --slide deck/slides/06-the-platform.html --step all --scale 0.5` (PNG + auditoría) · `--audit-only` primero.
El fragmento actual ya está aprobado y en vivo: **conserva todo lo que no se nombra aquí** (pasos 0–4, textos, logos, notas habladas). Copia de seguridad: `deck/removed/06-the-platform.before-widgets-2026-11-07.html`.

## Encargo del usuario (literal, traducido)
1. «Como usamos Argo Events, puede haber varias fuentes desde las que la gente interactúa con la plataforma. Añade **Backstage** y **Claude Code** como opciones [junto a Slack]. Cada opción debe ser clicable y abrir una pestaña con un ejemplo de interacción dentro de esa opción. Parecido a lo hecho en `InnerSource Summit 2026/presentation.html`, lámina 8.»
2. «Extender el alcance de la lámina haciendo clicables los objetos de la plataforma agéntica. Al hacer clic en **istiod** se abre una pestaña cerrable con la configuración `AuthorizationPolicy` que impone mTLS. Lo mismo con la config L7 de **agentgateway** y con **kagent / kmcp**.» Añadido después: «si no istiod, entonces **ztunnel** para L4» → istiod Y la banda ztunnel abren la MISMA pestaña L4.

## Modelo a imitar (léelo: es el patrón exacto, portado al vocabulario de este deck)
`InnerSource Summit 2026/deck/slides/08-gitops-heart.html` — bloque CSS «click widgets» y los cuatro `<div class="wg …" data-ui>` al final del `.fig`:
- `data-pick="x"` en la pieza clicable → el shell pone `data-show="x"` al pasar el ratón y `data-pin="x"` al hacer clic (o tecla n = n-ésimo `[data-pick]` de la lámina, en orden DOM). Clic de nuevo / misma tecla / botón × (un `<button class="x" data-pick="x">`) → se cierra. **Sin script** (prohibido en fragmentos): todo es CSS `.p06[data-pin="x"] .wg-x { display:flex }`.
- `data-ui` en la raíz de cada ventana: el shell de este deck YA exime `[data-ui]` (y `button, input, select, textarea, label, [contenteditable]`) de avanzar la lámina al hacer clic (`deck/shell.html`, hecho hoy por el manager).
- Las ventanas viven DENTRO de `.map` (position: relative, 1184×540, 1 unidad = 1 px) como `position:absolute`, `display:none` salvo con su `data-pin`; entran con `@keyframes p06-wg` (nombre con prefijo `p06-`, obligatorio). Ocultas en `?print=1` (data-pin nunca se fija) y en la auditoría `?check=1`.
- Ningún color hex/rgb: sólo tokens del shell (`--ink`, `--white`, `--blue`, `--blue-deep`, `--blue-tint`, `--blue-line`, `--grey`, `--grey-line`, `--grey-tint`, `--ok`, `--ok-tint`, `--bad`, `--mark`, `--id-h`, `--id-w`, `--id-p`). Código sobre negro como la lámina 6 (Reach): `pre.code { background: var(--ink); color: var(--white) }`, claves `.k` en `--blue`, comentarios `.c` en `--grey-line`, `.hl` con `--mark` y texto `--ink`.

## A · Tres puertas de entrada (columna izquierda, grupo `data-step="3"`)
Hoy: Slack (0,40 · 170×74) → rótulo «Istio ingress gateway → Argo Events» (y 153/170) → Argo Workflow (0,198 · 170×104) → Session-Broker. Nuevo: **tres puertas apiladas** en x 0–170, encima del Workflow: **Slack · Backstage · Claude Code**, en ese orden, cada una `rect.box.g` (~44–46 px de alto) con su logo (`<img class="tl">`, como los demás logos de la lámina) + nombre (`.ttl.g`) y, si cabe, una sub-línea `.txt` (p. ej. *a thread* · *a scaffolder form* · *a terminal*). Si no caben las tres con sub-línea, sólo el nombre: el ejemplo vive en la ventana.
- Las tres convergen en UN bus vertical hasta el rótulo «Istio ingress gateway → Argo Events» (consérvalo, dos líneas, 13.5 px) y de ahí al Workflow. Puedes acortar el Workflow a 80 px de alto manteniendo su centro en y = 250 (el cable `M170 250 H302` y el centro de agentgateway están en 250: NO los muevas). Recalcula los segmentos grises `M85 … V…` del paso 3 y la guía invisible del paso 4 (`style="stroke: none" d="M85 114 V198" data-to="f06-workflow"`: debe ir del fondo de la puerta Slack al tope del Workflow).
- Honestidad (CLAUDE.md §5/§7): en el repo sólo existe el EventSource de Slack; Backstage y Claude Code son escenario → dibújalas con `rect.box.g dash` (misma convención que Outlook/Confluence en esta lámina) y dilo en la nota `warn`. Logos: `assets/logos/slack.svg` (ya), `assets/logos/backstage.svg` (nuevo, ya copiado), Claude Code = `assets/logos/claude.svg` (ya). Cada logo con el `data-step="3" data-effect="fade"` y un `data-delay` escalonado como los actuales; `.tl` siguen `pointer-events: none` (el clic cae en la pieza SVG).
- `data-pick="slack"` / `"backstage"` / `"claude"` en el `g.piece` de cada puerta (ids `f06-slack`, `f06-backstage`, `f06-claude`). Hover (`.p06[data-show="slack"] #f06-slack > rect`…): borde `--blue-deep` a 3 px, `cursor: pointer` lo pone el shell. Con la ventana abierta (`data-pin`) la puerta sigue visible y resaltada igual.
- Actualiza el `aria-label` del SVG (tres puertas).

## B · Objetos clicables de la plataforma (piezas que YA existen)
| pieza | `data-pick` | nota |
|---|---|---|
| `#f06-istiod` | `l4` | |
| `#f06-ztunnel` | `l4` | la MISMA ventana que istiod (la política se escribe una vez, istiod la empuja, ztunnel la impone) |
| `#f06-agw` | `l7` | |
| `#f06-kagent` | `kagent` | las filas `#f06-pa` (platform-agent) y la fila general-classifier/github-reader son piezas aparte dibujadas encima: pon `pointer-events: none` a `#f06-pa` para que el clic llegue al grupo kagent |
| `#f06-kmcp` | `kmcp` | ídem con `#f06-gi` (github-issues) |
Hover: el `rect` principal de la pieza con borde `--blue-deep` 3 px (en agentgateway, que es `.box.k` azul oscuro, usa un borde `--white` 2 px o un `filter: brightness(1.12)`); los chips L4/L7 no cambian.

## C · Las siete ventanas (`.wg`), contenido LITERAL (no inventes otro; puedes acortar líneas de YAML con `…` si no caben)
Geometría: ancho 560–600 px, alto ≤ 470 px, siempre dentro de `.map` (0–1184 × 0–540); la pieza clicada queda VISIBLE (no la tapes): ventanas de istiod/ztunnel/agentgateway y de las tres puertas → sobre el lado derecho (x ≥ ~584); ventanas de kagent/kmcp → sobre el lado izquierdo (x ≤ ~600). Barra de título 32 px con título + `×` (`<button class="x" data-pick="…" aria-label="close">×</button>`). Texto ≥ 12.5 px (código 12.6 px como `pre.code`). Debajo del código, un pie de 1–2 líneas (`.cap`).

**l4** · barra: `L4 · Istio AuthorizationPolicy` · chip: `authored once · pushed by istiod · enforced by ztunnel` · tag `DESIGN` (`.tag`) con texto `not in the repo yet` (CLAUDE.md §3: ninguna AuthorizationPolicy/PeerAuthentication escrita aún). Código (YAML, el AuthorizationPolicy es el MISMO que la lámina 6 «Reach», verbatim):
```
apiVersion: security.istio.io/v1
kind: PeerAuthentication
metadata: { name: default, namespace: kagent }
spec:
  mtls:
    mode: STRICT                 # ztunnel: HBONE mTLS on every hop, no sidecars
---
apiVersion: security.istio.io/v1
kind: AuthorizationPolicy
metadata: { name: mcp-catalog-callers, namespace: kagent }
spec:
  selector:
    matchLabels:
      gateway.networking.k8s.io/gateway-name: agentic-mcp-gw
  action: ALLOW
  rules:
    - from:
        - source:
            principals: ["cluster.local/ns/kagent/sa/platform-agent"]   # .hl
```
Pie: *which workload may even open a connection to the tool catalog · the toolless triage agent is not on the list · identity = the SPIFFE cert istiod issued, mTLS = ztunnel.*

**l7** · barra: `L7 · agentgateway waypoint — AgentgatewayPolicy on the /issues route` · chip `proven · dry-run 25–26 Jun 2026`. Código (compactado de `EnterpriseClaw/gitops/agentic/mcp-gateway/policies.yaml`; el host del issuer se escribe genérico `auth.<tenant>`, como ya hace el deck):
```
apiVersion: agentgateway.dev/v1alpha1
kind: AgentgatewayPolicy
metadata: { name: github-issues-jwt, namespace: kagent }
spec:
  targetRefs:
    - { kind: HTTPRoute, name: github-issues-route }     # /issues → github-issues-backend
  traffic:
    jwtAuthentication:
      mode: Strict                 # 401 tokenless / forged; jwt.* exposed to CEL
      providers:
        - issuer: https://auth.<tenant>/realms/enterpriseclaw
          audiences: ["issue-tracker"]
          jwks: { remote: … keycloak.keycloak.svc …/openid-connect/certs }
    authorization:
      action: Allow
      policy:
        matchExpressions:
          - 'has(jwt.resource_access) && "issue-tracker" in jwt.resource_access
             && "issue:create" in jwt.resource_access["issue-tracker"].roles'   # .hl
```
Pie: *the JWT is validated — and consumed — here: which human may invoke which tool · a 403 never reaches the MCP · the model is not consulted.*

**kagent** · barra: `kagent · Agent CRD — platform-agent` · chip `live`. Código (compactado de `gitops/agentic/agents/platform-agent/agent.yaml`):
```
apiVersion: kagent.dev/v1alpha2
kind: Agent
metadata: { name: platform-agent, namespace: kagent }
spec:
  type: Declarative
  declarative:
    modelConfig: bedrock-claude-haiku      # Claude on Bedrock, through agentgateway
    systemMessage: |
      … Authorization is NOT your responsibility: the mesh enforces it.
      If a tool call is rejected (403), do not retry — report it. …
    tools:
      - type: McpServer
        mcpServer:
          kind: RemoteMCPServer
          name: github-issues                # → agentic-mcp-gw:8080/issues (the waypoint, never the MCP Service)
          toolNames: ["issue_write", "issue_read", "list_issues", "search_issues"]
          allowedHeaders: ["Authorization"]  # forward the user bearer to the MCP call   # .hl
```
Pie: *Agent CRD → Deployment → its own SPIFFE ID · tools are reached only through the waypoint · the bearer rides along.*

**kmcp** · barra: `kmcp · MCPServer CRD — github-issues` · chip `live`. Código (compactado de `gitops/agentic/mcps/github-issues.yaml` + `mcp-gateway/remotemcpservers.yaml`):
```
apiVersion: kagent.dev/v1alpha1
kind: MCPServer
metadata: { name: github-issues, namespace: kagent }
spec:
  transportType: stdio                     # kmcp wraps it as StreamableHTTP on :3000/mcp
  deployment:
    image: ghcr.io/github/github-mcp-server
    cmd: ./github-mcp-server
    args: ["stdio"]
    port: 3000
    env:
      GITHUB_TOOLSETS: "issues"            # only issue tools live here: reaching it == the capability   # .hl
    secretRefs: [{ name: github-creds }]
    sidecars:
      - name: gh-token-proxy               # swaps in the GitHub App token per request — today the author is the App
---
kind: RemoteMCPServer · name: github-issues
url: http://agentic-mcp-gw.kagent.svc:8080/issues    # the agent sees the waypoint, not the server
```
Pie: *today the MCP speaks to GitHub as an App · the human comes only as far as the waypoint → slide 7 translates it.*

**slack** · ventana clara (fondo `--white`, barra `--blue-tint`): barra `Slack · #platform-requests`. Cuerpo: un hilo con dos mensajes (avatar = círculo con inicial, nombre en negrita, hora en `--grey`):
- **alice** · 9:41 — `@EnterpriseClaw open an issue in platform/catalog: checkout needs a dev Postgres before Friday`
- **EnterpriseClaw** `APP` · 9:41 — `✔ Opened platform/catalog#128 · "Dev Postgres for checkout" · requested by alice · run wf-7f3a` (el enlace en `--blue-deep`)
Pie: *the Slack EventSource → Sensor → one Workflow run per message · live today.*

**backstage** · ventana clara: barra con el logo Backstage + `Backstage · Create · Request a platform change`. Cuerpo: formulario de scaffolder (etiquetas `.lab`, campos `<input>` editables sin script, valores: Service `checkout` · Change `Managed database` · Engine `PostgreSQL 16` · Environment `dev` · Owner `team-payments`), botón `Create` (estático, `.tag`), y una barra de resultado: `→ webhook → Argo Events · run wf-7f3b · PR #129 opened · awaiting review`.
Pie: *a scaffolder action posts to an Argo Events webhook EventSource · scenario: not in the repo yet.*

**claude** · consola oscura (`--ink`, mono): barra `claude — ~/checkout`. Líneas (cada una `.l` con `--i` para entrar en secuencia, como el modelo):
```
> Ask the platform for a dev Postgres for checkout and file the issue
⏺ enterpriseclaw · request(kind: managed-database, engine: postgresql-16, env: dev)      ← an MCP tool
  ⎿  accepted by Argo Events · run wf-7f3c · you are alice (Keycloak)
⏺ Opened platform/catalog#129 · awaiting review
>
```
Pie: *the same door from a terminal: Claude Code calls the platform's MCP tool, the request enters through Argo Events · scenario.*

## D · Notas (`<aside class="notes">`)
Conserva las palabras habladas. Añade al final (antes del `warn`) un párrafo `<p>` «Hover / click (7 Nov 2026): …» con el mapa de teclas en orden DOM (1 istiod · 2 ztunnel · 3 kagent · 4 kmcp · 5 agentgateway · 6 Slack · 7 Backstage · 8 Claude Code; × o la misma tecla cierra; los clics dentro de una ventana no avanzan). Amplía el `warn`: puertas Backstage/Claude Code = escenario (ningún EventSource en el repo); ventana L4 = DESIGN (sin AuthorizationPolicy/PeerAuthentication en el repo; verificar la etiqueta del selector); L7 / kagent / kmcp = reales (compactados: policies.yaml, agent.yaml, github-issues.yaml); los ejemplos (#128/#129, wf-7f3a…, team-payments) son ilustrativos.

## E · Comprobación y entrega
1. `render.mjs --slide … --step all --scale 0.5` → `AUDIT OK` en los 5 estados (ninguna ventana abierta: el estado final no cambia).
2. Para VER cada ventana abierta sin script: copia el fragmento a `deck/out/draft-06-widgets/06-the-platform.html` con `data-pin="l4"` (etc.) añadido a mano en la `<section …>` y renderízalo con `--step all --scale 0.5` (en un render de una sola lámina el shell conserva el `data-pin` inicial). Una captura por ventana (7) + auditoría de cada una (así se comprueban los ≥ 12.5 px y que nada salga de la zona segura). Borra el `data-pin` del fragmento real.
3. Fragmento: una sola `<style>`, todos los selectores bajo `.p06`, `@keyframes p06-…`, sin hex/rgb, sin `<script>`, sin `on*=`, sin `<image>`/`<foreignObject>`.
4. Informe con el formato del skill (lámina · pasos · AUDIT · png · desviaciones · dudas), ≤ 20 líneas.
