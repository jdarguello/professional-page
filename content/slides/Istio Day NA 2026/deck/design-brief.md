# Contrato de diseño · Istio Day NA 2026 · `v2.html`

Lo leen todos los agentes antes de tocar una lámina o una figura. Es la única fuente de reglas visuales y de movimiento. **`deck/roadmap.md` (una ficha por lámina) decide el contenido; `slides.md` es el guion y el contrato con el público; `CLAUDE.md` es el brief de la charla; este documento decide la forma.** `presentation.html` es el deck actual (v1, 10 láminas): referencia de lo que existe y de lo que funcionó, no de la forma final (`deck/out/current/contact.png` y `sNN.png`).

## 0. Qué es este deck
- **Lightning talk de 5 minutos** en el Cloud Native Theater (expo floor, pantalla grande, red compartida): *Translating Mesh Identity into MCP Impersonation: Governing AI Agent Identities with Istio*. Público con fluidez en Istio (ambient, ztunnel, waypoint, `AuthorizationPolicy`, SPIFFE: no se explican). Argo, Crossplane, Keycloak y el trío kagent son *el cómo*, una etiqueta cada uno.
- **10 láminas, mismo orden y mismo guion hablado que `slides.md`** (0 Cover · 0b Who am I · 0c Problem part one · 1 Problem part two · 1b The fix · 2 Platform · 3 Two identities · 4 Reach · 5 Translation · 6 Proof + takeaways). Ninguna lámina nueva; ningún contenido nuevo; las notas de honestidad de cada § se conservan en las notas.
- **Objetivo de v2:** la misma historia con una experiencia *fluida y dinámica*: cada lámina coreografiada en el orden en que se habla; el movimiento explica una relación o un cambio de foco, nunca decora. Idioma del deck: **inglés** (nombres técnicos como en el `CLAUDE.md` raíz §5).

- **2026-10-23 (decisión del usuario):** el deck pasa a **8 láminas**: retiradas 05 y 07, y la 10 sustituida por un cierre de un solo mensaje (*The model is not the security boundary. The mesh is.*) sobre el lienzo `gradient` con el layout `title-slide` (contraportada de la 01: tercera lámina `gradient`, excepción a «portada y who-am-I» en §1). Los prefijos `NN` y las clases `pNN` **no se renumeran** (03, 04, 06, 08, 09, 10); el número que ve el público es la posición en el deck. Fragmentos retirados en `deck/removed/`. Las referencias por NN en este documento, en `deck/roadmap.md` y en `deck/status.md` siguen siendo por prefijo.
- **2026-11-07 (petición del usuario):** la lámina de cierre (`10-conclusion.html`, posición 8) añade abajo a la derecha el **QR del LinkedIn del ponente** (`https://www.linkedin.com/in/jdarp/`; figura `deck/figures/10-conclusion-linkedin-qr.svg`, versión 3 · EC M · 29 × 29 módulos, un solo `<path fill="currentColor">`, generada con segno y verificada decodificando el PNG renderizado) dentro de una tarjeta blanca que hace de zona de silencio (174 px + 24 px de margen), con nombre y URL a su izquierda; entra con el paso 1 (`fade` 400) para estar en pantalla al decir *The mesh is*. Sigue siendo un cierre de un solo mensaje: el QR ocupa el lugar que en la portada tiene la línea del ponente.

## 1. Lienzo y zona segura
- Escenario **1280 × 720 px** (la plantilla del comité, `template.html`), escalado al viewport. Fuente **Arial** en todo (`var(--font)`; monoespaciada `var(--mono)`).
- Dos lienzos de la plantilla, y sólo dos: **`slide gradient`** (fondo blanco → azul abajo; portada y who-am-I) y **`slide content`** (página blanca + barra superior de 98 px con degradado + logo del evento arriba a la derecha + número de lámina abajo a la derecha; **el shell inyecta la barra, el logo y el número**, el fragmento no los escribe). El número (`.sno`, añadido 2026-10-23) es el campo ‹#› de la plantilla del comité: 14 px, `--grey`, alineado al borde derecho del `.body` (x = 1232) en la franja bajo y = 702, con la posición en el deck (3–10; la portada y who-am-I no lo llevan, como las *title layouts* de la plantilla). Lo ve el público; `#counter` sigue siendo del presentador.
- Caja de contenido en `content`: `.body` en x 48–1232, y 118–702 (1184 × 584). El `h2` vive en la barra (ver §3) y no debe pasar de x = 1080 (ahí empieza el logo).
- Límites que mide `render.mjs` (`?check=1`): en `content`, nada por encima de y = 100 (salvo barra y h2), por debajo de **y = 706** (salvo el número de lámina), a la izquierda de x = 44 ni a la derecha de x = 1236; en `gradient`, dentro de 0–1280 × 0–720 (el logo de la portada puede asomar por arriba; se excluye). Texto mínimo proyectable **12.5 px efectivos** (en SVG, tras el escalado del viewBox): la auditoría lo lista como `SMALL` y el estado falla.

## 2. Tokens (viven en `shell.html`; **no se añaden colores**)
| Token | Valor | Uso |
|---|---|---|
| `--blue` · `--blue-a` · `--blue-flat` | #66A9E2 · rgba(.765) · #8ABDE9 | el azul de la plantilla: degradados, ztunnel (`.zt`) |
| `--blue-deep` | #2F6FA8 | **acento**: kicker del h2, cables, gateway, etiquetas `.lab`, identidad humana |
| `--blue-tint` · `--blue-line` · `--mesh-bg` · `--design-bg` | #EAF3FB · #9CC7EC · #F1F7FC · #FBFDFF | fondos y bordes azules; la caja de la malla; el fondo de lo que es *design* |
| `--ink` · `--ink-soft` · `--white` | #000 · #262626 · #fff | texto |
| `--grey` · `--grey-dark` · `--grey-tint` · `--grey-line` | #767676 · #444 · #F3F3F3 · #C9C9C9 | *el cómo* (plumbing), contexto, identidad de workload |
| `--ok` · `--ok-tint` | #2E8B57 · #EAF5EE | 200 · permitido · *author = the human* |
| `--bad` · `--bad-tint` · `--bad-pill` | #C0504A · #FBF1F0 · #F8DCDA | 4xx · denegado · bot · red flags |
| `--mark` | #FFF2B3 | resaltador sobre código (`.hl`) |
| `--id-w` · `--id-h` · `--id-p` | #555 · #2F6FA8 · #2E8B57 | los tres carriles de identidad: workload (SPIFFE) · humana (JWT) · credencial de plataforma |

Regla de color: **azul** señala la idea y la malla; **gris** señala el *cómo* y lo que no es el titular; **verde/rojo** sólo para resultados (allow/deny, human/bot, real/red flag). Nunca más de un acento por lámina además de verde/rojo. En los fragmentos **está prohibido cualquier hex, `rgb()` o `hsl()`**: sólo `var(--token)` (también en atributos SVG: `fill="var(--blue-deep)"` funciona). Lo valida `assemble.mjs`.

**Excepción acotada (2026-11-07, lámina 5):** las ventanas de las tres puertas (Slack · Backstage · Claude Code) imitan la interfaz real de cada producto para que el público la reconozca, con tokens de marca en el shell (`--slack-*`, `--bs-*`, `--cc-*`, valores de la UI de cada marca). Sólo se usan dentro de `.p06 .wg-slack / .wg-bs / .wg-bs2 / .wg-cc`; fuera de esas ventanas sigue la regla de arriba. La regla sin hex en fragmentos se mantiene: los tokens viven en `shell.html`.

## 3. Escala tipográfica
| Elemento | Tamaño | Notas |
|---|---|---|
| `h2` (content) | 36 / 0.95, 700 | **kicker + afirmación**: `<span class="k">Reach:</span><span class="t">which agent, which tool, for which human</span>`; `.t` 28 / 600, una sola línea; borde derecho ≤ 1080 |
| `h1` (portada) | 64 / 1.12 · `small` 32 azul | layout `title-slide` del shell |
| `.body` | 20 / 1.25 | base |
| `.tagline` | 23 / 1.3, 700 | la frase-tesis bajo un diagrama; `b`/`i` en azul |
| `.cap` · `.sub` | 15 · 17 | precisión bajo una figura · subtítulo gris |
| `.hdr` · `.lab` | 12.5 mayúsculas, gris 700 | rótulos de bloque (`.b` en azul) |
| `.chip` · `.tag` · `.badge` | 12.5 · 12.5 · 12.5 | chips de sección, etiquetas DESIGN/TODAY, insignias de identidad |
| `pre.code` | 12.6 / 1.3 mono | YAML/CEL; `.k` claves azules, `.hl` resaltado, `.c` comentario |
| `table.tbl` | 18 (th 14.5) | resultados; `td.ok` / `td.bad` |
| `.tile .a` · `.tile .q` | 21 · 15.5 | la tríada *who acted / for whom / on what* |
| `svg.dia .ttl` / `.txt` / `.lab` / `.edge-lab` / `.big` | 17 / 13.5 / 12.5 / 14 / 25 | en unidades del viewBox, con W igual al ancho real en px |

Mínimo proyectable: 12.5 px efectivos. Nada por debajo, tampoco en SVG tras el escalado. En un teatro de expo, lo que importa se lee a 20 px o más.

## 4. Anatomía del fragmento
```html
<!-- ══════════════ 07 · TWO IDENTITIES ══════════════ -->
<section class="slide content p07" data-title="Two identities on every request" data-time="50 s">
  <style>
    /* todas las reglas con el prefijo .p07 (y @keyframes p07-…); sólo tokens var(--…) */
    .p07 .wire { … }
  </style>
  <h2><span class="k">Identities:</span><span class="t">two identities on every request</span></h2>
  <div class="body">
    … componentes de §5 y figuras de §6; lo que entra en el paso n lleva data-step="n" y, si procede, data-effect …
  </div>
  <aside class="notes">
    <p><span class="t">50 s · Two identities on every request.</span></p>
    <p>Spoken words, verbatim from slides.md §3 … <em>(→ reveals the L7 layer)</em></p>
    <p class="warn">⚠ Honesty notes from slides.md §3 (what is real, what is design, what to verify).</p>
  </aside>
</section>
```
- La sección lleva **la clase `pNN`** igual al prefijo del archivo (`07-two-identities.html` → `p07`), `data-title` (corto; alimenta contador y notas) y `data-time` (el tiempo de `slides.md`). Portada: `class="slide gradient title-slide p01"`; who-am-I: `class="slide gradient speaker p02"`; el resto `slide content pNN`.
- **Un `<style>` como máximo**, dentro de la sección, y **cada selector empieza por `.pNN`** (`@keyframes` se llaman `pNN-nombre`). Prohibido: `<script>`, `<link>`, manejadores `on*=`, `src`/`url()` externos, fuentes nuevas, hex / rgb / hsl, `<image>` y `<foreignObject>` en SVG. Las imágenes van como `<img>` desde `assets/`; una captura que puede faltar lleva `data-optional` (el shell la retira si no carga y queda el marcador punteado).
- El comentario de cabecera `<!-- ══ NN · TÍTULO ══ -->` es obligatorio.
- **`aside.notes`**: primer párrafo `<span class="t">TIEMPO · Título.</span>`; después las palabras habladas **literales de `slides.md`** con las pistas de paso en `<em>(→ …)</em>`; último párrafo `class="warn"` con las notas de honestidad del §. El presentador las lee con N: son el guion.

## 5. Vocabulario de componentes (shell)
| Necesidad | Componente | Límites |
|---|---|---|
| título | `h2 > .k + .t` | una línea; kicker corto (*The problem:*, *The fix:*, *Reach:*) |
| frase-tesis bajo un diagrama | `.tagline` (`b`, `i` azules) | una frase; es lo que el público lee cuando el presentador calla |
| precisión · subtítulo · rótulo | `.cap` · `.sub` · `.hdr` / `.lab` (`.b`) | |
| una política / un panel | `.card > .hd (b + span) + pre.code + .cap`; `.card.g` gris (L4, workload); `.card.design` discontinua | el YAML/CEL va literal de `slides.md`; `.hl` resalta la línea que decide |
| pregunta + respuesta | `.tile(.bad/.ok) > .q + .a (+ small)` | la tríada de auditoría |
| chips, etiquetas | `.chip(.g/.k)` · `.tag(.g/.bad/.ok)` (`em` para el sufijo) · `.pill(.bad/.ok)` · `.num(.g/.bad/.ok)` | `.tag` DESIGN / TODAY sobre un `.strip` |
| identidad en el cable | `.badge.id-w` / `.badge.id-h` / `.badge.id-p` / `.badge.bad` (bot o App token) (HTML) · `g.badge.id-*` > `rect` + `text` (SVG) | workload **bajo** el cable, humana **sobre** el cable, plataforma tras la traducción. Textos canónicos (fijados en 05, 2026-10-21): `workload · SPIFFE` · `human · JWT` · `platform credential`; en un carril estrecho basta `SPIFFE` / `JWT` |
| un hueco de identidad vacío (cable sin puertas, 03 y 04) | `g.hole` > `rect` + `text` (SVG): insignia punteada gris con la pregunta que nadie hace (*which pod?* / *for whom?*); `data-lit-at="k"` la enciende en rojo (añadida 2026-10-21, lámina 03) | |
| una puerta en el cable | `.gate` (HTML, barra vertical) · `path.gate` / `line.gate` (SVG); `.lit.ok` / `.lit.bad`; `.gate.dsh` discontinua = puerta de diseño (añadida por el manager 2026-10-21, lámina 05) | el estado estable lo pone `data-lit-at="k"` |
| flecha HTML | `.arr(.g/.d/.ok/.bad/.dash) > span` | horizontal; `data-effect="sweep"` la revela; `.dash` = discontinua (una dirección, no un camino en producción; añadida 2026-10-21, lámina 09) |
| hoy / diseño | `.strip(.design) > .tag + .flow > .node(.b/.k/.ok/.d) + .arr` | ≤ 5 nodos por `.flow` |
| resultados | `table.tbl` con `td.ok` / `td.bad`; `data-effect="rows"` | ≤ 5 filas |
| pruebas | `.panels > .panel > .ph + img[data-optional]` | tres paneles |
| rejillas | `.grid2` · `.grid3` · `.col` · `.row` · `.gap-s/m/l` | |
| figura | `svg.dia` (§6) | |
| texto | `.red .green .blue .grey` | sólo para resultados y énfasis de la idea |

Lo que no exista se resuelve con `<style>` propio bajo `.pNN` (medidas, layout, variantes) **usando sólo tokens**; si dos láminas necesitan lo mismo, el builder lo propone en el informe y el manager decide si entra en el shell. Nadie más toca `shell.html`.

## 6. Figuras SVG (contrato con el artist)
- Raíz: `<svg class="dia" viewBox="0 0 W H" role="img" aria-label="…">`. **W = ancho real del contenedor en px** (1184 a todo el ancho del `.body`; el ancho de la columna si va en una). Así 1 unidad = 1 px y los tamaños de §3 se cumplen. `render.mjs --figure` renderiza al ancho del viewBox (`--width N` si el contenedor mide otra cosa; `--dark` sobre fondo azul oscuro).
- Clases (viven en el shell): `.box` (+ `.b` azul tenue · `.k` azul sólido, texto blanco · `.g` gris · `.m` caja de la malla · `.w` blanco con borde azul · `.ok` · `.bad` · `.design` discontinua · `.dash`), `.zt` (banda ztunnel), `.ln` (+ `.g` gris · `.d` discontinua · `.ok` · `.bad` · `.w` blanca · `.wire` gruesa), textos `.ttl(.w/.b/.g)`, `.txt(.w/.k/.i)`, `.lab(.g/.w)`, `.edge-lab(.m)`, `.big`, `.mono`; `g.badge.id-w/.id-h/.id-p`; `.gate`. Flechas: `marker-end="url(#ar-blue)"`, `#ar-grey`, `#ar-dark`, `#ar-white`, `#ar-ok`, `#ar-bad`.
- Sólo `<g> <rect> <path> <line> <circle> <text> <tspan> <use>`. Sin `<style>`, `<image>`, `<foreignObject>`, fuentes ni colores nuevos; ids con prefijo del slug (`f07-…`); sin prólogo XML.
- **Piezas:** cada unidad de lectura en `<g class="piece" id="fNN-…">` **en orden narrativo** (el orden en que se habla); los conectores como `<path class="ln">` fuera de las piezas, también en orden. Para el efecto `flow`: `data-to="id"` en un conector enfatiza su destino; `data-nodot` omite el punto; `data-stop="0.6"` detiene el punto al 60 % con un pulso rojo (un 403 que no llega a la herramienta). Un `<g data-step="n" data-effect="flow|dia|draw|stagger">` dentro de la figura agrupa lo que entra en el paso n.
- Legibilidad: `.lab` ≤ 3 palabras; `.ttl` ≤ 4; `.txt` ≤ 2 líneas; ninguna línea cruza texto; cajas con radio 8–14; trazo 2.2 (cables 3); margen interior 12–18.
- Medidas: Arial ocupa ≈ 0.55 × tamaño por carácter (`.ttl` 17 → 9.4 px, `.txt` 13.5 → 7.4 px, `.lab` 12.5 con espaciado → 8.3 px). Cajas en fila: ancho = (W − 24 · (n − 1)) / n con pasillos de 24 para las flechas. Si un texto literal no cabe: primero `<tspan>` o dos `<text>` sin cambiar palabras, luego margen 12, luego se pregunta al builder. **Nunca se acorta ni se reescribe un texto del brief de figura.**
- Validación: `node deck/tools/render.mjs --figure deck/figures/<archivo>.svg` y leer el PNG con la herramienta Read. Si la salida dice «auditoría no ejecutada», es fallo de la herramienta, no de la figura: se reporta y se sigue con la revisión visual.
- Referencia de estilo: la figura de la plataforma de v1 (`presentation.html`, lámina 6, `svg.arch`): caja de la malla como héroe, el trío dentro, el *cómo* en gris a la izquierda. Donde difiera de este contrato, manda el contrato.
- Entrega: `deck/figures/NN-slug-<nombre>.svg`; el builder la incrusta con `<!-- @figure: NN-slug-<nombre>.svg -->` dentro de su contenedor.

## 7. Movimiento (el contrato de `presentation-motion`, aplicado a este deck)
### 7.1 La gramática del deck: *the wire*
La tesis es *answered on the wire, not in the model*. El deck la dibuja **una vez y la reutiliza**: una petición viaja de izquierda a derecha por un cable que atraviesa la malla.
- **La petición** es un punto (`.flow-dot`) que recorre un `path.ln` (efecto `flow`). Sólo recorre aristas que la petición real recorre; un 403 se detiene en la puerta (`data-stop`) y nunca llega a la herramienta.
- **Dos identidades suben al cable:** la de workload (SPIFFE, `badge.id-w`, **bajo** el cable, la pone ztunnel en L4) y la humana (JWT, `badge.id-h`, **sobre** el cable, la pone el Workflow en el paso 0 y la valida el waypoint en L7).
- **Una puerta** (`.gate`) es una barra vertical sobre el cable que decide: se enciende verde (`.lit.ok`) o roja (`.lit.bad`). La puerta L4 es la `AuthorizationPolicy` de Istio; la L7 es la política del waypoint (agentgateway) por ruta.
- **Consumir** una credencial = su insignia se apaga en la puerta (el JWT no pasa del waypoint). **Traducir** = la insignia cambia de carril en el hub (`id-h` → `id-p`) y es esa la que llega a la plataforma.
- **Rótulos de puerta (fijados en 05, 2026-10-21):** en una puerta real, `.lab` = capa · pregunta (*L4 · which agent*) y `.txt` = mecanismo (*AuthorizationPolicy · ztunnel*); en una puerta de diseño (`.gate.dsh`), `.lab` = capa (*translation*), `.txt` = la pregunta y un tag DESIGN al lado. Excepción aceptada: un rótulo de puerta puede tener hasta 7 palabras si su tramo libre mide ≥ 250 px.
- La lámina 05 (*the fix*) enseña la gramática entera (un cable, tres puertas); 07, 08 y 09 hacen zoom en una puerta cada una; 06 es el mapa en el que vive el cable; 03 y 04 muestran el cable *sin* puertas (el problema). La portada, who-am-I y la prueba no usan el cable.

### 7.2 Mecánica (lo que el fragmento declara; el shell lo mueve)
- **El DOM guarda el estado final.** Animar es una capa temporal (WAAPI) que el reproductor cancela y reaplica. El fragmento sólo declara *qué* aparece en cada paso y *cómo* entra.
- `data-step="n"` (1 … k, consecutivos) en lo que entra en el paso n. `data-step="0"` = visible desde el principio **y animado al entrar en la lámina** (la lámina se *ensambla* en el orden en que se habla); sin `data-step` = visible, sin animación. Varias piezas con el mismo paso entran en orden de DOM con 90 ms de desfase; `data-delay="ms"` retrasa una pieza dentro de su paso.
- `data-effect`: `enter` (fundido + subida, por defecto) · `fade` · `drop` (desde arriba) · `slide` (desde la izquierda) · `pop` (escala) · `ride` (la pieza viaja por el cable hasta su sitio: `data-ride="px"` = de cuánto a la izquierda viene, 120 por defecto; aterriza en la opacidad que le da la hoja de estilos, así que con `data-dim-at` llega y se apaga; añadido por el manager 2026-10-21, lámina 07) · `stagger` (los hijos directos en escalera) · `rows` (filas de tabla / ítems de lista) · `sweep` (flechas `.arr` reveladas de origen a punta) · `mark` (el resaltador barre los `.hl`) · `draw` (los `path` se trazan desde su inicio) · `dia` (figura: piezas en escalera + conectores trazados + textos sueltos) · `flow` (figura: piezas + trazos en secuencia + **el punto que recorre cada conector** + énfasis del destino).
- Estados estables por paso, sin animación propia: `data-dim-at="k"` → la pieza recibe `.dim` (opacidad .42) desde el paso k (lo de hoy se atenúa cuando aparece el diseño); `data-lit-at="k"` → recibe `.lit` desde el paso k (una puerta se enciende; el fragmento define en su CSS qué significa `.lit` si no es una `.gate`).
- Clip: `<video data-rate data-loop-start data-loop-end data-reveal-at>` sólo se reproduce en su lámina; en `data-reveal-at` segundos revela los `[data-step][data-auto]` por la misma vía que una tecla.
- Previsualización por hover: celdas `[data-pick="x"]` ponen `data-show="x"` en la sección (la CSS de la lámina reacciona); un clic la fija (y no avanza); las teclas 1–9 fijan la n-ésima celda desde el clicker.
- `.screen-only` / `.print-only` para lo que cambia en el PDF (`?print=1`: todo revelado, sin movimiento, el clip oculto).

### 7.3 Partitura y ritmo
- **Un mecanismo dominante por lámina**; ≤ 4 pasos (máximo 5). **Cada paso es una pista hablada de `slides.md`** y la nota la señala con `<em>(→ …)</em>`; ningún paso sin frase que lo dispare. Un movimiento debe responder: *¿qué relación o cambio de atención entiende mejor el público gracias a esto?* Si no hay respuesta, estático.
- Tiempos de partida (ajustables al contenido): énfasis 180–350 ms · entrada 450–750 · ensamblaje o recorrido 750–1100 · desfase entre piezas 70–130 · transición de lámina 440 (la pone el shell). Curva `cubic-bezier(.16,1,.3,1)` para llegar; lineal para un tránsito constante (el punto).
- El estado final se lee completo sin animación (`?motion=reduce`, tecla M). Retroceder llega revelado y sin movimiento; R repite la coreografía del paso actual; A revela todo.
- Evitar: el mismo fundido para todo; animar a la vez título, iconos y bloques; dividir un movimiento en clics; dos focos móviles compitiendo; bucles decorativos (sólo `.ln.live` en un carril de retorno de la lámina activa, si existe); rebotes y zooms; un punto que viaje por donde la petición real no viaja.

## 8. Principios creativos
1. **Una afirmación por lámina.** El h2 afirma (*every agentic hop is a mesh hop*), no nombra. La `.tagline` es la frase que el público retiene.
2. **La forma sigue la estructura de la idea:** recorrido → cable con puertas · dos decisiones → dos tarjetas enfrentadas con el mismo cable · hoy/diseño → dos bandas, la de hoy se atenúa · prueba → tres paneles. Tabla sólo para resultados (≤ 5 filas).
3. **La figura carga el mensaje; el texto lo precisa.** Si la figura necesita más de dos frases, está mal. Lo que hoy es un documento (v1: 05, 08, 09) se convierte en una escena.
4. **Aire.** Si sobra espacio no se rellena: se agranda lo importante o se deja.
5. **Fidelidad a `slides.md`.** Cada texto en pantalla y cada nota salen de la ficha y de su §; nada inventado; YAML y CEL literales; el **tag DESIGN** donde `slides.md` dice *design* (1b fila 3, §5 banda inferior); nunca *we ship* ni *in production*; el host del tenant genérico (`auth.<tenant>`), un token sólo truncado, **ningún secreto** (`CLAUDE.md` §7).
6. **Nombres exactos** (`CLAUDE.md` raíz §5): kagent · kmcp · agentgateway (*deployed as the ambient waypoint*; ztunnel es L4) · Istio ambient (no sidecar) · Claude on AWS Bedrock · Keycloak · Session-Broker · Argo Workflow · OpenTofu. No se renombran para que suenen mejor.
7. **Fluidez de Istio asumida**; no se explica ambient, ztunnel, waypoint, SPIFFE ni Gateway API. Si falta espacio, se recorta Argo/Crossplane/CLI, nunca agentes + workload identity + Istio security + MCP.
8. **Continuidad.** Densidad y tono coherentes con las vecinas; los grises del *cómo* y el azul del titular significan lo mismo en todas las láminas; el cable se dibuja igual (grosor 3, izquierda → derecha) en 03, 04, 05, 06, 07, 08 y 09.
9. **Honestidad del estado:** lo que es *net-new* o *design* en `CLAUDE.md` §3–§4 se etiqueta en pantalla (tag) y se dice en la nota `warn`.

## 9. Definition of Done de una lámina
1. `node deck/tools/render.mjs --slide deck/slides/NN-slug.html` devuelve `AUDIT OK` (sin `OVERFLOW` ni `SMALL`) y un PNG por paso; cada PNG leído y revisado (solapes, cortes, jerarquía, aire).
2. Se entiende en diez segundos; el h2 afirma; ningún texto < 12.5 px; el h2 no llega al logo.
3. Pasos consecutivos, cada uno con su pista hablada; el estado final completo y legible sin movimiento.
4. `aside.notes` con tiempo, palabras habladas literales de `slides.md` con las pistas, y el `warn` de honestidad.
5. Informe al manager con el formato del skill `deck-crew`.

## 10. Herramientas (desde `Istio Day/`)
```
node deck/tools/assemble.mjs [--check] [--out ruta]             # shell + slides (+ figuras) → v2.html
node deck/tools/render.mjs --slide deck/slides/NN-x.html [--step each|all|N] [--scale 0.6] [--audit-only]
node deck/tools/render.mjs --slide deck/slides/NN-x.html --step N --mid 500,1200   # fotogramas del movimiento del paso N (un ride, un flow, un draw) a esos ms
node deck/tools/render.mjs --figure deck/figures/x.svg [--width N] [--dark]
node deck/tools/render.mjs --deck [--contact] [--scale 0.5]     # un PNG por lámina + hoja de contactos + auditoría completa
node deck/tools/ficha.mjs NN [--vecinas] · --cabecera           # ficha del roadmap y sus fuentes (slides.md §, CLAUDE.md §, presentation.html#N, assets)
```
`v2.html` se regenera, no se edita. `deck/out/` es desechable. PNG: `--scale 0.6` (768 × 432) para revisar composición; escala 1 sólo para un detalle fino. **Movimiento:** los PNG normales son el estado estable (sin movimiento); para ver un movimiento a medio camino, `--step N --mid T` (abre el deck con `?play=1#1.N`, que llega al paso N−1 y revela el N con su partitura, y captura a T ms de reloj virtual). PDF: Chrome headless sobre `v2.html?print=1` (como `make-pdf.sh` hace con v1).

## 11. Activos disponibles (`assets/`)
`istio-day-na-logo.png` (1667 × 1021, lo inyecta el shell en la barra; la portada lo coloca con `img.logo`) · `speaker.jpg` (1440 × 1800, el retrato de who-am-I) · `headshot.jpg` (800 × 800) · `l4-problem-crop.jpg` (2752 × 1010) y `l7-problem-crop.jpg` (2752 × 1200): las dos historias de §0c, con sus captions recortados (se ponen en HTML) · `risk-prompt-injection.png`, `risk-user-impersonation.png`, `risk-secrets-leakage.png` (≈ 240 × 240, los tres red flags) · `problem-v5.mp4` (el clip de §1, 16:9; v1 lo reproduce a 0.75× en bucle 0–9.2 s con reveal a 8.6 s) · `problem-wire.mp4` + `problem-wire-stills/1-slack … 8-reveal.png` (2560 × 1440; una versión alternativa del clip con stills por beat; `problem-wire.html` es su fuente) · `l4-problem.mp4` (clip de respaldo de la historia L4) · `proof-slack.png`, `proof-issue.png`, `proof-log.png` **no existen todavía** (capturas de una ejecución real; los paneles muestran el marcador punteado hasta entonces; `data-optional`). `ffprobe` está disponible para medir un clip. · `logos/` (añadido 2026-10-22, lámina 06): marcas de herramientas en SVG (`istio`, `slack`, `argo`, `keycloak`, `kagent`, `kmcp`, `agentgateway`, `github`, `claude`, `aws`; fuentes en `assets/logos/SOURCES.md`). Van como `<img class="tl">` superpuestas a la figura dentro de un contenedor `position: relative` (1 unidad del viewBox = 1 px), nunca como `<image>` dentro del SVG; los colores de marca viven en los archivos, no en el fragmento (la regla sin hex de §2 es para fragmentos y figuras).
